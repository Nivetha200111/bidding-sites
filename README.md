# Mock bid boards

Four independent bid-board websites, each deployed as its own Vercel project
with its own hostname. They exist to give an integration a set of fixed,
predictable URLs to retrieve construction opportunities from.

| Site | Stands in for | `source_key` | URL |
|---|---|---|---|
| Federal Solicitation Notices | Federal opportunities | `sam` | https://federal-solicitation-notices.vercel.app |
| State Transportation Letting Board | State DOT lettings | `state-dot` | https://state-transportation-letting-board.vercel.app |
| PublicBid Network | State / county / municipal RFPs | `bidnet` | https://publicbid-network.vercel.app |
| BuildLead Project Intelligence | Commercial / private leads | `constructconnect` | https://buildlead-project-intelligence.vercel.app |

At least 30 opportunities per board, 128 in total. The sites do not link to
each other and there is no combined index — each one behaves like an unrelated
third-party board.

## Routes (identical on every site)

| Route | Returns |
|---|---|
| `/` | The board's solicitation list |
| `/{opportunity_id}` | One solicitation, full detail |
| `/api/opportunities` | All of the board's records as JSON. Filters: `?state=` `?project_type=` `?min_value=` |
| `/api/opportunities/{opportunity_id}` | One record, unwrapped |

## Extraction contract

The four sites look nothing alike, but a record is a record everywhere — one
parser handles all of them. Two invariants, enforced by a single shared
component (`components/OpportunityFields.tsx`):

1. Each record is `article.opportunity[data-opportunity-id]`.
2. Every `[data-field]` element carries `data-field` as its **only** attribute
   and contains plain text with no child elements.

So `/data-field="agency">([^<]*)/` extracts a value on any site without a DOM
parser. Boards may wrap that block in any layout; they must not add attributes
to the `[data-field]` elements or nest markup inside them — style the wrapper
instead. (This is why the project title is a bare `<span data-field>` *inside*
the anchor rather than on it: `data-field="..." href="..."` breaks the match.)

Fields on every record: `source`, `source_key`, `opportunity_id`,
`project_name`, `agency`, `state`, `city`, `project_type`, `estimated_value`,
`deadline`, `posted_date`, `scope`, `required_capabilities`, `native_id`,
`naics`, `contact_email`, `source_path`, `source_url`, plus the contract terms
below.

### Contract terms

| Field | JSON type | Notes |
|---|---|---|
| `project_start_date` | string `yyyy-mm-dd` | Expected start. Always 30-75 days after `deadline`. |
| `project_end_date` | string `yyyy-mm-dd` | Expected completion. Always after `project_start_date`. |
| `duration_months` | number | 2 to 60, half-month precision. Term contracts run 36 or 60. |
| `required_bond_amount` | number | Whole USD. 100% of value on public work; `0` on 15 private records where no bond is required. |
| `prequalification_required` | boolean | True on all state DOT work, and above a value threshold elsewhere. True on 89 of 128. |
| `set_aside_type` | string | 15 distinct values. Federal set-asides, DBE goals, local preference, or `None`. |
| `required_licenses` | string | Semicolon-delimited. State contractor licence class, plus endorsements for blasting, asbestos and electrical work. |
| `estimated_subcontract_percent` | number | 5 to 70, one decimal. Derived from the specialty trades in `required_capabilities`. |

These are derived from each record's own data rather than assigned at random,
so they hang together: duration scales with value and work type, the schedule
follows the bid deadline, licences match `state`, set-asides agree with any
set-aside already named in `scope`, and the subcontract share tracks how much
of the trade list is specialty work. `prequalification_required` is a real
JSON boolean and `duration_months`, `required_bond_amount` and
`estimated_subcontract_percent` are real numbers, so they map straight onto
True/False, Decimal and Currency fields without parsing.

Deduplicate on `source_key` + `opportunity_id`.

### JSON envelope

Flat — values are strings or numbers only, nothing nested below
`opportunities[]`:

```json
{
  "source": "State DOT Letting",
  "source_key": "state-dot",
  "retrieved_at": "2026-08-16T09:12:44.518Z",
  "count": 33,
  "opportunities": [ { "opportunity_id": "AZDOT-2026-184", "...": "..." } ]
}
```

`Access-Control-Allow-Origin: *` and `Cache-Control: no-store` on every
response. `source_url` is built from the request host, so it is correct on
preview URLs, production aliases and localhost alike.

## The data

Records are invented. Identifier formats, work descriptions and value bands
follow real public postings: ADOT advertisements for bids (TRACS plus project
number), NDDOT notices to bidders (job number, federal-aid project number,
published bid range), TxDOT CSJ numbers, federal solicitation numbers with
NAICS and set-aside, county and city purchasing-group bid numbers, numeric
commercial project IDs.

Public agencies are named, because that is what a real letting board looks
like. Private owners and general contractors are invented, so no fabricated
project is attributed to a real company. Every site carries a footer noting the
data is sample data and must not be used to submit a bid.

The mix is deliberate. Scored against a heavy-civil contractor profile
(highway, paving, aggregate, earthwork, blasting across the western and plains
states) the 128 records spread roughly 66 strong / 34 partial / 28 poor fits,
with all three bands present on every board and 11-20 states represented per
board. The weak ones miss on trade (HVAC, roofing, curtain wall, fleet
telematics, janitorial, radio systems), on geography (MI, IL, FL, GA, NC, OH,
NY, PA, MA, VA, TN, WA), on value (a $48.4M bridge above the band), or on
deadline — five records across the four boards are deliberately left expired.
Without that spread a downstream scoring step has nothing to discriminate
between and every record comes back a top match.

Note if you score on a 40/20/20/10/10 capability/location/type/value/deadline
model: deadline is worth at most 10 points, so an expired deadline cannot on
its own drop a record out of the top band — `WARD-CO-2026-08` still scores 77.
Gate expired deadlines explicitly rather than relying on the weight. And
`required_capabilities` lists each job's *full* trade breakdown including work
a given contractor would not self-perform, so score on overlap ratio rather
than on any single match.

Record data lives in `lib/data/{board}.ts`, one file per board. `lib/opportunities.ts`
asserts at least 30 records per board and unique `opportunity_id` values within
a board, so the build fails rather than silently shipping a short or colliding
set.

## Which board a deployment serves

`BOARD` — one of `sam`, `state-dot`, `bidnet`, `constructconnect`. It is set as
a production environment variable on each Vercel project. Pages are dynamic and
read it at request time, so reassigning a deployment to a different board needs
no rebuild. Locally it defaults to `state-dot`.

```bash
npm install
BOARD=bidnet npm run dev
```

## Deploying

Each site is a separate Vercel project fed from this one directory:

```bash
npx vercel link --yes --project publicbid-network
npx vercel --prod --yes
```

`vercel.json` pins the framework, which matters because projects created with
`vercel project add` skip framework auto-detection and otherwise fail the build
looking for a `public` output directory.

Keep **Deployment Protection off** on all four projects. With it on, Vercel
returns 401 to unauthenticated clients and a server-side consumer gets an SSO
redirect instead of data. Verified off — every route returns 200
unauthenticated.
