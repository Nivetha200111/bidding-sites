import type { Opportunity, SourceKey } from './types';
import { SOURCES } from './sources';

/**
 * Representative bid opportunities, five per board.
 *
 * The records are invented, but identifier formats, work descriptions and
 * value bands are modelled on real public postings so the data reads like the
 * kind of board it sits on:
 *   - state-dot        : ADOT "Advertisement for Bids" (TRACS no. + project
 *                        no.), NDDOT "Notice to Bidders" (job no. +
 *                        federal-aid project no. + bid range), TxDOT CSJ nos.
 *   - sam              : solicitation numbers, 32-char notice IDs, NAICS and
 *                        set-aside designations.
 *   - bidnet           : purchasing-group bid numbers for counties and cities.
 *   - constructconnect : numeric project IDs for private commercial work.
 *
 * Public agencies are named because that is what a real letting board looks
 * like; private owners and general contractors are invented, so no fabricated
 * project is attributed to a real company.
 *
 * The mix is deliberate. Scored against a heavy-civil contractor's profile
 * (highway, paving, aggregate, earthwork, blasting in the western and plains
 * states), the set spreads across strong, partial and poor fits - the weak
 * ones missing on trade, geography, value band, or an already-passed deadline.
 * Without that spread a downstream scoring step has nothing to discriminate
 * between and every record comes back a top match.
 */

type Seed = Omit<Opportunity, 'source' | 'source_key' | 'source_path'>;

const SEEDS: Record<SourceKey, Seed[]> = {
  // ---------------------------------------------------------------------------
  // State DOT lettings - highway and heavy-civil work.
  // ---------------------------------------------------------------------------
  'state-dot': [
    {
      opportunity_id: 'AZDOT-2026-184',
      project_name: 'I-10 Pavement Rehabilitation',
      agency: 'Arizona DOT',
      state: 'AZ',
      city: 'Phoenix',
      project_type: 'Highway Rehabilitation',
      estimated_value: 25000000,
      deadline: '2026-09-20',
      posted_date: '2026-08-04',
      native_id: '010 MA 133 H8925 01C / 010-A(214)T',
      naics: '237310',
      contact_email: 'contracts@azdot.gov',
      scope:
        'Pavement rehabilitation on the Phoenix - Tucson Highway (I-10), eastbound and westbound, including the traffic interchange ramps within the project limits from milepost 133.10 to milepost 139.80, an approximate length of 6.70 miles. Work consists of milling one inch of existing asphaltic concrete pavement, placing asphalt rubber friction course, aggregate base replacement in failed sections, shoulder reconstruction, drainage improvements, pavement markings and other related work.',
      required_capabilities: 'Asphalt Paving;Aggregate Production;Highway Construction;Earthwork',
    },
    {
      opportunity_id: 'NDDOT-24103',
      project_name: 'US 83 Mill and Overlay - Snake Creek Embankment to ND 23',
      agency: 'North Dakota DOT',
      state: 'ND',
      city: 'Garrison',
      project_type: 'Highway Resurfacing',
      estimated_value: 10750000,
      deadline: '2026-10-02',
      posted_date: '2026-08-07',
      native_id: 'Job 24103 / NH-4-083(158)157',
      naics: '237310',
      contact_email: 'constructionservices@nd.gov',
      scope:
        'Mill and overlay on US 83 in McLean and Ward Counties, 14th St NW (Snake Creek Embankment) north to 0.5 mile south of Jct ND 23 northbound, and 14th St NW north to near the McLean / Ward county line southbound. Approximate length 40.703 miles. Work includes cold milling, hot mix asphalt surfacing, aggregate shouldering, pavement markings and incidentals. Published bid range $10,000,001 to $11,500,000.',
      required_capabilities: 'Asphalt Paving;Highway Construction;Aggregate Production',
    },
    {
      opportunity_id: 'NDDOT-23928',
      project_name: 'ND 57 Grading, Aggregate Base and Hot Mix Asphalt',
      agency: 'North Dakota DOT',
      state: 'ND',
      city: 'Devils Lake',
      project_type: 'Highway Reconstruction',
      estimated_value: 12250000,
      deadline: '2026-11-13',
      posted_date: '2026-08-12',
      native_id: 'Job 23928 / NH-RAI-3-999(058)',
      naics: '237310',
      contact_email: 'constructionservices@nd.gov',
      scope:
        'Grading, aggregate base and hot mix asphalt on ND 57 in Benson and Ramsey Counties, near 72nd Ave NE to Jct ND 20, and ND 20 from Jct ND 57 to near Jct US 2 at Devils Lake. Approximate length 14.404 miles. Work includes embankment and excavation, aggregate base course, hot mix asphalt surfacing, culverts, riprap, lighting, intersection improvements, pavement markings and signing. Published bid range $11,500,001 to $13,000,000.',
      required_capabilities:
        'Earthwork;Aggregate Production;Asphalt Paving;Heavy Civil Construction;Electrical;Traffic Signals',
    },
    {
      opportunity_id: 'TXDOT-0271-16-153',
      project_name: 'IH 610 Bridge Replacement at Broad Street',
      agency: 'Texas DOT - Houston District',
      state: 'TX',
      city: 'Houston',
      project_type: 'Bridge Construction',
      estimated_value: 48400000,
      deadline: '2026-11-06',
      posted_date: '2026-08-11',
      native_id: 'CSJ 0271-16-153',
      naics: '237310',
      contact_email: 'houston.letting@txdot.gov',
      scope:
        'Bridge replacement on IH 610 at Broad Street in Harris County. Work consists of removal of the existing structure, drilled shaft and column construction, precast concrete beam erection, bridge deck placement, approach slabs, retaining walls, base repair, seal coat and 1-inch TOM C overlay on the frontage roads, temporary traffic control and pavement markings.',
      required_capabilities:
        'Bridge Construction;Concrete;Heavy Civil Construction;Earthwork;Structural Steel;Bridge Painting;Utility Relocation',
    },
    {
      opportunity_id: 'MDT-UPN-10344',
      project_name: 'US 2 Chip Seal and Aggregate Surfacing - Flathead County',
      agency: 'Montana DOT',
      state: 'MT',
      city: 'Kalispell',
      project_type: 'Pavement Preservation',
      estimated_value: 4200000,
      deadline: '2026-08-21',
      posted_date: '2026-07-24',
      native_id: 'UPN 10344-000 / STPP 2-3(87)118',
      naics: '237310',
      contact_email: 'mdtcontractplans@mt.gov',
      scope:
        'Chip seal and aggregate surfacing on US 2 in Flathead County from Jct MT 206 west to the Kalispell city limits, approximate length 11.62 miles. Work includes cover aggregate production and placement, emulsified asphalt, fog seal, shoulder aggregate, guardrail adjustment and pavement markings. Short advertisement period - bids close in one week.',
      required_capabilities:
        'Aggregate Production;Asphalt Paving;Highway Construction;Guardrail;Pavement Markings',
    },
  ],

  // ---------------------------------------------------------------------------
  // Federal contract opportunities.
  // ---------------------------------------------------------------------------
  sam: [
    {
      opportunity_id: 'W912PL-26-R-0014',
      project_name: 'Yuma Proving Ground Airfield Pavement Reconstruction',
      agency: 'US Army Corps of Engineers - Los Angeles District',
      state: 'AZ',
      city: 'Yuma',
      project_type: 'Airfield Paving',
      estimated_value: 22000000,
      deadline: '2026-09-25',
      posted_date: '2026-07-30',
      native_id: '8b5f235df37d4de9ad70e8271389e9ff',
      naics: '237310',
      contact_email: 'spl.contracting@usace.army.mil',
      scope:
        'Reconstruction of the primary runway, taxiway and apron pavements at Yuma Proving Ground. Work includes full-depth removal of existing asphalt concrete, subgrade preparation and compaction, placement of crushed aggregate base course, hot mix asphalt paving to airfield tolerances, Portland cement concrete apron panels, airfield markings, drainage and electrical duct bank. Unrestricted competition, NAICS 237310, size standard $45 million.',
      required_capabilities:
        'Asphalt Paving;Aggregate Production;Earthwork;Concrete;Heavy Civil Construction;Airfield Electrical',
    },
    {
      opportunity_id: '140P5326R0022',
      project_name: 'Grand Canyon NP - Desert View Drive Roadway Rehabilitation',
      agency: 'National Park Service - Denver Service Center',
      state: 'AZ',
      city: 'Grand Canyon',
      project_type: 'Road Rehabilitation',
      estimated_value: 9800000,
      deadline: '2026-10-09',
      posted_date: '2026-08-06',
      native_id: 'b31c7a904e2f47cd8a1069f4c2e5db77',
      naics: '237310',
      contact_email: 'dsc_contracting@nps.gov',
      scope:
        'Rehabilitation of approximately 12.4 miles of Desert View Drive within Grand Canyon National Park. Work includes cold milling of the existing surface, base repair, hot mix asphalt overlay, aggregate shoulder reconstruction, culvert replacement, guardrail, parking area resurfacing at overlooks, and traffic control under active visitor conditions. Small business set-aside.',
      required_capabilities:
        'Asphalt Paving;Aggregate Production;Highway Construction;Culverts;Guardrail;Environmental Compliance;Historic Preservation',
    },
    {
      opportunity_id: 'W9128F-26-R-0031',
      project_name: 'Garrison Dam Riprap Placement and Embankment Erosion Protection',
      agency: 'US Army Corps of Engineers - Omaha District',
      state: 'ND',
      city: 'Riverdale',
      project_type: 'Heavy Civil / Earthwork',
      estimated_value: 14500000,
      deadline: '2026-11-13',
      posted_date: '2026-08-13',
      native_id: 'd7f0a1cc38b94e6ea5b2f8c419d6e033',
      naics: '237990',
      contact_email: 'cenwo.contracting@usace.army.mil',
      scope:
        'Erosion protection along the Garrison Dam embankment and downstream channel. Work includes quarry development and production of graded riprap and bedding stone, hauling and placement of approximately 285,000 tons of rock, embankment shaping and compaction, geotextile placement, access road construction and restoration. Contractor-furnished aggregate sources subject to government approval.',
      required_capabilities: 'Aggregate Production;Earthwork;Heavy Civil Construction;Drilling and Blasting',
    },
    {
      opportunity_id: '12444526R0088',
      project_name: 'Aggregate Base Course Supply - Fort Huachuca',
      agency: 'Army Contracting Command',
      state: 'AZ',
      city: 'Sierra Vista',
      project_type: 'Aggregate Supply',
      estimated_value: 1850000,
      deadline: '2026-09-04',
      posted_date: '2026-07-28',
      native_id: '5a2e9b7146f24c0d9e3a08b5cc714f2d',
      naics: '212321',
      contact_email: 'acc.contracting@army.mil',
      scope:
        'Indefinite delivery requirements contract for the supply and delivery of crushed aggregate base course, surface course gravel and washed concrete sand to Fort Huachuca. Estimated annual quantity 120,000 tons across a base year and four option years. Material must meet ADOT Section 303 gradation requirements. Delivery only - no placement or compaction included.',
      required_capabilities: 'Aggregate Production',
    },
    {
      opportunity_id: '36C26126R0141',
      project_name: 'VA Medical Center Chiller Plant and HVAC Replacement',
      agency: 'Department of Veterans Affairs - Network Contracting Office 23',
      state: 'MN',
      city: 'Minneapolis',
      project_type: 'Mechanical / HVAC',
      estimated_value: 6400000,
      deadline: '2026-09-18',
      posted_date: '2026-08-01',
      native_id: 'c4918de07b3a41f5b60d2e8a37f19c45',
      naics: '238220',
      contact_email: 'nco23.contracting@va.gov',
      scope:
        'Replacement of two 800-ton centrifugal chillers, associated pumps, cooling towers, piping and building automation controls at the Minneapolis VA Medical Center. Work is entirely within an occupied healthcare facility and includes temporary cooling, asbestos abatement in the mechanical penthouse, electrical service modifications and commissioning. Service-disabled veteran-owned small business set-aside.',
      required_capabilities: 'Mechanical;HVAC;Building Construction;Asbestos Abatement',
    },
  ],

  // ---------------------------------------------------------------------------
  // State, county and municipal purchasing groups.
  // ---------------------------------------------------------------------------
  bidnet: [
    {
      opportunity_id: 'PIMA-CO-26-114',
      project_name: 'Valencia Road Widening and Drainage Improvements',
      agency: 'Pima County Department of Transportation',
      state: 'AZ',
      city: 'Tucson',
      project_type: 'Roadway Widening',
      estimated_value: 16200000,
      deadline: '2026-10-22',
      posted_date: '2026-08-10',
      native_id: 'PIMA-CO-26-114',
      naics: '237310',
      contact_email: 'procurement@pima.gov',
      scope:
        'Widening of Valencia Road from Mark Road to Camino Verde from two lanes to four lanes with a raised median. Work includes roadway excavation and embankment, aggregate base course, asphaltic concrete pavement, curb and gutter, sidewalk, storm drain and box culvert construction, retention basins, traffic signal modification, street lighting and landscaping. Approximate length 2.9 miles.',
      required_capabilities:
        'Earthwork;Aggregate Production;Asphalt Paving;Concrete;Storm Drainage;Traffic Signals;Street Lighting;Landscaping;Utility Relocation',
    },
    {
      opportunity_id: 'BIS-2026-0417',
      project_name: '2026 Asphalt Overlay and Milling Program',
      agency: 'City of Bismarck - Engineering Division',
      state: 'ND',
      city: 'Bismarck',
      project_type: 'Road Resurfacing',
      estimated_value: 5600000,
      deadline: '2026-09-16',
      posted_date: '2026-08-05',
      native_id: 'BIS-2026-0417',
      naics: '237310',
      contact_email: 'purchasing@bismarcknd.gov',
      scope:
        'Milling and hot mix asphalt overlay on approximately 18.4 lane miles of city streets across seven districts, including partial-depth pavement repair, aggregate base correction in failed areas, adjustment of manholes and water valves, ADA-compliant curb ramp reconstruction, curb and gutter replacement and pavement markings.',
      required_capabilities: 'Asphalt Paving;Aggregate Production;Concrete;Pavement Markings',
    },
    {
      opportunity_id: 'MITN-0000372913',
      project_name: '13 Mile Road Resurfacing Improvements',
      agency: 'City of Royal Oak',
      state: 'MI',
      city: 'Royal Oak',
      project_type: 'Road Resurfacing',
      estimated_value: 3750000,
      deadline: '2026-09-11',
      posted_date: '2026-08-03',
      native_id: '0000372913 (MITN Purchasing Group)',
      naics: '237310',
      contact_email: 'purchasing@romi.gov',
      scope:
        'Resurfacing of 13 Mile Road from Woodward Avenue to Campbell Road. Work includes cold milling of the existing HMA surface, hot mix asphalt leveling and wearing courses, concrete curb and gutter replacement, catch basin reconstruction, sidewalk and ADA ramp work, pavement markings and restoration. Conforms to MDOT standard specifications.',
      required_capabilities: 'Asphalt Paving;Concrete;Highway Construction;Pavement Markings',
    },
    {
      opportunity_id: 'WARD-CO-2026-08',
      project_name: 'Ward County Gravel Surfacing and Culvert Replacement',
      agency: 'Ward County Highway Department',
      state: 'ND',
      city: 'Minot',
      project_type: 'Gravel Surfacing',
      estimated_value: 1250000,
      deadline: '2026-08-05',
      posted_date: '2026-07-08',
      native_id: 'WARD-CO-2026-08',
      naics: '237310',
      contact_email: 'highway@wardnd.com',
      scope:
        'Placement of approximately 62,000 tons of county-specification gravel surfacing on 34 miles of township and county roads, together with replacement of 18 corrugated metal pipe culverts, ditch cleaning and erosion control. Bid opening has passed; retained on the board pending award announcement.',
      required_capabilities: 'Aggregate Production;Earthwork;Culverts',
    },
    {
      opportunity_id: 'COS-RFP-26-0092',
      project_name: 'Municipal Fleet GPS Telematics and Maintenance Software',
      agency: 'City of Colorado Springs - Procurement Services',
      state: 'CO',
      city: 'Colorado Springs',
      project_type: 'IT Services',
      estimated_value: 890000,
      deadline: '2026-09-30',
      posted_date: '2026-08-09',
      native_id: 'COS-RFP-26-0092',
      naics: '541512',
      contact_email: 'procurement@coloradosprings.gov',
      scope:
        'Request for proposals for a hosted fleet telematics platform covering approximately 2,400 municipal vehicles and pieces of heavy equipment, including GPS hardware installation, driver behaviour monitoring, preventive maintenance scheduling, fuel card integration and a five-year software subscription with training and support.',
      required_capabilities: 'Software;Fleet Services',
    },
  ],

  // ---------------------------------------------------------------------------
  // Commercial and private project leads.
  // ---------------------------------------------------------------------------
  constructconnect: [
    {
      opportunity_id: 'CC-4471209',
      project_name: 'Sun Valley Aggregate Plant Expansion and Site Grading',
      agency: 'Cordillera Materials LLC (Owner)',
      state: 'AZ',
      city: 'Sun Valley',
      project_type: 'Industrial Sitework',
      estimated_value: 12300000,
      deadline: '2026-10-16',
      posted_date: '2026-08-08',
      native_id: '4471209',
      naics: '237990',
      contact_email: 'preconstruction@example-owner.com',
      scope:
        'Expansion of an existing aggregate production facility including mass excavation of approximately 480,000 cubic yards, construction of haul roads and stockpile pads, foundations for a new primary crusher and conveyor system, process water retention basins, site concrete, and paving of the scale house approach and truck circulation areas.',
      required_capabilities:
        'Earthwork;Aggregate Production;Concrete;Heavy Civil Construction;Process Mechanical',
    },
    {
      opportunity_id: 'CC-4488317',
      project_name: 'Bakken Terminal Access Road and Rail Spur Earthwork',
      agency: 'Missouri Breaks Midstream LLC (Owner)',
      state: 'ND',
      city: 'Watford City',
      project_type: 'Heavy Civil / Earthwork',
      estimated_value: 8900000,
      deadline: '2026-11-20',
      posted_date: '2026-08-14',
      native_id: '4488317',
      naics: '237990',
      contact_email: 'projects@example-owner.com',
      scope:
        'Site development for a crude oil loading terminal in McKenzie County. Work includes clearing and grubbing, approximately 310,000 cubic yards of cut and fill, subgrade stabilisation, crushed aggregate surfacing for the rail spur subballast and access roads, a 1.8 mile asphalt-surfaced access road from ND 23, culverts, and stormwater controls.',
      required_capabilities:
        'Earthwork;Aggregate Production;Asphalt Paving;Rail Construction;Track Work;Electrical;Stormwater Management',
    },
    {
      opportunity_id: 'CC-4462884',
      project_name: 'Copper Ridge Quarry Overburden Removal and Production Blasting',
      agency: 'Copper Ridge Mining Company (Owner)',
      state: 'AZ',
      city: 'Superior',
      project_type: 'Drilling and Blasting',
      estimated_value: 6750000,
      deadline: '2026-09-29',
      posted_date: '2026-08-02',
      native_id: '4462884',
      naics: '213115',
      contact_email: 'mine.contracts@example-owner.com',
      scope:
        'Multi-year contract for overburden stripping and production drilling and blasting at an active limestone and aggregate quarry. Scope includes drill pattern design and execution, explosives supply and loading, vibration and airblast monitoring, mucking and haulage of approximately 1.4 million tons of shot rock to the primary crusher, and bench and highwall maintenance.',
      required_capabilities: 'Drilling and Blasting;Aggregate Production;Earthwork',
    },
    {
      opportunity_id: 'CC-4499055',
      project_name: 'Phoenix Logistics Park Phase II Site Concrete and Paving',
      agency: 'Halstead Construction Group (General Contractor)',
      state: 'AZ',
      city: 'Goodyear',
      project_type: 'Commercial Sitework',
      estimated_value: 4400000,
      deadline: '2026-10-08',
      posted_date: '2026-08-13',
      native_id: '4499055',
      naics: '238110',
      contact_email: 'bids@example-gc.com',
      scope:
        'Subcontract package for site concrete and paving at a 1.1 million square foot distribution facility. Work includes fine grading, aggregate base, heavy-duty concrete truck court and dock aprons, asphalt paving of the auto parking fields, curb and gutter, sidewalks and pavement markings. Site earthwork is under a separate package already awarded.',
      required_capabilities:
        'Concrete;Asphalt Paving;Aggregate Production;Fine Grading;Pavement Markings;Site Utilities;Landscaping',
    },
    {
      opportunity_id: 'CC-4501662',
      project_name: 'Riverfront Mixed-Use Tower Interior Fit-Out',
      agency: 'Rivermark Development Partners (Owner)',
      state: 'IL',
      city: 'Chicago',
      project_type: 'Building Interiors',
      estimated_value: 31000000,
      deadline: '2026-12-04',
      posted_date: '2026-08-15',
      native_id: '4501662',
      naics: '238350',
      contact_email: 'preconstruction@example-owner.com',
      scope:
        'Interior fit-out of floors 12 through 34 of a new mixed-use tower, including metal stud framing, drywall, acoustic ceilings, millwork, interior glazing, flooring, painting, and coordination with mechanical, electrical and plumbing trades. No sitework, earthwork or paving is included in this package.',
      required_capabilities: 'Interior Finishes;Drywall;Building Construction',
    },
  ],
};

function build(): Opportunity[] {
  const all: Opportunity[] = [];
  for (const key of Object.keys(SEEDS) as SourceKey[]) {
    for (const seed of SEEDS[key]) {
      all.push({
        ...seed,
        source: SOURCES[key].name,
        source_key: key,
        // Each board is its own site, so a record's detail page lives at the
        // root of that site rather than under a per-source prefix.
        source_path: `/${seed.opportunity_id}`,
      });
    }
  }
  return all;
}

export const OPPORTUNITIES: Opportunity[] = build();

export function bySource(key: SourceKey): Opportunity[] {
  return OPPORTUNITIES.filter((o) => o.source_key === key);
}

export function findOpportunity(key: SourceKey, id: string): Opportunity | undefined {
  return OPPORTUNITIES.find(
    (o) => o.source_key === key && o.opportunity_id.toLowerCase() === id.toLowerCase(),
  );
}
