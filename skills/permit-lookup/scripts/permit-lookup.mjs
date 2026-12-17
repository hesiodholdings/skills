// permit-lookup, by Hesiod (hesiodholdings.com). Built from Hesiod source; see LICENSE. Generated file, do not edit.

// ../../../hesiod-checks-api/src/permits/data/permit-matrix.json
var permit_matrix_default = {
  _meta: {
    version: "1.0.0",
    created: "2026-06-10",
    description: "EntitleHQ Permit Matrix \u2014 maps project types to required permits. Intelligence layer for 'what permits does this project need?'",
    priority_values: {
      required: "Almost always needed for this project type",
      conditional: "Required when specific site conditions are present",
      unlikely: "Rare \u2014 only under unusual circumstances"
    }
  },
  project_types: {
    residential_subdivision: {
      label: "Residential Subdivision / Land Development",
      description: "Division of land into residential lots with associated infrastructure (roads, utilities, drainage). Includes platting, grading, and construction of residential infrastructure.",
      permits: [
        {
          id: "local_subdivision_plat",
          name: "Subdivision / Plat Approval",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Any division of land into two or more lots",
          typical_timeline: "60-180 days",
          priority: "required",
          notes: "Preliminary and final plat phases. Planning commission + city council approval. Infrastructure dedications and commitments required."
        },
        {
          id: "local_grading_permit",
          name: "Grading and Earthwork Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "Any grading, clearing, or earthwork on site",
          typical_timeline: "2-4 weeks",
          priority: "required",
          notes: "PE-stamped grading plan typically required. Erosion control plan required concurrently."
        },
        {
          id: "local_building_permit",
          name: "Building Permits (Infrastructure)",
          agency: "Local Building Department",
          level: "local",
          trigger: "Construction of roads, utilities, and common infrastructure",
          typical_timeline: "varies",
          priority: "required",
          notes: "Separate permits for each structure/system. Subdivision infrastructure permits differ from individual home permits."
        },
        {
          id: "local_encroachment",
          name: "Encroachment / ROW Permit",
          agency: "Local or State DOT",
          level: "local",
          trigger: "Work in or access to public right-of-way",
          typical_timeline: "2-8 weeks",
          priority: "conditional",
          notes: "Required when subdivision connects to public roads. State DOT permit if connection to state highway."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "Land disturbance of 1 acre or more",
          typical_timeline: "30 days",
          priority: "required",
          notes: "SWPPP must be in place before construction. NOI filed before breaking ground. Most subdivisions exceed 1 acre."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit (Nationwide Permit)",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Wetlands, streams, or waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Nationwide permit for minor impacts. Triggers Section 401 WQC. Individual permit required for major impacts."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus (404 permit) AND listed species habitat present",
          typical_timeline: "135 days",
          priority: "conditional",
          notes: "Informal consultation if no likely adverse effects. Formal consultation if may affect listed species. Biological opinion may result."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "State Historic Preservation Office (SHPO)",
          level: "federal",
          trigger: "Federal nexus (any federal permit) in areas with potential historic properties",
          typical_timeline: "30-45 days",
          priority: "conditional",
          notes: "Triggered by federal nexus. Phase I archaeological survey often required. SHPO consultation required."
        },
        {
          id: "fema_clomr",
          name: "FEMA CLOMR (Conditional Letter of Map Revision)",
          agency: "FEMA",
          level: "federal",
          trigger: "Development in or adjacent to FEMA Special Flood Hazard Area",
          typical_timeline: "90-180 days",
          priority: "conditional",
          notes: "Required before construction if development affects flood mapping. LOMR required after construction to update FIRM maps."
        },
        {
          id: "water_rights",
          name: "Water Rights / Appropriation Permit",
          agency: "State Water Agency",
          level: "state",
          trigger: "New water source, well, or significant water use not served by existing utility",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Western states (prior appropriation doctrine). Colorado requires Water Court adjudication. Critical path item."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit (CUP)",
          agency: "Local Planning Department",
          level: "local",
          trigger: "When subdivision use is not permitted by right under current zoning",
          typical_timeline: "60-120 days",
          priority: "conditional",
          notes: "Required if density, use, or design requires discretionary approval. Often runs concurrently with preliminary plat."
        },
        {
          id: "state_environmental",
          name: "State Environmental Review (SEPA/CEQA/etc.)",
          agency: "Lead State Agency",
          level: "state",
          trigger: "State environmental review laws \u2014 thresholds vary by state",
          typical_timeline: "varies",
          priority: "conditional",
          notes: "California (CEQA), Washington (SEPA), New York (SEQR), etc. Many western states have thresholds below which review is not required."
        }
      ]
    },
    commercial_retail_development: {
      label: "Commercial / Retail Development",
      description: "New commercial or retail buildings including shopping centers, big box stores, mixed-use, and standalone commercial structures.",
      permits: [
        {
          id: "local_cup",
          name: "Conditional Use Permit (CUP)",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Commercial use requiring discretionary zoning approval",
          typical_timeline: "60-120 days",
          priority: "required",
          notes: "Most commercial developments require CUP or site plan approval. Public hearing typically required."
        },
        {
          id: "local_building_permit",
          name: "Building Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All new commercial construction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Commercial plan review typically more complex than residential. Fire, structural, accessibility plan review."
        },
        {
          id: "local_grading_permit",
          name: "Grading Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "Site grading and earthwork",
          typical_timeline: "2-4 weeks",
          priority: "required",
          notes: "PE-stamped grading plan required."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "Land disturbance of 1 acre or more",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Most commercial sites exceed 1 acre. SWPPP required on-site throughout construction."
        },
        {
          id: "local_sign_permit",
          name: "Sign Permit",
          agency: "Local Planning / Building Department",
          level: "local",
          trigger: "All commercial signage",
          typical_timeline: "2-4 weeks",
          priority: "required",
          notes: "Sign size, height, illumination regulated by local zoning. Monument, wall, and pylon signs typically need separate permits."
        },
        {
          id: "local_fire_permit",
          name: "Fire and Life Safety Permit",
          agency: "Local Fire Department (AHJ)",
          level: "local",
          trigger: "All commercial occupancies",
          typical_timeline: "2-4 weeks",
          priority: "required",
          notes: "Sprinkler systems, fire alarm, egress, hazardous materials. Fire plan review concurrent with building permit."
        },
        {
          id: "local_encroachment",
          name: "Encroachment / ROW Permit",
          agency: "Local or State DOT",
          level: "local",
          trigger: "Access drives and utilities connecting to public ROW",
          typical_timeline: "2-8 weeks",
          priority: "required",
          notes: "Required for driveway approach, utility connections, curb cuts."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Wetlands or waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Triggers 401 WQC. Nationwide permit for minor impacts."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus AND listed species habitat",
          typical_timeline: "135 days",
          priority: "conditional",
          notes: "Required when 404 permit or other federal nexus present with listed species."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus in areas with potential historic properties",
          typical_timeline: "30-45 days",
          priority: "conditional",
          notes: "Triggered by federal permits."
        },
        {
          id: "air_quality_minor",
          name: "Minor Source Air Quality Permit",
          agency: "Local Air Quality Management District / State AQMD",
          level: "state",
          trigger: "Backup generators, HVAC with significant emissions, or stationary combustion sources",
          typical_timeline: "30-90 days",
          priority: "conditional",
          notes: "Required in many states for diesel emergency generators >250 kW. California AQMD requirements are most stringent."
        },
        {
          id: "fema_clomr",
          name: "FEMA CLOMR",
          agency: "FEMA",
          level: "federal",
          trigger: "Development in or near floodplain",
          typical_timeline: "90-180 days",
          priority: "conditional",
          notes: "Required if development affects FEMA flood mapping."
        },
        {
          id: "state_environmental",
          name: "State Environmental Review",
          agency: "Lead State Agency",
          level: "state",
          trigger: "State thresholds (CEQA, SEPA, etc.)",
          typical_timeline: "varies",
          priority: "conditional",
          notes: "California CEQA applies to most commercial projects. Other states vary."
        }
      ]
    },
    water_wastewater_treatment: {
      label: "Water / Wastewater Treatment Plant",
      description: "Construction or expansion of water treatment facilities, wastewater treatment plants, or lift stations.",
      permits: [
        {
          id: "nepa",
          name: "NEPA Environmental Assessment or EIS",
          agency: "Lead Federal Agency",
          level: "federal",
          trigger: "Federal funding, federal land, or federal permit triggers NEPA",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "Federal funding for water/wastewater infrastructure is near-universal (SRF loans, EPA grants, USDA REAP). EA or full EIS."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Wetlands or waters of the US on site",
          typical_timeline: "45-180 days",
          priority: "conditional",
          notes: "Nationwide permit for minor impacts. Individual Permit for major impacts. Required if site has jurisdictional waters."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus (federal funding or permits) with listed species habitat",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Federal funding nearly always creates nexus. Biological assessment required."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus \u2014 always present with federal funding",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Phase I archaeological survey often required. SHPO consultation."
        },
        {
          id: "npdes_discharge",
          name: "NPDES Discharge Permit",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "Any discharge of treated effluent to surface waters",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Critical path item for WWTPs. Establishes effluent limits. Nutrient limits increasingly stringent. State may administer."
        },
        {
          id: "s401",
          name: "Section 401 Water Quality Certification",
          agency: "State Water Quality Agency",
          level: "state",
          trigger: "Federal permit (404) for any water impacts",
          typical_timeline: "1-6 months",
          priority: "required",
          notes: "State certification required before Corps can issue 404 permit. State can impose conditions."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Land disturbance of 1 acre or more",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Required during construction phase."
        },
        {
          id: "state_drinking_water",
          name: "State Drinking Water Facility Permit",
          agency: "State Health Department / Environmental Agency",
          level: "state",
          trigger: "Construction or modification of public water supply facility",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "For water treatment plants only. PE-stamped plans required. State primacy under SDWA."
        },
        {
          id: "state_wastewater",
          name: "State Wastewater Facility Permit",
          agency: "State Environmental Agency",
          level: "state",
          trigger: "Construction or expansion of wastewater treatment or collection facility",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "For WWTP/lift stations only. Facility plan approval before design. PE-stamped plans required."
        },
        {
          id: "biosolids_permit",
          name: "Biosolids Land Application Permit",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "WWTP generating biosolids for land application",
          typical_timeline: "3-6 months",
          priority: "conditional",
          notes: "40 CFR Part 503. Required if biosolids land-applied. Pathogen reduction and vector attraction reduction standards."
        },
        {
          id: "fema_clomr",
          name: "FEMA CLOMR",
          agency: "FEMA",
          level: "federal",
          trigger: "Facility in or adjacent to floodplain",
          typical_timeline: "90-180 days",
          priority: "conditional",
          notes: "Water/wastewater facilities often sited near water bodies in floodplain."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Industrial/utility use in most zoning districts",
          typical_timeline: "60-120 days",
          priority: "required",
          notes: "Treatment plants require CUP in nearly all zoning districts. Public hearing required."
        },
        {
          id: "local_building_permit",
          name: "Building Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All facility structures",
          typical_timeline: "varies",
          priority: "required",
          notes: "Industrial/mechanical occupancy permits. Complex plan review."
        },
        {
          id: "water_rights",
          name: "Water Rights / Withdrawal Permit",
          agency: "State Water Agency",
          level: "state",
          trigger: "New water source or significant increase in withdrawal volume",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Required for new or expanded water treatment plants sourcing from surface water or groundwater."
        }
      ]
    },
    solar_farm_utility: {
      label: "Utility-Scale Solar Farm",
      description: "Ground-mounted utility-scale photovoltaic solar generation facilities, typically >1 MW.",
      permits: [
        {
          id: "nepa",
          name: "NEPA EIS",
          agency: "BLM / DOE / USFS (lead federal agency)",
          level: "federal",
          trigger: "Federal land, federal funding, BLM ROW, or federal interconnection",
          typical_timeline: "18-36 months",
          priority: "required",
          notes: "Utility-scale solar on federal land triggers NEPA EIS. Even private land projects may have federal nexus through interconnection."
        },
        {
          id: "blm_row",
          name: "BLM Right-of-Way Grant",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Project on BLM-managed federal land",
          typical_timeline: "12-36 months",
          priority: "conditional",
          notes: "Many utility solar projects are on BLM land in the West. Competitive solicitation or direct application. Acreage rents apply."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1 Obstruction Evaluation",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "Structures >200 ft AGL, or near airports \u2014 racking systems and inverter stations",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Solar tracking structures and inverter buildings may trigger. File via oeaaa.faa.gov. Required before construction."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus AND presence of listed species (desert tortoise, sage grouse, birds)",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Desert solar frequently in listed species habitat. Biological assessment and survey required. Mitigation measures common."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Phase I archaeological survey. Desert Southwest has high archaeological sensitivity."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Desert washes and ephemeral streams count as WOTUS. Nationwide permit for minor impacts."
        },
        {
          id: "state_siting",
          name: "State Utility Siting Permit / Energy Facility Permit",
          agency: "State PUC / State Energy Commission",
          level: "state",
          trigger: "Utility-scale solar above state threshold (typically >50 MW)",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "California Energy Commission (>50 MW), Nevada PUCN, Arizona ACC. Preempts local permitting for large facilities."
        },
        {
          id: "interconnection",
          name: "Transmission Interconnection Agreement",
          agency: "Utility / FERC (if interstate)",
          level: "federal",
          trigger: "All grid-tied generation projects",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "FERC jurisdiction for interstate transmission. Interconnection queue process. Often the longest critical path item for large projects."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Large area of land disturbance",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Utility solar sites disturb hundreds to thousands of acres. Linear SWPPP for access roads and collector lines."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Solar facility siting \u2014 typically requires discretionary approval",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "Often contested at local level. Visual impact, agricultural land conversion, setback, decommissioning bond issues."
        },
        {
          id: "local_building",
          name: "Building / Electrical Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All electrical and structural work",
          typical_timeline: "varies",
          priority: "required",
          notes: "Racking systems, inverters, substations, and collector lines all require permits."
        },
        {
          id: "avian_survey",
          name: "Avian and Bat Impact Study",
          agency: "U.S. Fish & Wildlife Service / State",
          level: "federal",
          trigger: "Solar facilities in or near bird habitat or flyways",
          typical_timeline: "6-12 months",
          priority: "conditional",
          notes: "USFWS guidelines for solar. Pre-construction surveys required. Mortality monitoring post-construction often required."
        }
      ]
    },
    wind_farm: {
      label: "Wind Energy Farm",
      description: "Utility-scale wind turbine generators, typically >5 MW, including turbines, roads, collection lines, and substations.",
      permits: [
        {
          id: "nepa",
          name: "NEPA EIS",
          agency: "BLM / DOE / USFS",
          level: "federal",
          trigger: "Federal land, BLM ROW, or federal nexus",
          typical_timeline: "18-36 months",
          priority: "required",
          notes: "Most utility wind has federal nexus. EIS typically required, not just EA."
        },
        {
          id: "fcc_asr",
          name: "FCC Antenna Structure Registration (ASR)",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "Wind turbines typically exceed 200 ft AGL \u2014 mandatory FCC registration",
          typical_timeline: "30-60 days",
          priority: "required",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. All wind turbines >200 ft AGL must register with FCC. Filing at asr.fcc.gov. FAA determination required first. Red/white lighting required per FAA determination."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1 Obstruction Evaluation",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "All wind turbines \u2014 virtually always exceed height thresholds",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Mandatory for all wind turbines. File at oeaaa.faa.gov. Lighting, marking requirements specified. Prerequisite to FCC ASR."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus AND listed species or critical habitat",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Eagle take permit (BGEPA) may also be required. Eagle Conservation Plan often required."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus \u2014 BLM, DOE, or other federal involvement",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Visual effects on historic properties. APE can be very large for tall structures."
        },
        {
          id: "blm_row",
          name: "BLM Right-of-Way Grant",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Project on BLM-managed land",
          typical_timeline: "12-36 months",
          priority: "conditional",
          notes: "Wind resource areas in the West frequently on BLM land."
        },
        {
          id: "state_siting",
          name: "State Utility Siting Permit",
          agency: "State PUC / Energy Commission",
          level: "state",
          trigger: "Utility-scale wind above state threshold",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "State-level permitting for large wind projects. May preempt local."
        },
        {
          id: "interconnection",
          name: "Transmission Interconnection Agreement",
          agency: "Utility / FERC",
          level: "federal",
          trigger: "All grid-tied generation",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "FERC LGIA or SGIA. Queue position critical. Often 2-4 year process."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Access roads and turbine pads may cross jurisdictional waters."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Large land disturbance",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Wind projects disturb significant acreage for roads, turbine pads, and collection systems."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Wind turbine siting in virtually all zoning districts",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "Often highly contested. Setback, noise, shadow flicker, and decommissioning bond are key issues."
        },
        {
          id: "bat_survey",
          name: "Bat Acoustic Survey / Take Permit",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Wind turbines are high mortality risk for bats \u2014 surveys required",
          typical_timeline: "6-12 months",
          priority: "conditional",
          notes: "Acoustic bat monitoring required pre-construction. Curtailment agreements common. Indiana bat and little brown bat of concern."
        },
        {
          id: "noise_ordinance",
          name: "Noise Ordinance Compliance / Variance",
          agency: "Local Government",
          level: "local",
          trigger: "Wind turbines near residences \u2014 noise levels may exceed local limits",
          typical_timeline: "30-90 days",
          priority: "conditional",
          notes: "Setback requirements and noise limits vary widely. Acoustic study required. Often a condition of CUP."
        },
        {
          id: "shadow_flicker",
          name: "Shadow Flicker Analysis and Compliance",
          agency: "Local Government",
          level: "local",
          trigger: "Wind turbines near occupied structures",
          typical_timeline: "30-60 days",
          priority: "conditional",
          notes: "Many jurisdictions require shadow flicker analysis. 30 hours/year limit is common standard. Shutdown controllers may be required."
        },
        {
          id: "avian_survey",
          name: "Avian Impact Study",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Wind projects in bird migration corridors or raptor habitat",
          typical_timeline: "6-12 months",
          priority: "required",
          notes: "USFWS Land-Based Wind Energy Guidelines. Two-year pre-construction surveys recommended. Eagle Conservation Plan may be required."
        }
      ]
    },
    data_center: {
      label: "Data Center",
      description: "Construction of large data center facilities including server buildings, cooling systems, backup power, and associated infrastructure.",
      permits: [
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Data centers require industrial zoning \u2014 often need discretionary approval",
          typical_timeline: "3-6 months",
          priority: "required",
          notes: "Data centers are often sited in light industrial or commercial zones requiring CUP. Water use, noise, and visual impact are key issues."
        },
        {
          id: "local_building",
          name: "Building Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All construction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Complex industrial occupancy. Mission-critical structural standards."
        },
        {
          id: "local_fire",
          name: "Fire Permit",
          agency: "Local Fire Department (AHJ)",
          level: "local",
          trigger: "All data centers \u2014 high-piled storage, suppression systems, generators",
          typical_timeline: "2-4 weeks",
          priority: "required",
          notes: "Clean agent suppression systems, battery storage, emergency generators. Complex fire plan review."
        },
        {
          id: "air_quality_minor",
          name: "Air Quality Permit \u2014 Backup Generators",
          agency: "EPA / State Air Quality Agency",
          level: "state",
          trigger: "Emergency backup diesel generators (NOx/PM emissions)",
          typical_timeline: "3-18 months",
          priority: "conditional",
          notes: "Large data centers have MW-scale diesel generator banks. California and other states require permits. Title V if cumulative emissions exceed major source thresholds."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Land disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Data center campuses often disturb large areas."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Required if site has jurisdictional wetlands or streams."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus AND listed species habitat",
          typical_timeline: "135 days",
          priority: "conditional",
          notes: "Triggered by federal permits (404) with listed species present."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "Cooling towers, stacks, or structures exceeding height thresholds near airports",
          typical_timeline: "30-45 days",
          priority: "conditional",
          notes: "Large cooling towers at data centers may exceed height thresholds in airport approach/departure zones."
        },
        {
          id: "fcc_wireless",
          name: "FCC Coordination \u2014 On-Site Communications",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "Licensed wireless communications infrastructure serving the data center",
          typical_timeline: "30-60 days",
          priority: "conditional",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. Data centers with licensed wireless backhaul, microwave links, or private LTE/5G networks need FCC licenses. File via ULS system."
        },
        {
          id: "hazmat_storage",
          name: "Hazardous Materials Storage Permit",
          agency: "Local Fire Department / EPA",
          level: "local",
          trigger: "Battery backup systems, generator fuel storage, chemical storage",
          typical_timeline: "2-8 weeks",
          priority: "required",
          notes: "Lithium battery storage is increasingly significant. Fire code NFPA 855 compliance. EPA RMP if above thresholds."
        },
        {
          id: "ust_permit",
          name: "Underground Storage Tank Permit",
          agency: "State Environmental Agency",
          level: "state",
          trigger: "Underground diesel fuel storage for generators",
          typical_timeline: "30-60 days",
          priority: "conditional",
          notes: "UST regulations under RCRA. Secondary containment, leak detection, and financial assurance required."
        },
        {
          id: "water_rights",
          name: "Water Rights / Cooling Water Withdrawal",
          agency: "State Water Agency",
          level: "state",
          trigger: "Large cooling water withdrawals from groundwater or surface water",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Data centers are water-intensive. Some jurisdictions are restricting new data centers due to water conflicts."
        }
      ]
    },
    oil_gas_pipeline: {
      label: "Oil / Gas Pipeline",
      description: "Interstate or intrastate oil, natural gas, or hazardous liquid pipeline construction.",
      permits: [
        {
          id: "ferc_certificate",
          name: "FERC Certificate of Public Convenience and Necessity",
          agency: "Federal Energy Regulatory Commission",
          level: "federal",
          trigger: "Interstate natural gas pipelines under Natural Gas Act",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "FERC has exclusive jurisdiction over interstate natural gas pipelines. Certificate process includes NEPA, Section 7, Section 106. FERC is lead federal agency."
        },
        {
          id: "nepa",
          name: "NEPA Environmental Impact Statement",
          agency: "FERC / Federal Lead Agency",
          level: "federal",
          trigger: "Required for all FERC-jurisdictional pipelines; also for federal land crossings",
          typical_timeline: "18-36 months",
          priority: "required",
          notes: "EIS virtually always required for new interstate pipelines. EA possible for smaller projects."
        },
        {
          id: "404ip",
          name: "Section 404 Individual Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Pipeline stream and wetland crossings \u2014 scale almost always requires Individual Permit",
          typical_timeline: "12-24 months",
          priority: "required",
          notes: "Hundreds of water crossings on typical interstate pipeline. Individual Permit with full public notice process. Directional drilling alternative may qualify for NWP."
        },
        {
          id: "s401",
          name: "Section 401 WQC \u2014 Each State",
          agency: "State Water Quality Agency",
          level: "state",
          trigger: "Required in each state with water body crossings",
          typical_timeline: "1-6 months per state",
          priority: "required",
          notes: "Separate 401 certification required in each state crossed. Critical path. States have used 401 to block projects."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS / NMFS",
          level: "federal",
          trigger: "Federal nexus \u2014 FERC certification is sufficient",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Both USFWS and NMFS consulted. Biological opinion with Incidental Take Statement."
        },
        {
          id: "s106",
          name: "Section 106 NHPA \u2014 Each State",
          agency: "SHPO (each state)",
          level: "federal",
          trigger: "Federal nexus",
          typical_timeline: "30-45 days per state",
          priority: "required",
          notes: "Separate SHPO consultation in each state. Tribal consultation required. Programmatic agreement common for multi-state pipelines."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State (each state)",
          level: "federal",
          trigger: "Large linear land disturbance",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Linear SWPPP for pipeline corridor. NOI in each state."
        },
        {
          id: "blm_row",
          name: "BLM Right-of-Way Grant",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Pipeline crossing BLM-managed federal land",
          typical_timeline: "12-24 months",
          priority: "conditional",
          notes: "Required for each federal land unit crossed. May involve competitive ROW solicitation."
        },
        {
          id: "forest_service_permit",
          name: "Forest Service Special Use Permit",
          agency: "U.S. Forest Service",
          level: "federal",
          trigger: "Pipeline crossing National Forest land",
          typical_timeline: "12-24 months",
          priority: "conditional",
          notes: "Special use authorization for NF land crossings. Environmental analysis required."
        },
        {
          id: "state_psc",
          name: "State Pipeline Siting / Safety Certificate",
          agency: "State Public Service Commission / PUC",
          level: "state",
          trigger: "Intrastate pipelines \u2014 state jurisdiction",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "State jurisdiction for intrastate pipelines. State safety and siting requirements."
        },
        {
          id: "dot_phmsa",
          name: "DOT PHMSA Pipeline Safety Registration",
          agency: "U.S. DOT Pipeline and Hazardous Materials Safety Administration",
          level: "federal",
          trigger: "All hazardous liquid and gas pipelines",
          typical_timeline: "ongoing",
          priority: "required",
          notes: "PHMSA operator registration and compliance. Annual reports, integrity management programs. Ongoing requirement."
        },
        {
          id: "railroad_crossing",
          name: "Railroad Crossing Agreement",
          agency: "FRA / Railroad Company",
          level: "federal",
          trigger: "Pipeline crossing any railroad ROW",
          typical_timeline: "3-12 months",
          priority: "conditional",
          notes: "Agreement with each railroad company crossed. FRA approval for crossings of FRA-regulated lines."
        },
        {
          id: "local_encroachment",
          name: "Encroachment Permits",
          agency: "Local Government (each jurisdiction)",
          level: "local",
          trigger: "Pipeline crossing public roads or ROW in each jurisdiction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Separate permit in each county/municipality. Traffic control plan required."
        }
      ]
    },
    mine_quarry: {
      label: "Mine / Quarry",
      description: "Surface or underground mining, quarrying, and mineral extraction operations.",
      permits: [
        {
          id: "smcra_permit",
          name: "SMCRA Surface Mining Permit",
          agency: "Office of Surface Mining Reclamation and Enforcement (OSMRE)",
          level: "federal",
          trigger: "Coal surface mining operations",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "Surface Mining Control and Reclamation Act. Reclamation bond required. State-primacy programs in most coal states."
        },
        {
          id: "nepa",
          name: "NEPA Review",
          agency: "Federal Lead Agency",
          level: "federal",
          trigger: "Federal land, federal permits, or federal nexus",
          typical_timeline: "12-36 months",
          priority: "conditional",
          notes: "Required for mines on federal land or with significant federal agency involvement."
        },
        {
          id: "blm_plan",
          name: "BLM Plan of Operations",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Mining operations on BLM-managed land",
          typical_timeline: "12-24 months",
          priority: "conditional",
          notes: "Plan of Operations required for substantial disturbance on BLM land. Environmental analysis and bonding required."
        },
        {
          id: "404ip",
          name: "Section 404 Individual Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Dewatering, drainage, or fill of waters of the US",
          typical_timeline: "12-18 months",
          priority: "conditional",
          notes: "Quarry dewatering and drainage often impacts waters of the US. Full Individual Permit process."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "U.S. Fish & Wildlife Service",
          level: "federal",
          trigger: "Federal nexus AND listed species habitat",
          typical_timeline: "135 days",
          priority: "conditional",
          notes: "Triggered by federal permits or federal land."
        },
        {
          id: "state_mining",
          name: "State Mining Permit and Reclamation Bond",
          agency: "State Mining Agency",
          level: "state",
          trigger: "All mining operations \u2014 state jurisdiction for non-coal or state-level coal primacy",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "All states require mining permits and reclamation bonds. Performance bond ensures site reclamation. Annual inspections."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Construction disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Initial construction phase. Operational stormwater may need separate MSGP."
        },
        {
          id: "air_quality_minor",
          name: "Air Quality Permit \u2014 Dust / PM",
          agency: "State Air Quality Agency",
          level: "state",
          trigger: "All quarry and mining operations generating dust/PM emissions",
          typical_timeline: "30-90 days",
          priority: "required",
          notes: "Fugitive dust, PM10/PM2.5 emissions from blasting, crushing, conveying. Dust control plan required."
        },
        {
          id: "blasting_permit",
          name: "Explosives / Blasting Permit",
          agency: "State / Local Authority",
          level: "state",
          trigger: "Use of explosives for rock blasting",
          typical_timeline: "2-4 weeks",
          priority: "conditional",
          notes: "State explosives permit required. ATF explosives storage license. Local blasting ordinance notification."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Mining/quarrying in most zoning districts",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "Often very contentious. Truck traffic, dust, noise, groundwater impacts are key concerns."
        },
        {
          id: "noise_ordinance",
          name: "Noise Variance",
          agency: "Local Government",
          level: "local",
          trigger: "Blasting and crushing operations near residences",
          typical_timeline: "30-60 days",
          priority: "conditional",
          notes: "Blasting noise, ground vibration limits. Hours of operation restrictions."
        },
        {
          id: "water_rights",
          name: "Dewatering / Water Use Rights",
          agency: "State Water Agency",
          level: "state",
          trigger: "Mine dewatering or process water use",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Large mines require significant water rights. Dewatering disposal may require NPDES permit."
        },
        {
          id: "msha_compliance",
          name: "MSHA Safety Compliance",
          agency: "Mine Safety and Health Administration",
          level: "federal",
          trigger: "All mining operations \u2014 mandatory federal safety compliance",
          typical_timeline: "ongoing",
          priority: "required",
          notes: "Ongoing requirement. MSHA inspection before operations begin. Citation system for violations. Mandatory training requirements."
        }
      ]
    },
    highway_road_widening: {
      label: "Highway / Road Widening",
      description: "Construction or widening of state or federal highways, arterials, and major roadways with federal funding.",
      permits: [
        {
          id: "nepa",
          name: "NEPA Environmental Assessment or EIS",
          agency: "FHWA",
          level: "federal",
          trigger: "Federal funding \u2014 virtually universal for highway projects",
          typical_timeline: "6-36 months",
          priority: "required",
          notes: "FHWA is lead agency. EA for smaller projects, EIS for major capacity additions. FHWA stewardship and oversight agreements with state DOTs."
        },
        {
          id: "fhwa_design",
          name: "FHWA Project Design Approval",
          agency: "Federal Highway Administration",
          level: "federal",
          trigger: "All federally-funded highway projects",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "PS&E approval required before construction can begin. FHWA and state DOT joint review."
        },
        {
          id: "section4f",
          name: "Section 4(f) Evaluation",
          agency: "FHWA / DOT",
          level: "federal",
          trigger: "Project uses (permanently or temporarily) public park, wildlife refuge, or historic site",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Section 4(f) of Department of Transportation Act. De minimis impact determination possible. Full Section 4(f) evaluation if substantial use."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Road projects almost always cross streams and wetlands",
          typical_timeline: "45 days",
          priority: "required",
          notes: "Nationwide permit for most road crossings. NWP 14 (Linear Transportation Projects) is the typical vehicle."
        },
        {
          id: "s401",
          name: "Section 401 WQC",
          agency: "State Water Quality Agency",
          level: "state",
          trigger: "Required with 404 permit",
          typical_timeline: "1-6 months",
          priority: "required",
          notes: "State certification for water quality impacts from road construction."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS",
          level: "federal",
          trigger: "Federal nexus \u2014 always present with FHWA",
          typical_timeline: "135 days",
          priority: "required",
          notes: "FHWA consultation with USFWS. Biological assessment for each project."
        },
        {
          id: "s106",
          name: "Section 106 NHPA Review",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus \u2014 always present with FHWA funding",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "FHWA programmatic agreements with SHPOs in most states streamline this process."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Construction disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "required",
          notes: "State DOT often has statewide NPDES permit for highway projects."
        },
        {
          id: "fema_clomr",
          name: "FEMA CLOMR",
          agency: "FEMA",
          level: "federal",
          trigger: "Road work affecting floodplain or floodway",
          typical_timeline: "90-180 days",
          priority: "conditional",
          notes: "Bridge replacements and road raises in floodplain commonly require CLOMR."
        },
        {
          id: "railroad_crossing",
          name: "Railroad Crossing Agreement",
          agency: "FRA / Railroad",
          level: "federal",
          trigger: "Road crossing or grade separation at railroad",
          typical_timeline: "3-12 months",
          priority: "conditional",
          notes: "Required for at-grade crossings or grade separations. FRA safety review. Railroad consent required."
        },
        {
          id: "utility_relocation",
          name: "Utility Relocation Agreements",
          agency: "Various Utilities",
          level: "local",
          trigger: "All highway widenings involving existing utilities in ROW",
          typical_timeline: "varies",
          priority: "required",
          notes: "Separate agreement with each utility. Betterment cost rules. Critical path item \u2014 utility delays frequently push schedules."
        }
      ]
    },
    hazardous_waste_facility: {
      label: "Hazardous Waste Treatment / Storage / Disposal Facility",
      description: "Facilities for treatment, storage, or disposal of hazardous waste regulated under RCRA.",
      permits: [
        {
          id: "rcra_partb",
          name: "RCRA Part B Permit",
          agency: "U.S. EPA / State Environmental Agency",
          level: "federal",
          trigger: "Any facility treating, storing, or disposing of hazardous waste",
          typical_timeline: "24-60 months",
          priority: "required",
          notes: "Most complex and lengthy permitting process in the US regulatory system. Full public participation. Technical standards, waste analysis, contingency plan, financial assurance all required."
        },
        {
          id: "nepa",
          name: "NEPA EIS",
          agency: "EPA",
          level: "federal",
          trigger: "EPA is lead agency for RCRA permit",
          typical_timeline: "18-36 months",
          priority: "required",
          notes: "EIS virtually always required for new TSDF. EPA conducts NEPA review as part of RCRA permitting."
        },
        {
          id: "air_quality_title5",
          name: "Title V Major Source Air Permit",
          agency: "EPA / State Air Quality Agency",
          level: "federal",
          trigger: "Major source thresholds \u2014 most TSDFs exceed 100/250 tpy",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Title V permits aggregate all air emissions sources at facility. Annual fees. Public comment period."
        },
        {
          id: "npdes_discharge",
          name: "NPDES Discharge Permit",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "Any discharge to surface water",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Industrial process water and stormwater with contamination potential require individual NPDES permit."
        },
        {
          id: "s401",
          name: "Section 401 WQC",
          agency: "State",
          level: "state",
          trigger: "Federal water permits",
          typical_timeline: "1-6 months",
          priority: "required",
          notes: "State certification for water quality protection."
        },
        {
          id: "state_haz_waste",
          name: "State Hazardous Waste Facility Permit",
          agency: "State Environmental Agency",
          level: "state",
          trigger: "All hazardous waste TSDFs \u2014 state-level authorization",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "State RCRA authorization programs. Most states have EPA-authorized HW programs. Separate from federal RCRA permit."
        },
        {
          id: "groundwater_monitoring",
          name: "Groundwater Monitoring Program",
          agency: "EPA / State Environmental Agency",
          level: "federal",
          trigger: "All permitted TSDFs \u2014 mandatory",
          typical_timeline: "ongoing",
          priority: "required",
          notes: "Detection monitoring, assessment monitoring, or corrective action monitoring depending on facility history. Ongoing requirement."
        },
        {
          id: "financial_assurance",
          name: "Financial Assurance \u2014 Closure / Cleanup",
          agency: "EPA / State",
          level: "federal",
          trigger: "All permitted TSDFs",
          typical_timeline: "ongoing",
          priority: "required",
          notes: "Must demonstrate financial ability to close facility and remediate. Surety bond, LOC, insurance, or corporate guarantee. Ongoing requirement."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Siting of hazardous waste facility",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "Often extremely contentious. Community opposition is typical. Facility siting laws in some states (LULU regulations)."
        },
        {
          id: "epcra_sara",
          name: "EPCRA / SARA Title III Tier II Reporting",
          agency: "EPA / State Emergency Response Commission",
          level: "federal",
          trigger: "Hazardous chemicals stored above threshold quantities",
          typical_timeline: "ongoing",
          priority: "required",
          notes: "Annual Tier II report to SERC, LEPC, and local fire department. Emergency planning notification. Ongoing requirement."
        }
      ]
    },
    transmission_line: {
      label: "Electrical Transmission Line",
      description: "High-voltage electrical transmission line construction including towers, conductors, and substations.",
      permits: [
        {
          id: "nepa",
          name: "NEPA EIS",
          agency: "Federal Lead Agency (BLM/USFS/DOE)",
          level: "federal",
          trigger: "Federal land crossings or federal agency involvement",
          typical_timeline: "18-36 months",
          priority: "required",
          notes: "EIS typically required for major transmission projects. Multiple federal agencies involved."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1 Obstruction Evaluation",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "Transmission towers \u2014 virtually all exceed 200 ft or are in airport approach zones",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Mandatory for towers >200 ft AGL. Marking and lighting specifications. File for each structure."
        },
        {
          id: "fcc_asr",
          name: "FCC Antenna Structure Registration",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "Communications equipment attached to transmission towers",
          typical_timeline: "30-60 days",
          priority: "conditional",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. If transmission towers carry communications antennas (OPGW, microwave, wireless), FCC ASR registration required for towers >200 ft."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Linear project crossing many streams and wetlands",
          typical_timeline: "45 days",
          priority: "required",
          notes: "NWP 57 (Electric Utility Line Activities) is the primary vehicle. PCN required for most crossings."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS",
          level: "federal",
          trigger: "Federal nexus AND listed species \u2014 bird collision risk is primary concern",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Bird collision risk with transmission lines. Eagle protection concerns. Avian protection plan may be required."
        },
        {
          id: "s106",
          name: "Section 106 NHPA \u2014 Each State",
          agency: "SHPO (each state)",
          level: "federal",
          trigger: "Federal nexus",
          typical_timeline: "30-45 days per state",
          priority: "required",
          notes: "Visual effects on historic properties. APE is large. Programmatic agreement common."
        },
        {
          id: "blm_row",
          name: "BLM Right-of-Way Grant",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Transmission line crossing BLM federal land",
          typical_timeline: "12-36 months",
          priority: "conditional",
          notes: "BLM ROW grant for each federal land parcel crossed. Western transmission lines frequently cross BLM land."
        },
        {
          id: "state_cpcn",
          name: "Certificate of Public Convenience and Necessity",
          agency: "State Public Utilities Commission",
          level: "state",
          trigger: "Utility transmission lines \u2014 state PUC jurisdiction",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "State siting authority for transmission lines. Public interest standard. Environmental review as part of CPCN process."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Construction disturbance along transmission corridor",
          typical_timeline: "30 days",
          priority: "required",
          notes: "NOI in each state. Linear SWPPP for access roads and stringing operations."
        },
        {
          id: "local_encroachment",
          name: "Encroachment Permits",
          agency: "Local Government",
          level: "local",
          trigger: "Transmission line crossing public roads in each jurisdiction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Separate permit in each county/municipality where transmission line crosses public roads."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Transmission tower siting in most zoning districts",
          typical_timeline: "3-12 months per jurisdiction",
          priority: "conditional",
          notes: "State CPCN may preempt local permitting in some states. Verify state preemption before seeking local CUPs."
        }
      ]
    },
    wireless_cell_tower: {
      label: "Wireless / Cell Tower",
      description: "Construction of wireless telecommunications towers, antennas, and associated equipment for cellular, broadcast, or other communications.",
      permits: [
        {
          id: "fcc_asr",
          name: "FCC Antenna Structure Registration (ASR)",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "Structures >200 ft AGL, OR any height if within certain distances of airports",
          typical_timeline: "30-60 days",
          priority: "required",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. Mandatory registration before construction. File at asr.fcc.gov. FAA Form 7460-1 must be obtained first. Structure owner (not carrier) is responsible."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1 Obstruction Evaluation",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "Structures >200 ft AGL, within 20,000 ft of any airport, or in approach/departure zones",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Required before FCC ASR filing. File at oeaaa.faa.gov. Lighting and marking requirements specified in FAA determination."
        },
        {
          id: "fcc_environmental",
          name: "FCC Environmental Review (47 CFR Part 1)",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "All FCC-licensed facilities \u2014 FCC serves as lead NEPA agency for tower projects",
          typical_timeline: "30-90 days",
          priority: "required",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. FCC conducts NEPA review under 47 CFR Part 1 Subpart I. Categorical exclusion applies if no significant environmental effects. EA required if exclusion does not apply."
        },
        {
          id: "fcc_sec106",
          name: "FCC Section 106 Historic Preservation Review",
          agency: "FCC / SHPO / ACHP",
          level: "federal",
          trigger: "All FCC-licensed communications facilities",
          typical_timeline: "30-60 days",
          priority: "required",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. FCC has its own Nationwide Programmatic Agreement (NPA) with ACHP and NCSHPO \u2014 different from standard NHPA Section 106. APE typically 0.5-mile radius. Tribal consultation required."
        },
        {
          id: "fcc_rf_exposure",
          name: "FCC RF Exposure Compliance (OET Bulletin 65)",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "All FCC-regulated transmitters",
          typical_timeline: "30 days",
          priority: "required",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. Must demonstrate compliance with MPE limits before licensing. Cumulative analysis of all co-located transmitters required. Signage and access restriction may be required."
        },
        {
          id: "fcc_small_cell",
          name: "FCC Section 6409(a) Small Cell / 5G Permit",
          agency: "FCC / Local Government",
          level: "federal",
          trigger: "Small cells, DAS, or 5G collocations on existing structures \u2014 federal shot clocks apply",
          typical_timeline: "60-90 days",
          priority: "conditional",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. FCC limits local government ability to deny collocations. 60-day shot clock for collocations on existing structures, 90-day for new builds. Deemed granted if local government misses deadline."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit / Special Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "New tower construction in virtually all zoning districts",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "Most contentious local permit for towers. Visual impact, property values, and RF health concerns (though FCC preempts RF health objections). Stealth/camouflage designs increasingly required."
        },
        {
          id: "local_building",
          name: "Building Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All tower construction",
          typical_timeline: "2-8 weeks",
          priority: "required",
          notes: "Structural drawings, foundation design, electrical for equipment. PE-stamped."
        },
        {
          id: "local_zoning",
          name: "Zoning Variance / Height Variance",
          agency: "Local Zoning Board",
          level: "local",
          trigger: "Tower exceeding local height limits",
          typical_timeline: "3-6 months",
          priority: "conditional",
          notes: "May be required if proposed tower height exceeds local zoning limits. Public hearing required."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS",
          level: "federal",
          trigger: "Federal nexus (federal land) AND listed species habitat",
          typical_timeline: "135 days",
          priority: "conditional",
          notes: "Required if tower on BLM/USFS land. Bird and bat mortality concerns."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Site disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "conditional",
          notes: "Tower sites often <1 acre but access roads can push total over threshold."
        }
      ]
    },
    industrial_manufacturing: {
      label: "Industrial / Manufacturing Plant",
      description: "Construction of industrial manufacturing facilities including factories, processing plants, and heavy industrial uses.",
      permits: [
        {
          id: "local_cup",
          name: "Conditional Use Permit",
          agency: "Local Planning Department",
          level: "local",
          trigger: "Industrial use in most zoning districts",
          typical_timeline: "3-6 months",
          priority: "required",
          notes: "Most manufacturing requires CUP even in industrial zones due to specific use standards."
        },
        {
          id: "local_building",
          name: "Building Permit",
          agency: "Local Building Department",
          level: "local",
          trigger: "All construction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Industrial occupancy \u2014 complex plan review. May require special inspections."
        },
        {
          id: "air_quality_title5",
          name: "Air Quality Permit (Title V if major source)",
          agency: "EPA / State Air Quality Agency",
          level: "federal",
          trigger: "Emissions of regulated pollutants \u2014 Title V if >100/250 tpy",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Title V for major sources (100 tpy criteria pollutants, or lower for HAPs). Minor source NSR permit for smaller facilities. Critical path item."
        },
        {
          id: "npdes_industrial",
          name: "NPDES Industrial Stormwater Permit (MSGP)",
          agency: "EPA / State",
          level: "federal",
          trigger: "Industrial activities with stormwater discharge potential",
          typical_timeline: "30-90 days",
          priority: "required",
          notes: "Multi-Sector General Permit for most industrial categories. Stormwater Pollution Prevention Plan required."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Construction disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Required during construction phase."
        },
        {
          id: "404nwp",
          name: "Section 404 Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Waters of the US on site",
          typical_timeline: "45 days",
          priority: "conditional",
          notes: "Required if site has jurisdictional wetlands or streams."
        },
        {
          id: "local_fire_hazmat",
          name: "Fire / HazMat Permit",
          agency: "Local Fire Department (AHJ)",
          level: "local",
          trigger: "Chemical storage, hazardous materials, industrial processes",
          typical_timeline: "2-8 weeks",
          priority: "required",
          notes: "High-hazard occupancy. Chemical inventory review. NFPA compliance. Fire plan review."
        },
        {
          id: "rcra_generator",
          name: "RCRA Hazardous Waste Generator ID",
          agency: "U.S. EPA / State Environmental Agency",
          level: "federal",
          trigger: "Generation of hazardous waste during manufacturing process",
          typical_timeline: "30 days",
          priority: "conditional",
          notes: "EPA ID number required for HW generators. LQG, SQG, or VSQG status determines regulatory requirements."
        },
        {
          id: "ust_permit",
          name: "Underground Storage Tank Permit",
          agency: "State Environmental Agency",
          level: "state",
          trigger: "Underground petroleum or chemical storage tanks",
          typical_timeline: "30-60 days",
          priority: "conditional",
          notes: "UST regulations under RCRA Subtitle I. Secondary containment, leak detection, and financial assurance required."
        },
        {
          id: "osha_psm",
          name: "OSHA Process Safety Management",
          agency: "OSHA",
          level: "federal",
          trigger: "Highly hazardous chemicals above threshold quantities",
          typical_timeline: "ongoing",
          priority: "conditional",
          notes: "29 CFR 1910.119. Process hazard analysis, operating procedures, pre-startup safety review required. Ongoing compliance."
        },
        {
          id: "epcra_sara",
          name: "EPCRA / SARA Title III Reporting",
          agency: "EPA / SERC",
          level: "federal",
          trigger: "Hazardous chemicals stored above threshold quantities",
          typical_timeline: "ongoing",
          priority: "conditional",
          notes: "Annual Tier II reporting. Emergency planning notification. TRI reporting if applicable."
        },
        {
          id: "faa_7460",
          name: "FAA Form 7460-1",
          agency: "Federal Aviation Administration",
          level: "federal",
          trigger: "Exhaust stacks or structures >200 ft AGL",
          typical_timeline: "30-45 days",
          priority: "conditional",
          notes: "Industrial stacks may trigger FAA review. File at oeaaa.faa.gov."
        }
      ]
    },
    port_marine: {
      label: "Port / Marine Facility",
      description: "Construction or expansion of ports, marinas, wharves, piers, and other marine infrastructure in navigable waters.",
      permits: [
        {
          id: "usace_sec10",
          name: "USACE Section 10 Permit (Rivers and Harbors Act)",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Any structure in, over, or affecting navigable waters of the US",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Rivers and Harbors Act Section 10. Separate from Section 404 but often processed together. Navigation impacts primary concern."
        },
        {
          id: "404ip",
          name: "Section 404 Individual Permit \u2014 Dredge and Fill",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Dredging and filling in waters of the US",
          typical_timeline: "12-18 months",
          priority: "required",
          notes: "Port construction requires substantial dredging and fill. Individual Permit with full public notice process. 404(b)(1) alternatives analysis required."
        },
        {
          id: "coast_guard",
          name: "U.S. Coast Guard Bridge / Structure Permit",
          agency: "U.S. Coast Guard",
          level: "federal",
          trigger: "Bridges, causeways, or structures affecting navigation",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "USCG reviews navigation safety, clearances, lighting requirements. Bridge Act permitting."
        },
        {
          id: "nepa",
          name: "NEPA Environmental Review",
          agency: "Multiple Federal Agencies",
          level: "federal",
          trigger: "Multiple federal agencies involved \u2014 NEPA required",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "Corps is lead federal agency. EIS typically required for major port expansions."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS / NMFS",
          level: "federal",
          trigger: "Federal nexus \u2014 marine species concerns",
          typical_timeline: "135 days",
          priority: "required",
          notes: "NMFS consulted for marine/anadromous species. Manatee, sea turtle, marine mammal concerns depending on location."
        },
        {
          id: "s106",
          name: "Section 106 NHPA",
          agency: "SHPO",
          level: "federal",
          trigger: "Federal nexus",
          typical_timeline: "30-45 days",
          priority: "required",
          notes: "Underwater archaeological resources concern in historic waterways."
        },
        {
          id: "s401",
          name: "Section 401 WQC",
          agency: "State Water Quality Agency",
          level: "state",
          trigger: "Required with Section 404 permit",
          typical_timeline: "1-6 months",
          priority: "required",
          notes: "State certification for water quality. Dredging turbidity and disposal concerns."
        },
        {
          id: "coastal_cdp",
          name: "Coastal Development Permit",
          agency: "State Coastal Commission / Coastal Management Agency",
          level: "state",
          trigger: "Development in coastal zone \u2014 coastal states",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "California Coastal Commission, Oregon DSL, Washington Shoreline permit, etc. Coastal consistency with federal Coastal Zone Management Act."
        },
        {
          id: "state_tidelands",
          name: "State Tidelands / Submerged Lands Lease",
          agency: "State Lands Commission / State Lands Agency",
          level: "state",
          trigger: "Use of state-owned tidelands or submerged lands",
          typical_timeline: "6-18 months",
          priority: "required",
          notes: "Tidelands and navigable waters below mean high tide are state-owned in most states. Lease or easement required."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Construction disturbance >1 acre",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Required during upland construction phases."
        },
        {
          id: "oil_spill_plan",
          name: "Oil Spill Contingency / Response Plan",
          agency: "EPA / U.S. Coast Guard",
          level: "federal",
          trigger: "Facilities handling petroleum products",
          typical_timeline: "30-90 days",
          priority: "required",
          notes: "SPCC (Spill Prevention, Control, and Countermeasure) plan for facilities with oil above threshold. Facility Response Plan if worst-case >1,000 bbls."
        },
        {
          id: "fcc_maritime",
          name: "FCC Maritime Communications License",
          agency: "Federal Communications Commission",
          level: "federal",
          trigger: "Port operating vessel communications, VHF radio, or maritime communications systems",
          typical_timeline: "30-60 days",
          priority: "conditional",
          category: "fcc",
          notes: "\u26A0\uFE0F FCC PERMIT \u2014 NEW CATEGORY. Marine VHF licenses required for port authority vessel operations. File via FCC ULS. Separate from shore-based communications licenses."
        },
        {
          id: "local_cup",
          name: "Conditional Use Permit / Port Authority Permit",
          agency: "Local Planning / Port Authority",
          level: "local",
          trigger: "Port development within local jurisdiction",
          typical_timeline: "3-12 months",
          priority: "required",
          notes: "Port Authority may have separate permitting authority. Local land use approval also required."
        }
      ]
    },
    linear_water_infrastructure: {
      label: "Linear Water Infrastructure (Aqueduct / Canal / Large Waterline)",
      description: "Large-scale water conveyance infrastructure including aqueducts, canals, major water transmission lines, and raw water conveyance systems.",
      permits: [
        {
          id: "nepa",
          name: "NEPA Environmental Review",
          agency: "Federal Lead Agency (Bureau of Reclamation / EPA / USACE)",
          level: "federal",
          trigger: "Federal funding or federal agency involvement \u2014 nearly universal for large water infrastructure",
          typical_timeline: "12-36 months",
          priority: "required",
          notes: "Bureau of Reclamation is often lead agency for western water infrastructure. EIS typically required."
        },
        {
          id: "404ip",
          name: "Section 404 Individual Permit",
          agency: "U.S. Army Corps of Engineers",
          level: "federal",
          trigger: "Extensive crossings of streams and wetlands along linear route",
          typical_timeline: "12-24 months",
          priority: "required",
          notes: "Large water conveyance crosses hundreds of WOTUS. Individual Permit with full public notice process."
        },
        {
          id: "s401",
          name: "Section 401 WQC \u2014 Each State",
          agency: "State Water Quality Agency",
          level: "state",
          trigger: "Required with Section 404 permit in each state",
          typical_timeline: "1-6 months per state",
          priority: "required",
          notes: "Separate 401 certification in each state crossed."
        },
        {
          id: "esa7",
          name: "ESA Section 7 Consultation",
          agency: "USFWS",
          level: "federal",
          trigger: "Federal nexus AND listed species along route",
          typical_timeline: "135 days",
          priority: "required",
          notes: "Biological assessment for entire project corridor. Programmatic consultation common for long routes."
        },
        {
          id: "s106",
          name: "Section 106 NHPA",
          agency: "SHPO (each state)",
          level: "federal",
          trigger: "Federal nexus",
          typical_timeline: "30-45 days per state",
          priority: "required",
          notes: "Phase I archaeological survey along entire corridor. Programmatic agreement common."
        },
        {
          id: "water_rights",
          name: "Water Rights / Appropriation Permit",
          agency: "State Water Agency",
          level: "state",
          trigger: "Conveyance of new water supply \u2014 water rights are required",
          typical_timeline: "6-24 months",
          priority: "required",
          notes: "Often the critical path item for western water projects. Prior appropriation doctrine. May require legislative authorization for large public projects."
        },
        {
          id: "blm_row",
          name: "BLM Right-of-Way Grant",
          agency: "Bureau of Land Management",
          level: "federal",
          trigger: "Infrastructure crossing BLM-managed federal land",
          typical_timeline: "12-24 months",
          priority: "conditional",
          notes: "Western aqueducts frequently cross BLM land. ROW grant for each federal land parcel."
        },
        {
          id: "bureau_reclamation",
          name: "Bureau of Reclamation Easement / Permit",
          agency: "Bureau of Reclamation",
          level: "federal",
          trigger: "Project crossing or using Bureau of Reclamation infrastructure or land",
          typical_timeline: "12-24 months",
          priority: "conditional",
          notes: "Bureau of Reclamation manages extensive water infrastructure in the West. Crossing agreements and easements required for projects intersecting their facilities."
        },
        {
          id: "cgp",
          name: "NPDES Construction General Permit / SWPPP",
          agency: "EPA / State",
          level: "federal",
          trigger: "Large linear construction disturbance",
          typical_timeline: "30 days",
          priority: "required",
          notes: "Linear SWPPP for entire project corridor. NOI in each state."
        },
        {
          id: "railroad_crossing",
          name: "Railroad Crossing Agreements",
          agency: "FRA / Railroad Companies",
          level: "federal",
          trigger: "Waterline crossing railroad ROW",
          typical_timeline: "3-12 months",
          priority: "conditional",
          notes: "Agreement with each railroad company crossed. Boring/jacking under tracks typically required."
        },
        {
          id: "local_encroachment",
          name: "Encroachment Permits",
          agency: "Local Government (each jurisdiction)",
          level: "local",
          trigger: "Waterline crossing public roads and ROW in each jurisdiction",
          typical_timeline: "varies",
          priority: "required",
          notes: "Separate permit in each county/municipality. Traffic control plan required."
        },
        {
          id: "fema_clomr",
          name: "FEMA CLOMR",
          agency: "FEMA",
          level: "federal",
          trigger: "Aqueduct or canal affecting flood mapping",
          typical_timeline: "90-180 days",
          priority: "conditional",
          notes: "Required if project changes flood storage or conveyance capacity affecting FEMA FIRM maps."
        },
        {
          id: "state_dam_safety",
          name: "State Dam Safety Permit",
          agency: "State Dam Safety Program",
          level: "state",
          trigger: "Any impoundment, headworks, or control structure meeting dam safety thresholds",
          typical_timeline: "6-24 months",
          priority: "conditional",
          notes: "Intake structures and flow control facilities may qualify as dams under state law. State thresholds vary."
        }
      ]
    }
  }
};

// ../../../hesiod-checks-api/src/permits/data/state-env.ts
var STATE_ENV = {
  TX: {
    stormwater: { program: "TPDES Construction General Permit", number: "TXR150000", agency: "Texas Commission on Environmental Quality (TCEQ)", portal: "https://www.tceq.texas.gov/permitting/stormwater/construction", threshold: "\u22651 acre disturbed (small 1\u20135 ac: file NOI or use low-rainfall waiver; large \u22655 ac: NOI required). File the NOI via TCEQ STEERS (eNOI); a SWP3 (Texas SWPPP) must be on site." },
    esc: { program: "Erosion & sediment control via the TXR150000 SWP3 (no standalone state E&SC permit)", agency: "TCEQ / local jurisdiction", note: "Texas has no separate state E&SC permit \u2014 erosion/sediment controls are part of the SWP3 under the CGP. Many cities/counties require a LOCAL grading or site-development permit that includes E&SC review." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "TCEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters in the state." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Fort Worth, Galveston, Albuquerque, Tulsa districts)", assumed: false, note: "Texas has NOT assumed \xA7404 \u2014 wetland dredge/fill is federal Corps jurisdiction. Limited standalone state wetland regulation." },
    review: null,
    // Texas has NO state environmental review act (no CEQA/SEPA-style "little NEPA").
    air: { program: "TCEQ Air Permits (NSR / Standard Permits / PBR); construction fugitive dust", agency: "TCEQ", when: "Required for stationary sources with air emissions and certain construction. Routine land-disturbance dust is handled via the SWP3 / local rules, not a standalone state permit." },
    stateSpecific: [
      { name: "Edwards Aquifer Protection Plan (EAPP)", agency: "TCEQ Edwards Aquifer Protection Program (30 TAC Ch. 213)", portal: "https://www.tceq.texas.gov/permitting/eapp", when: "Required BEFORE construction over the Edwards Aquifer Recharge, Contributing, or Transition zones (Central Texas \u2014 Austin/San Antonio/Hill Country corridor). A WPAP/contributing-zone plan must be approved by TCEQ before ground disturbance." }
    ],
    species: { agency: "Texas Parks & Wildlife Dept (TPWD) for state-listed; USFWS for federally-listed (ESA)", note: "TPWD consultation for state species of concern; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "TCEQ (surface water) + local Groundwater Conservation Districts", note: "Surface-water rights/appropriation via TCEQ; groundwater regulated by local GCDs (which cover most of Texas)." },
    damSafety: { agency: "TCEQ Dam Safety Program (30 TAC Ch. 299)", threshold: "Jurisdictional dams generally \u226525 ft height & >15 ac-ft storage, or >50 ac-ft regardless of height (with hazard-class exemptions)." },
    summary: "Texas runs its own EPA-delegated NPDES program through TCEQ: construction stormwater is the TPDES Construction General Permit TXR150000 (file the NOI via STEERS; SWP3 on site; \u22651 acre). Texas has NO state environmental review act (no CEQA-equivalent) and has not assumed \xA7404 (USACE handles wetlands). The signature Texas requirement is the Edwards Aquifer Protection Plan \u2014 required before any construction over the Edwards Aquifer zones in Central Texas. Air = TCEQ; species = TPWD; water rights = TCEQ + local Groundwater Conservation Districts.",
    sources: ["https://www.tceq.texas.gov/permitting/stormwater/construction", "https://www.tceq.texas.gov/permitting/eapp", "https://www.tceq.texas.gov/permitting/stormwater/general/construction/txr150000.pdf"]
  },
  FL: {
    stormwater: { program: "NPDES Construction Generic Permit (CGP)", number: "FLR10", agency: "Florida Dept of Environmental Protection (FDEP)", portal: "https://floridadep.gov/water/stormwater/content/construction-activity", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan) discharging to surface waters or an MS4. File a Notice of Intent; a SWPPP is required. SEPARATE from the ERP and from any local stormwater permit." },
    esc: { program: "Erosion & sediment control via the CGP SWPPP and the ERP stormwater system (no standalone state E&SC permit)", agency: "FDEP / Water Management District / local", note: "No separate state E&SC permit \u2014 controls live in the SWPPP (CGP) and the ERP-approved stormwater management system. Local governments may add land-clearing/site permits." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "FDEP (typically bundled into the ERP)", note: "In Florida the \xA7401 certification is generally handled through the ERP process." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Jacksonville District)", assumed: false, note: "IMPORTANT: Florida\u2019s State 404 Program was SUSPENDED by a federal court order (Feb 2024; the D.C. Circuit denied reinstatement May 2024). The USACE Jacksonville District again processes ALL \xA7404 dredge-and-fill permits in Florida. Wetland/surface-water impacts are ALSO regulated by the state ERP \u2014 a separate, parallel requirement." },
    review: null,
    air: { program: "FDEP Division of Air Resource Management (construction/operation permits)", agency: "FDEP", when: "Stationary sources with air emissions; routine land-disturbance dust handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Environmental Resource Permit (ERP) \u2014 the central FL site-civil permit", agency: "FDEP district offices OR one of the 5 Water Management Districts by region: NWFWMD (Panhandle), SRWMD (north-central/Suwannee), SJRWMD (NE & east-central, incl. Jacksonville/Orlando area), SWFWMD (Tampa Bay/SW), SFWMD (South FL, incl. Miami/Palm Beach)", portal: "https://floridadep.gov/water/submerged-lands-environmental-resources-coordination/content/environmental-resource-permitting", when: "Required for stormwater management systems, dredge/fill in wetlands or surface waters, and alteration of surface-water flows \u2014 INCLUDING upland construction that generates stormwater runoff. Most FL land-development sites need one; WMD vs FDEP depends on project type/region." }
    ],
    species: { agency: "FL Fish & Wildlife Conservation Commission (FWC) for state-listed (incl. gopher tortoise relocation permits); USFWS for federally-listed", note: "Gopher tortoise relocation permits via FWC are a common, frequently-missed FL site requirement." },
    waterRights: { agency: "Water Management Districts \u2014 Consumptive Use / Water Use Permit (CUP)", note: "Water withdrawals/use permitted by the regional WMD." },
    damSafety: { agency: "Water Management Districts (impoundments regulated via the ERP / works-of-the-district)", threshold: "Florida has no standalone mountain-state-style dam-safety statute; dams/impoundments are handled through the ERP / WMD rules." },
    summary: "Florida delegates NPDES to FDEP: construction stormwater is the Construction Generic Permit (CGP, FLR10; NOI + SWPPP; \u22651 acre). The defining Florida requirement is the Environmental Resource Permit (ERP) \u2014 stormwater systems, wetland/surface-water impacts, and alteration of flows \u2014 administered by FDEP or one of the 5 Water Management Districts by region; most land-dev sites need one. Florida has NO state environmental review act. NOTE: Florida\u2019s State 404 program was suspended in 2024, so USACE (Jacksonville District) again handles all \xA7404 wetland dredge/fill. Species = FWC (watch gopher tortoise) + USFWS; water use = WMD CUP.",
    sources: ["https://floridadep.gov/water/stormwater/content/construction-activity", "https://floridadep.gov/water/submerged-lands-environmental-resources-coordination/content/environmental-resource-permitting", "https://floridadep.gov/water/submerged-lands-environmental-resources-coordination/content/state-404-program"]
  },
  CO: {
    stormwater: { program: "Colorado Discharge Permit System (CDPS) Construction Stormwater General Permit", number: "COR400000", agency: "Colorado Dept of Public Health & Environment (CDPHE) \u2014 Water Quality Control Division (WQCD)", portal: "https://cdphe.colorado.gov/cor400000-stormwater-discharge", threshold: "\u22651 acre disturbed, OR <1 ac if part of a larger common plan of development \u22651 ac. Apply for coverage via CDPHE; a Stormwater Management Plan (SWMP) must be kept on site. (Sites <5 ac not part of a \u22655-ac common plan may inquire with the local jurisdiction about coverage in lieu of a state application.)" },
    esc: { program: "Erosion & sediment control via the COR400000 SWMP; many Front Range jurisdictions add a LOCAL combined grading-erosion permit (e.g. Denver GESC \u2014 Grading, Erosion & Sediment Control)", agency: "CDPHE WQCD (state) + local public works/engineering", note: "Colorado has no separate standalone state E&SC permit \u2014 controls live in the SWMP under COR400000. Local grading/erosion permits are common and often the binding requirement (Denver requires a GESC permit for most land disturbance)." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "CDPHE Water Quality Control Division", note: "Issued in connection with a USACE \xA7404 authorization affecting state waters." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha & Albuquerque/Sacramento districts cover CO)", assumed: false, note: "Colorado has NOT assumed \xA7404 \u2014 wetland dredge/fill is federal Corps jurisdiction. (CO worked on a state dredge-and-fill program after the 2023 Sackett decision narrowed federal WOTUS jurisdiction, but federally there is no assumed state program; verify current state-program status before relying on it.)" },
    review: null,
    // Colorado has NO state environmental review act (no CEQA/SEPA-style "little NEPA").
    air: { program: "Air Pollution Emission Notice (APEN) + construction permit; fugitive-dust control", agency: "CDPHE Air Pollution Control Division (APCD)", when: "Land-disturbance fugitive dust: surface disturbances that EXCEED 25 contiguous acres OR last >6 months require an APEN and a construction permit (smaller/shorter are exempt). Front Range ozone nonattainment adds scrutiny. Stationary sources with emissions also need APENs/permits." },
    stateSpecific: [
      { name: "Local Grading/Erosion permit (e.g. Denver GESC)", agency: "Municipal/county engineering & public works", when: "Most CO land-development sites need a local grading & erosion-control permit in addition to the state COR400000 \u2014 frequently the controlling ground-disturbance approval on the Front Range." },
      { name: "Senate Bill 181 / oil-&-gas siting (if applicable)", agency: "CO Energy & Carbon Management Commission (ECMC, formerly COGCC) + local", when: "Only for oil-&-gas-adjacent development; not a typical site-civil requirement but worth flagging in CO." }
    ],
    species: { agency: "Colorado Parks & Wildlife (CPW) for state species; USFWS for federally-listed (ESA)", note: "CPW consultation for state-listed species / sensitive habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species (e.g. Preble\u2019s meadow jumping mouse along Front Range riparian corridors) is present." },
    waterRights: { agency: "CO Division of Water Resources (DWR) / Office of the State Engineer + the Water Courts (7 water divisions)", note: 'SIGNIFICANT in Colorado: pure prior-appropriation ("first in time, first in right"). Water rights are adjudicated by the Water Courts and administered by DWR; well permits issue from DWR. Stormwater detention, ponds, and even rain capture can implicate water rights \u2014 a frequently-missed site-civil constraint.' },
    damSafety: { agency: "CO Division of Water Resources \u2014 Dam Safety Branch / State Engineer", threshold: "Jurisdictional dams generally \u226510 ft in height AND >100 ac-ft storage (with hazard-class and size triggers); detention ponds above these thresholds require State Engineer review/approval." },
    summary: "Colorado runs its own EPA-delegated permit program (CDPS) through CDPHE: construction stormwater is the COR400000 Construction Stormwater General Permit (apply via CDPHE WQCD; SWMP on site; \u22651 acre). Colorado has NO state environmental review act and has not assumed \xA7404 (USACE handles wetlands). Two CO-specific things dominate site-civil work: (1) prior-appropriation WATER RIGHTS \u2014 administered by the Division of Water Resources/State Engineer and adjudicated in the Water Courts, which can constrain detention ponds and water capture; and (2) local grading/erosion permits (e.g. Denver GESC) that sit on top of the state stormwater permit. Air fugitive-dust permits (APCD) kick in above 25 acres or 6 months. Species = CPW + USFWS; dam safety = DWR State Engineer.",
    sources: ["https://cdphe.colorado.gov/cor400000-stormwater-discharge", "https://cdphe.colorado.gov/apens-and-air-permits", "https://dwr.colorado.gov/services/water-administration/water-rights", "https://cdphe.colorado.gov/water-quality-permits"]
  },
  CA: {
    stormwater: { program: "Construction Stormwater General Permit (CGP), Order WQ 2022-0057-DWQ", number: "CAS000002", agency: "State Water Resources Control Board (SWRCB) + 9 Regional Water Quality Control Boards", portal: "https://smarts.waterboards.ca.gov/", threshold: "\u22651 acre disturbed, OR any size if part of a larger common plan of development/sale. File Permit Registration Documents (NOI + SWPPP + risk assessment) through SMARTS; a QSD/QSP-prepared SWPPP is required. Risk Levels 1\u20133 drive monitoring intensity." },
    esc: { program: "Erosion & sediment control via the CGP SWPPP (BMPs by Risk Level); no separate standalone state E&SC permit", agency: "SWRCB / Regional Board + local MS4", note: "No standalone state E&SC permit \u2014 controls are in the CGP SWPPP, designed/overseen by a Qualified SWPPP Developer/Practitioner (QSD/QSP). Local grading ordinances (per the CA Building Code / local appendix J) add a separate grading permit with erosion control." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "SWRCB / Regional Water Quality Control Board", note: "Required for any activity needing a federal permit (e.g. \xA7404) that may discharge to waters of the U.S./state; issued by the relevant Regional Board." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Sacramento, San Francisco, Los Angeles districts) \u2014 \xA7404; SWRCB/Regional Boards \u2014 State Wetland Procedures", assumed: false, note: "California has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE. BUT California separately regulates discharges to ALL state waters (incl. many wetlands beyond federal WOTUS) under the State Wetland Definition & Procedures via Waste Discharge Requirements (WDRs) / \xA7401 from the Regional Boards. So a project can need a state WDR even where no federal \xA7404 applies." },
    review: { act: "California Environmental Quality Act (CEQA)", agency: "Lead agency (the public agency with principal approval authority \u2014 often the city/county)", trigger: "Any DISCRETIONARY project approval by a public agency. Lead agency must do an Initial Study \u2192 Categorical Exemption, Negative Declaration/MND, or full Environmental Impact Report (EIR). A major, time-consuming gate on most CA land development; ministerial permits are exempt." },
    air: { program: "Regional Air District permits + fugitive-dust rules (e.g. SCAQMD Rule 403, SJVAPCD Reg VIII, BAAQMD); CARB statewide", agency: "Local Air Quality Management/Pollution Control District (35 regional districts), CARB statewide", when: "Construction fugitive dust is governed by the local Air District dust rule (e.g. SCAQMD Rule 403 for sites in the South Coast Basin); larger sites/equipment and stationary sources need Air District permits. CEQA air-quality analysis often references District thresholds." },
    stateSpecific: [
      { name: "Coastal Development Permit (CDP)", agency: "California Coastal Commission (or a local govt with a certified Local Coastal Program)", portal: "https://www.coastal.ca.gov/cdp/", when: "Required for most development within the Coastal Zone (a strip along the entire CA coast). A major, distinctive CA requirement \u2014 separate from and on top of other entitlements." },
      { name: "Lake or Streambed Alteration Agreement (LSA / \xA71602)", agency: "CA Dept of Fish & Wildlife (CDFW)", portal: "https://wildlife.ca.gov/Conservation/LSA", when: "Required (Fish & Game Code \xA71602) before substantially diverting/obstructing the flow of, or altering the bed/bank/channel of, any river, stream, or lake \u2014 very commonly triggered by site-civil work near drainages." }
    ],
    species: { agency: "CA Dept of Fish & Wildlife (CDFW) under the CA Endangered Species Act (CESA); USFWS/NMFS for federal ESA", note: "CESA Incidental Take Permit (\xA72081) for state-listed species; runs in parallel with federal ESA. CDFW also administers the \xA71602 streambed agreement above." },
    waterRights: { agency: "SWRCB Division of Water Rights", note: "California uses a hybrid riparian + appropriative system. Surface-water appropriation rights are administered by the SWRCB Division of Water Rights; groundwater is increasingly managed locally under SGMA (Sustainable Groundwater Management Act) Groundwater Sustainability Agencies." },
    damSafety: { agency: "CA Dept of Water Resources \u2014 Division of Safety of Dams (DSOD)", threshold: "Jurisdictional dams generally \u226525 ft height & >15 ac-ft storage, OR \u22656 ft height & >50 ac-ft storage. DSOD approval required to construct/enlarge/repair a jurisdictional dam (can capture large detention basins)." },
    summary: "California is NOT EPA-delegated in the usual sense \u2014 the State & Regional Water Boards run the program under both the Clean Water Act and the state Porter-Cologne Act. Construction stormwater is the statewide Construction General Permit (Order 2022-0057-DWQ, CAS000002; file via SMARTS; QSD/QSP SWPPP; \u22651 acre). The defining CA gate is CEQA \u2014 almost any discretionary approval triggers environmental review (Initial Study \u2192 ND/MND/EIR), which can dominate the schedule. California regulates wetlands/state waters MORE broadly than the federal \xA7404 (State Wetland Procedures / WDRs via Regional Boards), so a state permit can be needed where no federal one is. Distinctive add-ons: Coastal Development Permit (Coastal Commission) in the Coastal Zone, and the CDFW \xA71602 Streambed Alteration Agreement near any drainage. Species = CDFW/CESA + USFWS; water rights = SWRCB Division of Water Rights (+ SGMA groundwater); dam safety = DSOD; air = local Air District dust rules (e.g. SCAQMD Rule 403).",
    sources: ["https://www.waterboards.ca.gov/water_issues/programs/stormwater/construction.html", "https://smarts.waterboards.ca.gov/", "https://opr.ca.gov/ceqa/", "https://wildlife.ca.gov/Conservation/LSA", "https://www.coastal.ca.gov/cdp/", "https://water.ca.gov/Programs/All-Programs/Division-of-Safety-of-Dams"]
  },
  NC: {
    stormwater: { program: "NPDES Construction Stormwater General Permit", number: "NCG010000", agency: "NC Dept of Environmental Quality (NCDEQ) \u2014 Division of Energy, Mineral & Land Resources (DEMLR)", portal: "https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/stormwater/stormwater-program", threshold: "\u22651 acre disturbed (or part of a common plan of that size) AND subject to the NC Sedimentation Pollution Control Act. Automatic coverage generally attaches once an E&SC plan is approved; an electronic NOI/Certificate of Coverage applies. SWPPP/E&SC controls required." },
    esc: { program: "Sedimentation Pollution Control Act of 1973 (SPCA) \u2014 STANDALONE state E&SC program", agency: "NCDEQ DEMLR Land Quality Section OR a delegated local erosion-control program", note: "DISTINCTIVE: NC has a standalone E&SC regime. Any land-disturbing activity over ONE acre requires an approved Erosion & Sedimentation Control Plan, submitted at least 30 DAYS before land disturbance begins. This is separate from \u2014 and precedes \u2014 the NCG010000 stormwater permit (the two are linked: SW coverage keys off the approved E&SC plan)." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification + state riparian buffer rules", agency: "NCDEQ Division of Water Resources (DWR)", note: "DWR issues \xA7401 certifications and administers state isolated-wetland and protected riparian-buffer rules (e.g. Neuse, Tar-Pamlico, Catawba, Jordan/Falls Lake buffers) that can independently restrict site work near streams." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Wilmington District)", assumed: false, note: "NC has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Wilmington District. NC DWR separately regulates isolated wetlands and riparian buffers under state rules, so a state authorization can be needed where no federal \xA7404 applies." },
    review: { act: "NC Environmental Policy Act (NCEPA / SEPA)", agency: "Lead state agency (NC DEQ / NC Clearinghouse)", trigger: "Applies mainly to projects involving STATE funds, STATE land, or a state action with potential significant environmental effect. Purely private land development with only local/ministerial approvals is generally NOT subject to NCEPA \u2014 verify per project." },
    air: { program: "NC Division of Air Quality (DAQ) permits; open-burning/fugitive-dust rules", agency: "NCDEQ Division of Air Quality (DAQ)", when: "Stationary sources with emissions need DAQ permits; routine construction dust is handled via E&SC/local rules, not a standalone state permit." },
    stateSpecific: [
      { name: "CAMA Major/Minor Development Permit (coastal counties)", agency: "NCDEQ Division of Coastal Management", portal: "https://www.deq.nc.gov/about/divisions/coastal-management", when: "Required for development in the 20 coastal counties / Areas of Environmental Concern under the Coastal Area Management Act (CAMA) \u2014 NC\u2019s coastal analog to a CDP." },
      { name: "Riparian buffer authorization", agency: "NCDEQ DWR", portal: "https://www.deq.nc.gov/about/divisions/water-resources", when: "Protected-buffer rules in Neuse, Tar-Pamlico, Catawba, Jordan & Falls Lake watersheds restrict/permit disturbance within 30\u201350 ft of streams \u2014 a common, frequently-missed NC site constraint." }
    ],
    species: { agency: "NC Wildlife Resources Commission + NC Natural Heritage Program (state); USFWS for federal ESA", note: "NHP database review for rare species/habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "NCDEQ DWR (regulated riparian; Capacity Use Areas)", note: "NC follows a regulated-riparian doctrine. Most withdrawals are by right with registration/reporting above thresholds; in designated Capacity Use Areas (e.g. Central Coastal Plain) withdrawal permits are required." },
    damSafety: { agency: "NCDEQ DEMLR \u2014 Dam Safety Program (Dam Safety Law of 1967)", threshold: "Jurisdictional when the dam is \u226515 ft in height AND impounds \u226510 ac-ft (dams under EITHER threshold, or costing <$5,000, are exempt). Captures larger detention/retention impoundments." },
    summary: "North Carolina runs its EPA-delegated NPDES program through NCDEQ DEMLR: construction stormwater is the NCG010000 general permit (\u22651 acre). The signature NC feature is a STANDALONE state E&SC program under the Sedimentation Pollution Control Act \u2014 any land disturbance over 1 acre needs an approved Erosion & Sedimentation Control Plan filed \u226530 days before work, and stormwater coverage keys off that approval. NC has not assumed \xA7404 (USACE Wilmington), but DWR\u2019s state isolated-wetland and protected riparian-buffer rules (Neuse/Tar-Pamlico/Catawba/Jordan/Falls) can restrict stream-adjacent work on their own. NCEPA applies mostly to state-funded/state-land projects, not typical private development. Coastal counties add a CAMA permit. Species = NCWRC/Natural Heritage + USFWS; water = DWR regulated-riparian/Capacity Use Areas; dam safety = DEMLR (\u226515 ft AND \u226510 ac-ft).",
    sources: ["https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/stormwater/stormwater-program", "https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/erosion-and-sediment-control", "https://www.deq.nc.gov/about/divisions/energy-mineral-and-land-resources/dam-safety-program-overview/program-law-rules", "https://www.ncleg.net/enactedlegislation/statutes/html/byarticle/chapter_113a/article_4.html"]
  },
  GA: {
    stormwater: { program: "NPDES Construction Stormwater General Permits (2023 reissuance, eff. Aug 2024\u2013Jul 2028)", number: "GAR100001 (stand-alone) / GAR100002 (infrastructure) / GAR100003 (common development)", agency: "Georgia Environmental Protection Division (EPD), Watershed Protection Branch", portal: "https://epd.georgia.gov/forms-permits/watershed-protection-branch-forms-permits/storm-water-forms/npdes-construction", threshold: "\u22651 acre disturbed (or part of a larger common plan). File a Notice of Intent (NOI) with EPD; pick the right permit \u2014 GAR100001 stand-alone, GAR100002 infrastructure (linear/utility), GAR100003 common development (subdivisions/multi-lot). An EPD-acceptable Erosion, Sedimentation & Pollution Control (ES&PC) Plan is required." },
    esc: { program: "Georgia Erosion & Sedimentation Act of 1975 \u2014 Land-Disturbing Activity (LDA) permit + GSWCC certification", agency: "Local Issuing Authority (most cities/counties) or EPD; standards set by the GA Soil & Water Conservation Commission (GSWCC)", note: 'DISTINCTIVE: GA requires GSWCC-CERTIFIED personnel \u2014 a "Level IA/IB" (general/design) or "Level II" (advanced design) certification (the "blue card") \u2014 for those who prepare plans and supervise on site. Land disturbance generally \u22651 acre needs an LDA permit. A 25-ft undisturbed vegetative buffer along State waters (50 ft along designated trout streams) is mandated and is a frequent enforcement point.' },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification + state buffer variances", agency: "Georgia EPD", note: "EPD issues \xA7401 certifications and buffer variances for encroachment into the 25/50-ft State-waters buffer." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Savannah District; Mobile District for far-west GA)", assumed: false, note: "Georgia has NOT assumed \xA7404 \u2014 wetland dredge/fill is federal Corps jurisdiction (Savannah District covers most of GA). EPD issues the companion \xA7401 certification." },
    review: { act: "Georgia Environmental Policy Act (GEPA)", agency: "Lead state agency / GA DNR", trigger: "Applies to actions of state agencies / projects using state funds or state-owned land with significant environmental effect. Purely private land development with only local approvals is generally NOT subject to GEPA \u2014 verify per project." },
    air: { program: "EPD Air Protection Branch permits; fugitive-dust / open-burning rules", agency: "Georgia EPD Air Protection Branch", when: "Stationary sources with emissions need Air Branch permits; routine construction dust is handled via the ES&PC plan / local rules." },
    stateSpecific: [
      { name: "25/50-ft State-waters stream buffer + buffer variance", agency: "Georgia EPD", portal: "https://epd.georgia.gov/watershed-protection-branch/erosion-and-sedimentation", when: "A 25-ft undisturbed natural buffer along all State waters (50 ft along trout streams), measured from the wrested vegetation line. Any encroachment requires an EPD buffer variance \u2014 one of the most commonly triggered GA site constraints." },
      { name: 'GSWCC plan-reviewer / personnel certification ("blue card")', agency: "GA Soil & Water Conservation Commission (GSWCC)", portal: "https://gaswcc.georgia.gov/", when: "Required certification level for whoever designs the ES&PC plan and for the on-site responsible person \u2014 a procedural prerequisite unique in its formality to Georgia." }
    ],
    species: { agency: "GA DNR Wildlife Resources Division / Nongame Conservation (state); USFWS for federal ESA", note: "GA DNR Natural Heritage / Nongame review for protected species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Georgia EPD (regulated riparian \u2014 Water Withdrawal Permits)", note: "Georgia is a regulated-riparian state. Surface-water or groundwater withdrawals above 100,000 gallons/day require an EPD withdrawal permit; smaller uses are by riparian right." },
    damSafety: { agency: "Georgia EPD Safe Dams Program (Safe Dams Act of 1978)", threshold: "A structure is a regulated dam if it is \u226525 ft in height OR impounds \u2265100 ac-ft at maximum storage. Category I = failure would probably cause loss of life (strict design/EAP requirements); Category II = meets size criteria but no probable loss of life. Large detention/retention basins can be captured." },
    summary: 'Georgia runs its EPA-delegated NPDES program through EPD: construction stormwater is one of three 2023 general permits \u2014 GAR100001 (stand-alone), GAR100002 (infrastructure), GAR100003 (common development) \u2014 all \u22651 acre, NOI to EPD with an ES&PC plan. Georgia\u2019s signature features are (1) the Erosion & Sedimentation Act with a 25-ft (50-ft trout) undisturbed State-waters buffer requiring an EPD variance to encroach, and (2) mandatory GSWCC personnel CERTIFICATION (the "blue card", Level IA/IB/II) for plan designers and field supervisors. GA has not assumed \xA7404 (USACE Savannah). GEPA applies only to state actions/funds, not typical private development. Species = GA DNR + USFWS; water = EPD withdrawal permits >100k gpd; dam safety = EPD Safe Dams (\u226525 ft OR \u2265100 ac-ft; Category I/II by hazard).',
    sources: ["https://epd.georgia.gov/forms-permits/watershed-protection-branch-forms-permits/storm-water-forms/npdes-construction", "https://epd.georgia.gov/watershed-protection-branch/erosion-and-sedimentation", "https://epd.georgia.gov/watershed-protection-branch/safe-dams-program", "https://gaswcc.georgia.gov/"]
  },
  AZ: {
    stormwater: { program: "AZPDES Construction General Permit (CGP), AZG2025-001 (current; succeeds AZG2020-001)", number: "AZG2025-001", agency: "Arizona Dept of Environmental Quality (ADEQ) \u2014 Water Quality Division", portal: "https://azdeq.gov/AZPDES/CGP", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac). Arizona runs its OWN delegated NPDES program (AZPDES). Submit the NOI and manage coverage through the myDEQ online portal; a SWPPP must be prepared and on site." },
    esc: { program: "Erosion & sediment control via the CGP SWPPP (no standalone state E&SC permit)", agency: "ADEQ + local grading/dust authorities", note: "No separate state E&SC permit \u2014 controls live in the CGP SWPPP. In practice the binding local requirements are a municipal/county GRADING permit and (in Maricopa/Pinal/Pima) a county DUST-control permit \u2014 see air." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "ADEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Arizona." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Los Angeles District)", assumed: false, note: 'Arizona has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Los Angeles District. IMPORTANT post-Sackett (2023): most Arizona washes are EPHEMERAL and many fell OUT of federal WOTUS jurisdiction, leaving a regulatory gap. Arizona has been studying a state "surface water protection" / WOTUS-gap program (e.g. ADEQ rulemaking discussions) \u2014 status is evolving; treat any state dredge/fill program as UNVERIFIED and confirm current ADEQ rules.' },
    review: null,
    // Arizona has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "County dust-control permits (PM-10) + ADEQ statewide air permits \u2014 DISTINCTIVE in AZ", agency: "Maricopa County Air Quality Dept (Rule 310), Pinal County AQCD, Pima County DEQ; ADEQ elsewhere", when: "In the Maricopa (Phoenix) PM-10 nonattainment area, Rule 310 requires a DUST-CONTROL PERMIT for earthmoving/land-disturbance \u22650.10 acre (4,356 sq ft) \u2014 including haul roads, staging and storage. A very low threshold and one of the most commonly triggered AZ construction requirements. Pinal/Pima have parallel rules; ADEQ covers the rest of the state." },
    stateSpecific: [
      { name: "Aquifer Protection Permit (APP)", agency: "ADEQ Water Quality Division", portal: "https://azdeq.gov/arizonas-aquifer-protection-permit-app-compliance-assistance", when: "Required for any facility that discharges a pollutant to groundwater \u2014 or to land/the vadose zone where it could reach an aquifer (e.g. some stormwater retention/recharge basins, ponds, dry wells, wastewater facilities). Valid for the life of the facility; a key AZ groundwater-protection gate." },
      { name: "Assured Water Supply (AWS) \u2014 100-year supply", agency: "Arizona Dept of Water Resources (ADWR)", portal: "https://www.azwater.gov/aaws/aaws-overview", when: "CRITICAL for AZ land development: within the 7 Active Management Areas (AMAs), a developer must demonstrate a 100-YEAR assured water supply (physically, legally, continuously available) BEFORE recording plats or selling parcels. Can block or reshape a subdivision; recent Phoenix-AMA groundwater modeling has tightened approvals." }
    ],
    species: { agency: "Arizona Game & Fish Dept (state); USFWS for federal ESA", note: "AZGFD environmental review / HabiMap for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Arizona Dept of Water Resources (ADWR)", note: "Hybrid system: SURFACE water is prior-appropriation (ADWR). GROUNDWATER is the dominant AZ issue \u2014 regulated under the 1980 Groundwater Code via 7 Active Management Areas (AMAs), where well permits, withdrawal limits, and the Assured Water Supply program apply. Outside AMAs, groundwater is largely by reasonable use." },
    damSafety: { agency: "ADWR Dam Safety Program", threshold: "Jurisdictional dams generally >25 ft in height OR storing >50 ac-ft (with downstream-hazard considerations); smaller stock/agricultural ponds are typically exempt. Large detention/recharge impoundments can be captured." },
    summary: "Arizona runs its own delegated NPDES program (AZPDES): construction stormwater is the CGP (AZG2025-001; NOI + SWPPP via the myDEQ portal; \u22651 acre). Arizona has NO state environmental review act. Two arid-state features dominate: (1) AIR/DUST \u2014 in the Maricopa (Phoenix) PM-10 nonattainment area a county dust-control permit (Rule 310) is required for disturbance as small as 0.10 acre, a very common trigger; and (2) WATER \u2014 the Aquifer Protection Permit (ADEQ) for anything discharging to groundwater, and the Assured Water Supply program (ADWR), which requires proof of a 100-year supply within AMAs BEFORE plats can be recorded \u2014 a potential dealbreaker for subdivisions. AZ has not assumed \xA7404 (USACE LA), and post-Sackett many ephemeral washes left federal jurisdiction (a possible state-program gap \u2014 unverified). Species = AZGFD + USFWS; dam safety = ADWR (>25 ft or >50 ac-ft).",
    sources: ["https://azdeq.gov/AZPDES/CGP", "https://azdeq.gov/arizonas-aquifer-protection-permit-app-compliance-assistance", "https://www.maricopa.gov/1913/Dust-Sources-Control-and-Training", "https://www.azwater.gov/aaws/aaws-overview"]
  },
  WA: {
    stormwater: { program: "Construction Stormwater General Permit (CSWGP)", number: "WAR (NPDES/state waters) \u2014 current permit eff. Jan 1, 2026 through Dec 31, 2030", agency: "WA State Dept of Ecology", portal: "https://ecology.wa.gov/regulations-permits/permits-certifications/stormwater-general-permits/construction-stormwater-permit", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac) that discharges stormwater to surface waters of the state. Apply for coverage via Ecology (eCoverage / SecureAccess Washington); a SWPPP with the required elements is mandatory. Note: Ecology coverage carries a public-notice period before coverage is granted." },
    esc: { program: "Erosion & sediment control via the CSWGP SWPPP (required SWPPP elements); no standalone state E&SC permit", agency: "Ecology + local government (clearing/grading permits)", note: "No separate state E&SC permit \u2014 controls live in the CSWGP SWPPP, which must address Ecology\u2019s required SWPPP elements. Local clearing & grading permits (often under the locally-adopted Stormwater Management Manual) are common and frequently the binding requirement." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "WA Dept of Ecology", note: "Required for activities needing a federal permit (e.g. \xA7404) that may discharge to waters of the state; Ecology can condition or deny." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Seattle District) \u2014 \xA7404; WA Dept of Ecology \u2014 state wetlands/water-quality", assumed: false, note: "Washington has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Seattle District. BUT Ecology administers STRONG state wetland protections (water-quality / \xA7401 + state Water Pollution Control Act) and wetlands are also regulated through local Critical Areas Ordinances under the Growth Management Act \u2014 so wetland impacts trigger multiple overlapping reviews." },
    review: { act: "State Environmental Policy Act (SEPA)", agency: "Lead agency (usually the city/county; sometimes Ecology or another state agency)", trigger: "Applies broadly to discretionary government actions \u2014 including most private development needing non-exempt permits. The lead agency reviews a SEPA Environmental Checklist and issues a Threshold Determination: DNS (nonsignificance), MDNS (mitigated), or DS \u2192 full EIS. A major, schedule-driving WA gate. (Growth Management Act + local Critical Areas Ordinances add parallel requirements.)" },
    air: { program: "Regional Clean Air Agency permits + fugitive-dust rules; Ecology elsewhere", agency: "Regional Clean Air Agencies (e.g. Puget Sound Clean Air Agency, Spokane, NW, etc.); Ecology Air Quality where no local agency", when: "Stationary sources / certain construction emissions need an air agency permit; construction dust is controlled under the local clean-air agency\u2019s rules. Asbestos/demolition notification (NESHAP) is also handled by the regional clean air agency." },
    stateSpecific: [
      { name: "Hydraulic Project Approval (HPA)", agency: "WA Dept of Fish & Wildlife (WDFW) \u2014 Ch. 77.55 RCW / Ch. 220-660 WAC", portal: "https://wdfw.wa.gov/licenses/environmental/hpa", when: "Required BEFORE any construction or work that USES, DIVERTS, OBSTRUCTS, or CHANGES the natural flow or bed of any state waters (fresh or salt) \u2014 culverts, outfalls, bank work, crossings, etc. A complete HPA application must include SEPA compliance. Very commonly triggered by site-civil work near water." },
      { name: "Shoreline Substantial Development Permit (SDP)", agency: "Local government under its Shoreline Master Program (Ecology oversight, Shoreline Management Act)", portal: "https://ecology.wa.gov/regulations-permits/permits-certifications/shoreline-permits-enforcement", when: 'Required for "substantial development" within shoreline jurisdiction (generally within 200 ft of marine waters, larger lakes, and many streams). The cost threshold for "substantial" was $8,504 (set July 2022, periodically adjusted). Shoreline Conditional Use / Variance permits also exist.' }
    ],
    species: { agency: "WDFW (state) + USFWS/NMFS (federal ESA \u2014 salmon & orca are major in WA)", note: "WDFW administers HPAs and Priority Habitats & Species review; federal ESA via USFWS/NMFS is especially significant in WA given listed salmonids \u2014 in-water timing windows and habitat protections frequently constrain schedules." },
    waterRights: { agency: "WA Dept of Ecology \u2014 Water Resources (prior appropriation)", note: "Prior-appropriation surface & groundwater rights administered by Ecology; new water-right permits are difficult to obtain in many basins due to senior rights, tribal rights, and adopted instream-flow rules. Even exempt wells can be constrained (post-Hirst / RCW 90.94 rules in some basins)." },
    damSafety: { agency: "WA Dept of Ecology \u2014 Dam Safety Office", threshold: "A dam-safety permit is required before constructing/modifying/repairing any dam or controlling works that can store \u226510 ac-ft of water (or liquid waste/mine tailings). This relatively LOW threshold can capture larger stormwater detention/retention ponds." },
    summary: "Washington\u2019s program is run by the Dept of Ecology: construction stormwater is the CSWGP (current permit eff. Jan 1, 2026\u2013Dec 31, 2030; \u22651 acre; SWPPP + Ecology coverage with a public-notice period). The dominant WA gate is SEPA \u2014 almost any discretionary, non-exempt permit triggers an Environmental Checklist and a Threshold Determination (DNS/MDNS/DS\u2192EIS), and the Growth Management Act + local Critical Areas Ordinances pile on. WA has not assumed \xA7404 (USACE Seattle) but Ecology\u2019s state wetland rules and the \xA7401 program add strong parallel protection. Two WA-signature permits: the WDFW Hydraulic Project Approval (HPA) for any work in/near state waters, and the Shoreline Substantial Development Permit under the Shoreline Management Act. ESA-listed salmon make WDFW/NMFS review and in-water work windows a real schedule driver. Water rights (Ecology, prior-appropriation) are hard to get in many basins; dam safety is triggered at just 10 ac-ft.",
    sources: ["https://ecology.wa.gov/regulations-permits/permits-certifications/stormwater-general-permits/construction-stormwater-permit", "https://ecology.wa.gov/regulations-permits/sepa/environmental-review", "https://wdfw.wa.gov/licenses/environmental/hpa", "https://ecology.wa.gov/regulations-permits/permits-certifications/shoreline-permits-enforcement", "https://ecology.wa.gov/regulations-permits/permits-certifications/dam-safety-permit"]
  },
  TN: {
    stormwater: { program: "NPDES Construction General Permit (TNCGP) for Stormwater Discharges from Construction Activities", number: "TNR100000", agency: "TN Dept of Environment & Conservation (TDEC) \u2014 Division of Water Resources", portal: "https://www.tn.gov/environment/permit-permits/water-permits1/npdes-permits1/npdes-stormwater-permitting-program/npdes-stormwater-construction-permit.html", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac). Submit a Notice of Intent (NOI) with a SWPPP before construction; TDEC issues a Notice of Coverage. Some municipalities run delegated local stormwater programs." },
    esc: { program: "Erosion Prevention & Sediment Control (EPSC) via the TNCGP SWPPP (no standalone state E&SC permit)", agency: "TDEC Division of Water Resources + delegated local MS4 programs", note: "No separate state E&SC permit \u2014 EPSC requirements live in the TNCGP SWPPP (TN\u2019s EPSC Handbook sets the standards). Larger municipalities (e.g. Nashville/Metro, Knoxville, Memphis, Chattanooga) administer their own local stormwater/EPSC programs." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification \u2014 issued jointly with the ARAP", agency: "TDEC Division of Water Resources", note: "In Tennessee the \xA7401 certification is handled through the ARAP process (below); the two are effectively combined for alterations to waters of the state." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Nashville & Memphis Districts) \u2014 \xA7404; TDEC \u2014 ARAP / state waters", assumed: false, note: "Tennessee has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (Nashville District for most of TN, Memphis District for the west). BUT via the ARAP, TDEC independently regulates alterations to ALL waters of the state \u2014 including streams and WETLANDS that may be isolated / outside federal WOTUS jurisdiction (important post-Sackett). So a state ARAP can be required where no federal \xA7404 applies." },
    review: null,
    // Tennessee has no broad state environmental review act for private development (limited state-agency policy only).
    air: { program: "TDEC Division of Air Pollution Control permits; fugitive-dust / open-burning rules; local programs in metros", agency: "TDEC Division of Air Pollution Control; local agencies in Davidson (Metro Nashville), Knox, Hamilton, Shelby counties", when: "Stationary sources with emissions need APC permits; construction dust is handled via EPSC/local rules. The four metro counties run their own local air programs." },
    stateSpecific: [
      { name: "Aquatic Resource Alteration Permit (ARAP)", agency: "TDEC Division of Water Resources", portal: "https://www.tn.gov/environment/permit-permits/water-permits1/aquatic-resource-alteration-permit--arap-.html", when: "Required before any physical ALTERATION to waters of the state \u2014 dredge/fill, stream channel modification, culverts/crossings, water withdrawals, wetland alteration or drainage. Issued as a general or individual ARAP; compensatory mitigation for stream/wetland impacts is commonly required. THE signature TN aquatic permit; frequently triggered by site-civil work near streams." }
    ],
    species: { agency: "TN Wildlife Resources Agency (TWRA) + TDEC Natural Heritage Program (state); USFWS for federal ESA", note: "TDEC Natural Heritage / TWRA review for state-listed species & rare habitat (TN has notable cave & aquatic species \u2014 bats, mussels); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "TDEC (regulated riparian; water-withdrawal registration)", note: "Tennessee follows a regulated-riparian doctrine \u2014 large water withdrawals must be registered/reported to TDEC above statutory thresholds; ARAP covers withdrawals that physically alter a watercourse." },
    damSafety: { agency: "TDEC Safe Dams Program (Safe Dams Act of 1973)", threshold: "A structure is a regulated dam if it is \u226520 ft in height OR can impound \u226530 ac-ft. New-dam construction requires a permit issued only after Safe Dams staff review plans sealed by a TN-licensed PE. Larger detention/retention impoundments can be captured." },
    summary: "Tennessee runs its EPA-delegated NPDES program through TDEC: construction stormwater is the TNCGP (Permit No. TNR100000; NOI + SWPPP; \u22651 acre; TDEC issues a Notice of Coverage). Tennessee has no broad state environmental review act for private development. The signature TN requirement is the Aquatic Resource Alteration Permit (ARAP) \u2014 TDEC\u2019s own permit for any physical alteration of waters of the state (streams, wetlands, withdrawals), which carries the \xA7401 certification and can apply to isolated/state-only waters beyond federal \xA7404 (important post-Sackett; USACE Nashville/Memphis handle federal \xA7404). Air = TDEC APC (local programs in the 4 metro counties); species = TWRA + TDEC Natural Heritage + USFWS; water = regulated riparian; dam safety = TDEC Safe Dams (\u226520 ft OR \u226530 ac-ft).",
    sources: ["https://www.tn.gov/environment/permit-permits/water-permits1/npdes-permits1/npdes-stormwater-permitting-program/npdes-stormwater-construction-permit.html", "https://www.tn.gov/environment/permit-permits/water-permits1/aquatic-resource-alteration-permit--arap-.html", "https://www.tn.gov/environment/program-areas/wr-water-resources/water-quality/safe-dams-program.html", "https://www.tn.gov/environment/program-areas/wr-water-resources/watershed-stewardship/wetlands/state-and-federal-wetland-regulations.html"]
  },
  NV: {
    stormwater: { program: "NPDES Construction Stormwater General Permit (CGP)", number: "NVR100000 (state construction general permit)", agency: "NV Division of Environmental Protection (NDEP) \u2014 Bureau of Water Pollution Control", portal: "https://ndep.nv.gov/water/water-pollution-control/permitting/stormwater-discharge-permits/construction-sites-greater-than-1-acre", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac). File a Notice of Intent (NOI) with NDEP\u2019s Bureau of Water Pollution Control (Carson City); a SWPPP is required. In MS4 areas (Las Vegas Valley, Reno/Sparks/Washoe) local permanent-BMP rules also apply." },
    esc: { program: "Erosion & sediment control via the CGP SWPPP (no standalone state E&SC permit)", agency: "NDEP + local grading/dust authorities (Clark County, Washoe County, municipalities)", note: "No separate state E&SC permit \u2014 controls live in the CGP SWPPP. In practice the binding local requirements are a municipal/county GRADING permit and (critically in Clark County) a DUST-control permit \u2014 see air." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NDEP Bureau of Water Quality Planning", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Nevada." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Sacramento District)", assumed: false, note: "Nevada has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Sacramento District. Most Nevada drainages are ephemeral/arid-region washes; post-Sackett many fall outside federal WOTUS \u2014 confirm jurisdiction case-by-case. Nevada has no broad standalone state wetlands program." },
    review: null,
    // Nevada has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "County dust-control permits + NDEP statewide air permits \u2014 DISTINCTIVE in NV", agency: "Clark County Dept of Environment & Sustainability, Division of Air Quality (Las Vegas); Washoe County AQMD (Reno/Sparks); NDEP Bureau of Air Pollution Control elsewhere", when: "In CLARK COUNTY (Las Vegas Valley PM-10 nonattainment), a Dust Control Operating Permit is required for soil-disturbing/construction activity \u22650.25 acre (also mechanized trenching \u2265100 ft, or demolition of a structure \u22651,000 sq ft) \u2014 a very low, commonly-triggered threshold. Washoe County has parallel rules; NDEP covers the rest of the state." },
    stateSpecific: [
      { name: "Water-rights proof / dedication for development", agency: "NV Division of Water Resources \u2014 Office of the State Engineer", portal: "https://water.nv.gov/", when: "CRITICAL in NV: many basins (notably the Las Vegas groundwater basin, over-appropriated for ~50 years; some basins appropriated >200% of perennial yield) are closed/restricted. Subdividing or developing typically requires proof of a permanent, dedicated water supply \u2014 a frequent gating constraint, especially outside municipal water service." },
      { name: "Clark County Dust Control Operating Permit", agency: "Clark County DES \u2014 Division of Air Quality", portal: "https://www.clarkcountynv.gov/government/departments/environment_and_sustainability/division_of_air_quality/permitting/applications_forms/dust-permitting-forms", when: "Required before earthmoving \u22650.25 acre in the Las Vegas Valley \u2014 see air. Listed separately because it is one of the single most commonly missed Las Vegas-area site permits." }
    ],
    species: { agency: "NV Dept of Wildlife (NDOW) + NV Natural Heritage Program (state); USFWS for federal ESA", note: "In southern Nevada the DESERT TORTOISE (federally threatened) is a major constraint \u2014 ESA \xA77/\xA710 consultation and the Clark County Multiple Species Habitat Conservation Plan (MSHCP) often govern desert land development. NDOW/Natural Heritage review for state species." },
    waterRights: { agency: "NV Division of Water Resources \u2014 Office of the State Engineer", note: 'Pure prior-appropriation ("first in time, first in right") for both surface water and groundwater. The State Engineer administers all water; most desert basins are fully or over-appropriated, so securing/dedicating water rights is often the hardest part of NV development.' },
    damSafety: { agency: "NV Division of Water Resources \u2014 Dam Safety (State Engineer, NRS/NAC Ch. 535)", threshold: "Jurisdictional dams are those \u226520 ft in height OR storing \u226520 ac-ft. Construction/alteration requires State Engineer approval of PE-sealed plans. Larger detention/retention basins can be captured." },
    summary: "Nevada runs its EPA-delegated NPDES program through NDEP: construction stormwater is the CGP (NOI to NDEP\u2019s Bureau of Water Pollution Control; SWPPP; \u22651 acre). Nevada has NO state environmental review act and has not assumed \xA7404 (USACE Sacramento; most NV washes are arid/ephemeral, so confirm federal jurisdiction post-Sackett). Two arid-West features dominate: (1) AIR/DUST \u2014 in Clark County (Las Vegas) a Dust Control Operating Permit is required for disturbance as small as 0.25 acre, one of the most commonly missed local permits; and (2) WATER \u2014 pure prior-appropriation administered by the State Engineer, with most basins (esp. Las Vegas) over-appropriated, so proof/dedication of a permanent water supply is often the binding development constraint. Species: the desert tortoise (ESA + Clark County MSHCP) governs much of southern NV. Dam safety = State Engineer (\u226520 ft OR \u226520 ac-ft).",
    sources: ["https://ndep.nv.gov/water/water-pollution-control/permitting/stormwater-discharge-permits/construction-sites-greater-than-1-acre", "https://www.clarkcountynv.gov/government/departments/environment_and_sustainability/division_of_air_quality/permitting/applications_forms/dust-permitting-forms", "https://water.nv.gov/", "https://water.nv.gov/index.php/programs/dams-and-dam-safety"]
  },
  UT: {
    stormwater: { program: "UPDES Construction Stormwater General Permit (CGP)", number: "UTRC00000 (state UPDES construction general permit)", agency: "Utah Dept of Environmental Quality (DEQ) \u2014 Division of Water Quality (DWQ)", portal: "https://deq.utah.gov/water-quality/general-construction-storm-water-updes-permits", threshold: '\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac). Prepare a SWPPP, then submit an NOI for coverage with Utah DEQ DWQ. ("UPDES" = Utah Pollutant Discharge Elimination System \u2014 Utah\u2019s delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the CGP SWPPP (no standalone state E&SC permit)", agency: "Utah DEQ DWQ + local grading authorities", note: "No separate state E&SC permit \u2014 controls live in the CGP SWPPP. Local grading/excavation permits are common, and in the Wasatch Front a fugitive-dust control plan is a parallel requirement (see air)." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Utah DEQ Division of Water Quality", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Utah (including Great Salt Lake wetlands)." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Sacramento District)", assumed: false, note: "Utah has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Sacramento District. The Great Salt Lake and its shoreline wetlands are significant aquatic resources; impacts there draw heightened Corps/USFWS attention. No broad standalone state wetlands permit." },
    review: null,
    // Utah has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "Fugitive Dust Control Plan (FDCP) under Utah Admin Code R307-309 + UDAQ permits \u2014 DISTINCTIVE in UT", agency: "Utah DEQ Division of Air Quality (UDAQ)", when: "In the Wasatch Front PM10/PM2.5 NONATTAINMENT areas, any source \u22651/4 acre must submit a Fugitive Dust Control Plan (FDCP) to UDAQ (Rule R307-309), keeping opacity \u226420% on-site and \u226410% at the property boundary. Utah\u2019s winter inversions make dust/PM a high-scrutiny issue. A low, commonly-triggered threshold for Wasatch Front earthmoving." },
    stateSpecific: [
      { name: "Fugitive Dust Control Plan (FDCP), R307-309", agency: "Utah DEQ Division of Air Quality (UDAQ)", portal: "https://deq.utah.gov/air-quality/fugitive-dust-control-requirements-for-non-attainment-areas-stationary-source-compliance", when: "Required for disturbance \u22650.25 acre in PM nonattainment areas (Wasatch Front: Salt Lake, Davis, Weber, Utah, and parts of other counties). One of the most commonly triggered Wasatch Front site requirements." },
      { name: "Water-right proof / change application", agency: "Utah Division of Water Rights \u2014 Office of the State Engineer", portal: "https://waterrights.utah.gov/", when: "Securing or changing a water right (or proving will-serve from a municipal supplier) is a frequent gating step for Utah development, given arid prior-appropriation and Great Salt Lake-driven scrutiny on depletions." }
    ],
    species: { agency: "Utah Division of Wildlife Resources (UDWR) + Utah Natural Heritage Program (state); USFWS for federal ESA", note: "UDWR / Natural Heritage review for state species & sensitive habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (e.g. June sucker, Utah prairie dog)." },
    waterRights: { agency: "Utah Division of Water Rights \u2014 Office of the State Engineer", note: "Prior-appropriation for surface and groundwater, administered by the State Engineer. Arid basins and Great Salt Lake depletion concerns make new appropriations and change applications difficult; developers usually rely on dedicating existing rights or a municipal will-serve." },
    damSafety: { agency: "Utah Division of Water Rights \u2014 Dam Safety Section", threshold: "Jurisdictional dams are classified by DOWNSTREAM HAZARD (High / Moderate / Low); high-hazard dams are inspected annually, moderate every 2 years, low every 5 years. State approval (PE-designed plans) is required to construct/enlarge a jurisdictional dam; high-hazard structures are regulated regardless of small size. (Confirm the exact height/storage cutoff with the Dam Safety Section for a given project \u2014 treat numeric thresholds as unverified.)" },
    summary: "Utah runs its delegated NPDES program (UPDES) through DEQ\u2019s Division of Water Quality: construction stormwater is the CGP (SWPPP + NOI; \u22651 acre). Utah has NO state environmental review act and has not assumed \xA7404 (USACE Sacramento; Great Salt Lake wetlands draw extra Corps/USFWS attention). The distinctive Utah feature is AIR: in the Wasatch Front PM10/PM2.5 nonattainment areas a Fugitive Dust Control Plan (R307-309) is required for disturbance as small as 0.25 acre, with strict opacity limits \u2014 winter inversions keep this front-and-center. Water rights (Utah Division of Water Rights / State Engineer, prior-appropriation) are hard to obtain amid Great Salt Lake depletion concerns, so proving/dedicating water is a common gate. Species = UDWR + USFWS; dam safety = Division of Water Rights, hazard-classification based (high-hazard inspected annually).",
    sources: ["https://deq.utah.gov/water-quality/general-construction-storm-water-updes-permits", "https://deq.utah.gov/air-quality/fugitive-dust-control-requirements-for-non-attainment-areas-stationary-source-compliance", "https://waterrights.utah.gov/", "https://waterrights.utah.gov/daminfo/"]
  },
  SC: {
    stormwater: { program: "NPDES Construction General Permit for Stormwater Discharges from Construction Activities", number: "SCR100000", agency: "SC Dept of Environmental Services (SCDES) \u2014 Bureau of Water (formerly SCDHEC; environmental programs moved to SCDES July 2024)", portal: "https://des.sc.gov/programs/bureau-water/stormwater/stormwater-construction-activities", threshold: '\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac). A SWPPP is required, and SC integrates the stormwater permit with the land-disturbance/sediment review under the Stormwater Management & Sediment Reduction Act \u2014 typically a single combined "Stormwater Management & Sediment Control Plan" submittal. Coverage often runs through local government review then SCDES (\u22488 days non-coastal / \u224877 days coastal after local approval).' },
    esc: { program: "Stormwater Management & Sediment Reduction Act \u2014 combined Stormwater Management & Sediment Control plan", agency: "SCDES Bureau of Water + delegated local stormwater programs", note: "SC does NOT separate E&SC from stormwater \u2014 the Stormwater Management & Sediment Reduction Act requires an approved combined Stormwater Management & Sediment Control plan for land-disturbing activity (generally \u22651 acre; smaller in some local programs), reviewed together with NPDES coverage. Many counties/municipalities are delegated MS4/local implementing agencies." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "SCDES Bureau of Water", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in South Carolina." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Charleston District) \u2014 \xA7404; SCDES-OCRM in the coastal zone", assumed: false, note: 'SC has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Charleston District. In the 8 coastal counties, SCDES Office of Ocean & Coastal Resource Management (OCRM) ALSO regulates "critical areas" (tidelands, marshes, beaches) under SC Reg 30-1/30-10 \u2014 a separate state permit layered on top of \xA7404.' },
    review: null,
    // South Carolina has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "SCDES Bureau of Air Quality permits; fugitive-dust / open-burning rules", agency: "SCDES Bureau of Air Quality", when: "Stationary sources with emissions need air permits; routine construction dust is handled via the SWPPP/local rules." },
    stateSpecific: [
      { name: "Coastal Zone Consistency Certification + Critical Area Permit (OCRM)", agency: "SCDES Office of Ocean & Coastal Resource Management (OCRM)", portal: "https://des.sc.gov/programs/bureau-water/stormwater/stormwater-construction-activities", when: 'In the 8 COASTAL COUNTIES (Beaufort, Berkeley, Charleston, Colleton, Dorchester, Georgetown, Horry, Jasper) a Coastal Zone Consistency Certification is required; work in the "critical area" (tidelands, marshes, beaches, primary dunes) needs an OCRM Critical Area permit under SC Reg 30-10. Coastal review materially lengthens the timeline (\u224877 days vs \u22488).' }
    ],
    species: { agency: "SC Dept of Natural Resources (SCDNR) + SC Heritage Trust (state); USFWS for federal ESA", note: "SCDNR / Heritage Trust review for state species & sensitive habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (e.g. red-cockaded woodpecker, sea turtles on the coast)." },
    waterRights: { agency: "SCDES Bureau of Water (regulated riparian)", note: "SC follows a regulated-riparian doctrine: surface-water withdrawals above statutory thresholds require a Surface Water Withdrawal permit/registration; groundwater withdrawals are permitted within designated Capacity Use Areas (e.g. Lowcountry, Pee Dee)." },
    damSafety: { agency: "SCDES Bureau of Water \u2014 Dams & Reservoirs Safety Program (Dams & Reservoirs Safety Act, Reg 72-1\u201372-9)", threshold: "A dam is regulated if it is \u226525 ft in height OR impounds \u226550 ac-ft \u2014 AND, regardless of size, any HIGH-HAZARD dam (failure could cause loss of life) is regulated. State permit/PE-sealed plans required to construct/alter; program strengthened after the 2015 SC floods." },
    summary: "South Carolina\u2019s environmental programs moved from DHEC to the new SC Dept of Environmental Services (SCDES) in July 2024. Construction stormwater is the NPDES CGP SCR100000 (\u22651 acre, SWPPP), and SC uniquely COMBINES it with the land-disturbance/sediment review under the Stormwater Management & Sediment Reduction Act \u2014 usually one Stormwater Management & Sediment Control plan, frequently routed through a delegated local program. SC has NO state environmental review act and has not assumed \xA7404 (USACE Charleston). The signature SC layer is COASTAL: in the 8 coastal counties, SCDES-OCRM requires a Coastal Zone Consistency Certification and a Critical Area permit (Reg 30-10) for tidelands/marshes/beaches \u2014 and coastal review is much slower (~77 vs ~8 days). Species = SCDNR + USFWS; water = regulated riparian (surface-water withdrawal permits, groundwater Capacity Use Areas); dam safety = SCDES (\u226525 ft OR \u226550 ac-ft, or any high-hazard dam; tightened post-2015 floods).",
    sources: ["https://des.sc.gov/programs/bureau-water/stormwater/stormwater-construction-activities", "https://des.sc.gov/programs/bureau-water/national-pollutant-discharge-elimination-system-npdes/npdes-permit-stormwater", "https://des.sc.gov/programs/bureau-water/dams-reservoirs/dams-and-reservoirs-safety-program-overview"]
  },
  OR: {
    stormwater: { program: "NPDES 1200-C Construction Stormwater General Permit (current permit eff. Dec 15, 2025 \u2013 Dec 14, 2030)", number: "1200-C (also 1200-CN for projects with NEC review)", agency: 'Oregon Dept of Environmental Quality (DEQ) \u2014 many jurisdictions administered by DEQ "agents" (e.g. local governments, Clean Water Services in Washington County)', portal: "https://www.oregon.gov/deq/wq/wqpermits/pages/stormwater-construction.aspx", threshold: "\u22651 acre disturbed (or <1 ac if part of a larger common plan \u22651 ac) that may discharge to surface waters. An Erosion & Sediment Control Plan (ESCP) is required. Apply to DEQ or the local DEQ agent; coverage may be a 1200-C or, where eligible, a 1200-CN." },
    esc: { program: "Erosion & sediment control via the 1200-C ESCP; major metros run their own local erosion programs", agency: "Oregon DEQ / DEQ agents; local programs (e.g. City of Portland, Clean Water Services)", note: "No standalone statewide E&SC permit separate from the 1200-C \u2014 controls live in the required ESCP. In the Portland metro, the City of Portland and Clean Water Services administer their own erosion-control permits/standards." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Oregon DEQ", note: "Issued in connection with a USACE \xA7404 authorization (and frequently coordinated with the DSL removal-fill permit) affecting waters in Oregon." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Portland District) \u2014 \xA7404; Oregon Dept of State Lands (DSL) \u2014 state Removal-Fill", assumed: false, note: "Oregon has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Portland District. BUT Oregon\u2019s state REMOVAL-FILL LAW (DSL) is independent and often broader: a state permit is required to remove/fill more than 50 cubic yards of material in waters of the state (including wetlands), and ANY amount in Essential Salmonid Habitat, State Scenic Waterways, or designated mitigation sites. Most in-water/wetland work needs BOTH a DSL removal-fill permit and a Corps \xA7404 \u2014 commonly processed via a Joint Permit Application." },
    review: { act: "Statewide Land Use Planning Program (19 Statewide Planning Goals; ORS Ch. 197) \u2014 Oregon\u2019s distinctive land-use system (not a classic EIS act)", agency: "Land Conservation & Development Commission (LCDC) / Dept of Land Conservation & Development (DLCD); implemented through local comprehensive plans", trigger: "Oregon has no CEQA/SEPA-style EIS for private development, but ALL land use must conform to the statewide goals via local comprehensive plans and zoning. Urban Growth Boundaries (Goal 14) strictly separate urban from rural/resource land \u2014 developing outside a UGB (on farm/forest land) is very constrained. This system, not an EIS, is the dominant OR development gate." },
    air: { program: "Oregon DEQ air permits; fugitive-dust/open-burning rules; Lane Regional Air Protection Agency (LRAPA) in the Eugene area", agency: "Oregon DEQ; LRAPA in Lane County", when: "Stationary sources with emissions need DEQ (or LRAPA) permits; routine construction dust is handled via the ESCP/local rules." },
    stateSpecific: [
      { name: "DSL Removal-Fill Permit", agency: "Oregon Dept of State Lands (DSL)", portal: "https://www.oregon.gov/dsl/wetlands-waters/pages/removal-fill.aspx", when: "Required to remove/fill >50 cubic yards of material in waters of the state incl. wetlands \u2014 and ANY amount in Essential Salmonid Habitat, State Scenic Waterways, or mitigation sites. Usually filed jointly with the USACE \xA7404 (Joint Permit Application). A signature, frequently-triggered OR aquatic permit." },
      { name: "Urban Growth Boundary / Statewide Planning Goals conformance", agency: "LCDC / DLCD + local government", portal: "https://www.oregon.gov/lcd/UP/Pages/Urban-Planning.aspx", when: "Whether a site is inside a UGB largely determines what can be built; development on rural resource (farm/forest) land is tightly limited. The defining OR land-use constraint." }
    ],
    species: { agency: "Oregon Dept of Fish & Wildlife (ODFW) + Oregon Biodiversity Information Center (state); USFWS/NMFS for federal ESA", note: "ODFW review (incl. fish passage requirements for in-water structures) and the state Sensitive Species list; federal ESA via USFWS/NMFS, with listed SALMONIDS a major driver \u2014 in-water work timing windows and fish-passage rules frequently constrain schedules." },
    waterRights: { agency: "Oregon Water Resources Department (OWRD)", note: "All water is publicly owned; prior-appropriation. A water-right permit from OWRD is generally required to use surface or ground water (limited exempt groundwater uses). Securing water can gate development in over-appropriated/closed basins." },
    damSafety: { agency: "Oregon Water Resources Department (OWRD) \u2014 Dam Safety Program", threshold: "State-regulated dams are those \u226510 ft in height AND impounding \u22659.2 ac-ft (\u22483 million gallons); construction requires OWRD-approved, PE-designed plans. Dams under either threshold are exempt from certain requirements. Larger detention/retention impoundments can be captured." },
    summary: 'Oregon\u2019s program runs through DEQ: construction stormwater is the NPDES 1200-C (ESCP required; \u22651 acre; current permit eff. Dec 15, 2025), often administered by local DEQ "agents" (e.g. Clean Water Services). Oregon has no classic state EIS act, but its STATEWIDE LAND USE PLANNING system \u2014 19 Statewide Planning Goals administered by LCDC/DLCD through local comprehensive plans and Urban Growth Boundaries \u2014 is the dominant development gate, sharply limiting building on rural resource land outside a UGB. The signature aquatic permit is the DSL Removal-Fill (state law): >50 cu yd in waters/wetlands, or ANY amount in Essential Salmonid Habitat / State Scenic Waterways, usually filed jointly with USACE \xA7404 (Portland District; OR has not assumed \xA7404). Listed salmon drive ODFW/NMFS fish-passage and in-water work windows. Water = OWRD (all water public, permits required); dam safety = OWRD (\u226510 ft AND \u22659.2 ac-ft).',
    sources: ["https://www.oregon.gov/deq/wq/wqpermits/pages/stormwater-construction.aspx", "https://www.oregon.gov/dsl/wetlands-waters/pages/removal-fill.aspx", "https://www.oregon.gov/lcd/UP/Pages/Urban-Planning.aspx", "https://www.oregon.gov/OWRD/programs/streamslakessanddams/dams/DSProgram/Pages/default.aspx"]
  },
  NY: {
    stormwater: { program: "SPDES General Permit for Stormwater Discharges from Construction Activity", number: "GP-0-25-001 (current; effective Jan 29, 2025 \u2014 succeeds GP-0-20-001; new NOI required, coverage did NOT auto-carry over)", agency: "NY State Dept of Environmental Conservation (NYSDEC)", portal: "https://dec.ny.gov/environmental-protection/water/water-quality/stormwater/construction-activity-permit", threshold: '\u22651 acre of soil disturbance (or <1 ac if part of a larger common plan \u22651 ac). File an NOI with NYSDEC; a SWPPP prepared per the NY Standards & Specifications is required, and sites typically need a qualified inspector. ("SPDES" = State Pollutant Discharge Elimination System \u2014 NY\u2019s delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the SPDES SWPPP + NY Standards & Specifications for Erosion & Sediment Control (no standalone state E&SC permit)", agency: "NYSDEC + local MS4s", note: 'No separate state E&SC permit \u2014 controls live in the SWPPP, which must follow the NY State Standards & Specifications for Erosion & Sediment Control (the "Blue Book"). Regulated MS4 communities add local stormwater/erosion review.' },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NYSDEC", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S.; often bundled with NYSDEC Article 15/Article 24 permits." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New York & Buffalo Districts) \u2014 \xA7404; NYSDEC \u2014 Article 24 Freshwater & Tidal Wetlands + Article 15 Protection of Waters", assumed: false, note: 'NY has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (NY District downstate, Buffalo District upstate). NY independently regulates wetlands/streams: Article 24 Freshwater Wetlands and Article 15 Protection of Waters (stream-disturbance permits). IMPORTANT \u2014 the 2022 Freshwater Wetlands Act amendments took effect Jan 1, 2025: DEC jurisdiction now extends BEYOND the old wetland maps and to wetlands of "Unusual Importance" of ANY size; the general regulated-size threshold drops from 12.4 acres to 7.4 acres on Jan 1, 2028. (Part 664/673 rulemaking has seen litigation \u2014 verify current rule status.)' },
    review: { act: "State Environmental Quality Review Act (SEQRA / SEQR)", agency: "Lead agency (the involved agency with primary approval authority \u2014 often the local planning/zoning board)", trigger: "Applies to discretionary approvals by state/local agencies, including most private development needing non-exempt permits. The lead agency reviews an Environmental Assessment Form (EAF) and issues a Negative Declaration or a Positive Declaration \u2192 Environmental Impact Statement (EIS). A major, schedule-driving NY gate. (In New York City the analog is CEQR \u2014 City Environmental Quality Review.)" },
    air: { program: "NYSDEC Division of Air Resources permits; fugitive-dust / open-burning rules", agency: "NYSDEC Division of Air Resources", when: "Stationary sources with emissions need DEC air permits; routine construction dust is handled via the SWPPP/local rules." },
    stateSpecific: [
      { name: "Article 24 Freshwater Wetlands + Article 15 Protection of Waters permits", agency: "NYSDEC", portal: "https://dec.ny.gov/regulatory/permits-licenses/waterways-coastlines-wetlands/freshwater-wetlands", when: "Article 24 covers disturbance of regulated freshwater wetlands (and their adjacent area, typically 100 ft); Article 15 covers disturbance of the bed/banks of protected streams and construction of/across them. Expanded post-2025 wetlands jurisdiction makes early delineation important." },
      { name: "Adirondack Park Agency (APA) jurisdiction", agency: "Adirondack Park Agency", portal: "https://apa.ny.gov/", when: "Development inside the 6-million-acre Adirondack Park is subject to APA land-use classifications and permits \u2014 a distinct, powerful overlay separate from DEC for projects in the Park (and the Catskill Park has its own constraints)." }
    ],
    species: { agency: "NYSDEC Natural Heritage Program (state-listed); USFWS for federal ESA", note: "NY Natural Heritage / DEC review for state threatened-endangered species & significant habitats; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "NYSDEC (regulated riparian; Water Withdrawal permits)", note: "NY follows a regulated-riparian doctrine: water withdrawals of 100,000 gallons/day or more (averaged over 30 days) require a NYSDEC Water Withdrawal permit; smaller uses are by riparian right." },
    damSafety: { agency: "NYSDEC Dam Safety Program (6 NYCRR Part 673)", threshold: "Dams are regulated by HAZARD CLASS \u2014 Class A (low), Class B (intermediate), Class C (high), plus Class D. Class B and Class C owners must file an annual certification (by Jan 31). Construction/reconstruction of a regulated dam requires a DEC permit and PE-designed plans; high-hazard structures face the strictest requirements regardless of small size." },
    summary: 'New York runs its delegated NPDES program (SPDES) through NYSDEC: construction stormwater is now GP-0-25-001 (effective Jan 29, 2025; \u22651 acre; SWPPP per the NY "Blue Book" + qualified inspector; a NEW NOI was required \u2014 coverage did not auto-carry from GP-0-20-001). The dominant NY gate is SEQRA \u2014 most discretionary, non-exempt approvals trigger an EAF and a Neg/Pos Declaration \u2192 EIS (NYC uses CEQR). NY has not assumed \xA7404 (USACE NY/Buffalo) but independently regulates Article 24 freshwater/tidal wetlands and Article 15 protected streams \u2014 and the 2022 Wetlands Act amendments (effective Jan 1, 2025) expanded DEC jurisdiction beyond the old maps and to "unusual importance" wetlands of any size, with the size threshold dropping 12.4\u21927.4 acres in 2028. Watch the Adirondack Park Agency overlay inside the Park. Species = DEC Natural Heritage + USFWS; water = regulated riparian (withdrawal permits \u2265100k gpd); dam safety = DEC, hazard-class based (Part 673).',
    sources: ["https://dec.ny.gov/environmental-protection/water/water-quality/stormwater/construction-activity-permit", "https://dec.ny.gov/regulatory/permits-licenses/seqr", "https://dec.ny.gov/regulatory/permits-licenses/waterways-coastlines-wetlands/freshwater-wetlands", "https://dec.ny.gov/environmental-protection/water/dam-safety-coastal-flood-protection/dam-safety"]
  },
  VA: {
    stormwater: { program: "General VPDES Permit for Discharges of Stormwater from Construction Activities (9VAC25-880), under the Virginia Erosion & Stormwater Management Program (VESMP)", number: "9VAC25-880 Construction GP (current cycle July 1, 2024 \u2013 June 30, 2029)", agency: "Virginia DEQ \u2014 but most localities administer their own VESMP as the day-to-day authority", portal: "https://www.deq.virginia.gov/permits/water/stormwater-construction", threshold: "\u22651 acre of land disturbance (or part of a common plan \u22651 ac). Register for coverage; a Stormwater Management Plan + SWPPP are required. In CHESAPEAKE BAY PRESERVATION AREAS the local land-disturbance threshold drops to \u22652,500 sq ft. Coverage/plan review is usually handled by the local VESMP authority (county/city), not DEQ directly." },
    esc: { program: "Virginia Erosion & Stormwater Management Act (VESMA) \u2014 consolidated E&SC + stormwater (effective July 1, 2024); 9VAC25-875", agency: "Local VESMP authority (most localities) with Virginia DEQ oversight", note: 'DISTINCTIVE: Virginia merged its Erosion & Sediment Control and Stormwater Management programs into VESMA (9VAC25-875) effective July 1, 2024. Land-disturbing activity \u226510,000 sq ft (\u22652,500 sq ft in a Chesapeake Bay Preservation Area) needs an approved Erosion & Sediment Control plan. A certified "Responsible Land Disturber" (RLD) must be identified for the project, and plan preparers/inspectors hold DEQ certifications.' },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification \u2014 issued via the VWP permit", agency: "Virginia DEQ", note: "In Virginia the \xA7401 certification is delivered through the Virginia Water Protection (VWP) permit (below)." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Norfolk District) \u2014 \xA7404; Virginia DEQ \u2014 Virginia Water Protection (VWP) permit", assumed: false, note: "Virginia has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Norfolk District. BUT the Virginia Water Protection (VWP) permit (state) is required BEFORE disturbing a wetland or stream by clearing/filling/excavating/draining/ditching \u2014 and it reaches state waters including some isolated wetlands beyond federal jurisdiction. VWP general permits cover <1/2 acre nontidal wetlands/open water and up to 300 linear ft of nontidal streambed; larger impacts need an individual VWP. So most aquatic work needs BOTH a VWP and a Corps \xA7404." },
    review: { act: "Limited \u2014 Virginia Environmental Impact Report (EIR) for STATE projects only (\xA7 10.1-1188 et seq.)", agency: "Virginia DEQ Office of Environmental Impact Review", trigger: "Applies to major STATE-agency / state-funded projects (and certain state facilities) \u2014 NOT to ordinary private development, which is governed by local zoning + VESMA + CBPA instead. So for private land dev, treat as N/A." },
    air: { program: "Virginia DEQ Air Division permits; fugitive-dust / open-burning rules", agency: "Virginia DEQ", when: "Stationary sources with emissions need DEQ air permits; routine construction dust is handled via the E&SC plan / local rules." },
    stateSpecific: [
      { name: "Chesapeake Bay Preservation Act (CBPA) \u2014 Resource Protection Area (RPA) 100-ft buffer", agency: "Tidewater localities (under state criteria, DEQ oversight)", portal: "https://www.deq.virginia.gov/our-programs/water/chesapeake-bay/chesapeake-bay-preservation-act", when: "In the 84 Tidewater localities (eastern/coastal VA), the CBPA establishes Resource Protection Areas \u2014 a 100-FOOT vegetated buffer along tidal waters, perennial streams, and connected wetlands where development is largely prohibited/strictly limited, plus Resource Management Areas. A major, frequently-controlling VA-specific site constraint. Land-disturbance threshold there is just 2,500 sq ft." },
      { name: "Virginia Water Protection (VWP) Permit", agency: "Virginia DEQ", portal: "https://www.deq.virginia.gov/permits/water/wetlands-streams-vwp", when: "Required to impact state waters/wetlands/streams; VWP general permit for <1/2 ac nontidal wetlands & \u2264300 lf stream, individual VWP for larger. Usually coordinated with the USACE \xA7404." }
    ],
    species: { agency: "Virginia Dept of Wildlife Resources (DWR) + Dept of Conservation & Recreation (DCR) Natural Heritage; USFWS for federal ESA", note: 'DWR/DCR Natural Heritage review (often via the VA "Fish & Wildlife Information Service" / DEQ coordination) for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present.' },
    waterRights: { agency: "Virginia DEQ (regulated riparian)", note: "Virginia is regulated-riparian: surface-water withdrawals above thresholds need a Virginia Water Protection withdrawal permit; groundwater withdrawals require a permit within designated Ground Water Management Areas (Eastern Virginia & Eastern Shore GWMAs)." },
    damSafety: { agency: "Virginia Dept of Conservation & Recreation (DCR) \u2014 Dam Safety & Floodplain Management (Dam Safety Act, 4VAC50-20)", threshold: "Impounding structures are regulated by hazard class. Generally exempt: agricultural dams <100 ac-ft maximum capacity OR <25 ft in height (and other small-structure exclusions). Construction/alteration of a regulated dam needs a DCR permit and PE-designed plans. (Exact height/storage sub-thresholds vary by hazard class \u2014 verify with DCR for a given project.)" },
    summary: "Virginia consolidated its erosion-control and stormwater programs into the Virginia Erosion & Stormwater Management Act (VESMA, 9VAC25-875) effective July 1, 2024; construction stormwater is the 9VAC25-880 VPDES Construction General Permit (\u22651 acre; SWPPP + SWM plan), and most localities run their own VESMP as the front-line authority. A certified Responsible Land Disturber is required, and the E&SC threshold is 10,000 sq ft \u2014 dropping to just 2,500 sq ft inside a Chesapeake Bay Preservation Area. The two signature VA constraints are (1) the CHESAPEAKE BAY PRESERVATION ACT \u2014 100-ft Resource Protection Area buffers along tidal waters/perennial streams in the 84 Tidewater localities, often controlling site layout; and (2) the Virginia Water Protection (VWP) permit, the state vehicle (with the \xA7401 cert) for wetland/stream impacts, required alongside the USACE \xA7404 (Norfolk District; VA has not assumed \xA7404). State environmental review (EIR) applies only to state projects, not private development. Species = DWR + DCR Natural Heritage + USFWS; water = regulated riparian + Ground Water Management Areas; dam safety = DCR (hazard-class based).",
    sources: ["https://www.deq.virginia.gov/permits/water/stormwater-construction", "https://www.deq.virginia.gov/permits/water/wetlands-streams-vwp", "https://law.lis.virginia.gov/vacodefull/title62.1/chapter3.1/article2.3/", "https://www.dcr.virginia.gov/dam-safety-and-floodplains/dam-safety-index"]
  },
  OH: {
    stormwater: { program: "NPDES Construction Stormwater General Permit", number: "OHC000006 (current; succeeds OHC000005)", agency: "Ohio EPA \u2014 Division of Surface Water", portal: "https://epa.ohio.gov/divisions-and-offices/surface-water/permitting/storm-water-discharges-from-small-and-large-construction-activities--general-permit", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Develop a Stormwater Pollution Prevention Plan (SWP3) and submit an NOI via the Ohio EPA eBusiness Center before construction. Longer lead time applies in sensitive watersheds \u2014 NOI must be filed at least 45 days ahead within Big Darby Creek and portions of the Olentangy River watersheds." },
    esc: { program: "Erosion & sediment control via the CGP SWP3 (no standalone state E&SC permit)", agency: "Ohio EPA + local Soil & Water Conservation Districts (SWCDs) / community programs", note: "No separate state E&SC permit \u2014 controls live in the SWP3. Many counties/communities (and SWCDs) administer local sediment-and-erosion or earth-disturbing regulations on top of the state CGP." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification (OAC 3745-32)", agency: "Ohio EPA \u2014 Division of Surface Water", note: "Required for activities needing a federal permit (e.g. \xA7404) that may discharge to waters of the state; Ohio EPA can condition or deny." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Buffalo, Huntington, Louisville, Pittsburgh Districts span OH) \u2014 \xA7404; Ohio EPA \u2014 \xA7401 + state Isolated Wetland Permit", assumed: false, note: "Ohio has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (4 districts cover OH). DISTINCTIVE: Ohio independently regulates ISOLATED WETLANDS no longer federally jurisdictional via the state Isolated Wetland Permit (IWP) program (ORC 6111.02\u20136111.029). Ohio EPA classifies isolated wetlands as Category 1/2/3 (Category 3 = highest protection). Post-Sackett this state program captures many wetlands that fell out of federal \xA7404 \u2014 a major Ohio-specific catch." },
    review: null,
    // Ohio has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "Ohio EPA Division of Air Pollution Control permits + local air agencies; fugitive-dust rules", agency: "Ohio EPA DAPC; local air agencies (e.g. RAPCA-Dayton, Akron, Cleveland, Hamilton County)", when: "Stationary sources with emissions need air permits (often issued through delegated local air agencies in the metro counties); routine construction dust is handled via the SWP3/local rules." },
    stateSpecific: [
      { name: "Isolated Wetland Permit (IWP) + \xA7401 Water Quality Certification", agency: "Ohio EPA \u2014 Division of Surface Water", portal: "https://epa.ohio.gov/divisions-and-offices/surface-water/permitting/wetland-and-stream-mitigation", when: "A state IWP (general or individual) is required before filling/disturbing an isolated wetland (ORC 6111). For federally jurisdictional wetlands/streams, the \xA7401 certification accompanies the Corps \xA7404. Category 3 isolated wetlands face the most rigorous review and mitigation." }
    ],
    species: { agency: "Ohio Dept of Natural Resources (ODNR) Division of Wildlife + Natural Heritage; USFWS for federal ESA", note: "ODNR Division of Wildlife / Natural Heritage Database review for state species & habitat (e.g. Indiana bat, mussels); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "ODNR Division of Water Resources (riparian / reasonable-use) + Lake Erie / Great Lakes Compact", note: "Ohio is a riparian (reasonable-use) state; large withdrawals must be registered/reported and, in the Lake Erie (Great Lakes\u2013St. Lawrence River Basin Water Resources Compact) basin, withdrawals above thresholds require a permit. Generally far less constraining than western prior-appropriation regimes." },
    damSafety: { agency: "ODNR \u2014 Division of Water Resources, Dam Safety Program", threshold: "Dams are classified Class I\u2013IV by height, storage, and downstream hazard. Class I (failure could cause loss of life / major property damage) face the strictest design/permit requirements; Class IV are small, low-risk structures and may be exempt. Construction/alteration of a regulated (Class I\u2013III) dam requires an ODNR permit and PE-designed plans. (Confirm exact height/storage cutoffs with ODNR per project.)" },
    summary: "Ohio runs its EPA-delegated NPDES program through Ohio EPA: construction stormwater is the CGP (current OHC000006; SWP3 + NOI via the eBusiness Center; \u22651 acre \u2014 with a 45-day NOI lead in the sensitive Big Darby Creek/Olentangy watersheds). Ohio has NO state environmental review act and has not assumed \xA7404 (USACE, 4 districts). The distinctive Ohio feature is the state ISOLATED WETLAND PERMIT program (ORC 6111; Category 1/2/3): Ohio EPA independently permits isolated wetlands that are no longer federally jurisdictional \u2014 a major catch post-Sackett \u2014 alongside the \xA7401 certification for federal waters. Air is Ohio EPA DAPC, often via delegated local air agencies in the metros. Species = ODNR Division of Wildlife + USFWS; water = riparian/reasonable-use (plus Great Lakes Compact thresholds in the Lake Erie basin); dam safety = ODNR, Class I\u2013IV.",
    sources: ["https://epa.ohio.gov/divisions-and-offices/surface-water/permitting/storm-water-discharges-from-small-and-large-construction-activities--general-permit", "https://epa.ohio.gov/divisions-and-offices/surface-water/permitting/wetland-and-stream-mitigation", "https://codes.ohio.gov/ohio-revised-code/section-6111.02", "https://ohiodnr.gov/rules-and-regulations/rules-for-landowners/dam-safety"]
  },
  PA: {
    stormwater: { program: "NPDES Construction Stormwater General Permit (PAG-02 large / PAG-01 small) under the Chapter 102 program", number: "PAG-02 (\u22651 acre) / PAG-01 (small construction) / individual NPDES", agency: "PA Dept of Environmental Protection (DEP) \u2014 Bureau of Clean Water; reviewed largely by the 66 COUNTY CONSERVATION DISTRICTS as delegated agents", portal: "https://www.pa.gov/agencies/dep/programs-and-services/water/clean-water/stormwater-management/construction-stormwater", threshold: "\u22651 acre of earth disturbance needs an NPDES permit (PAG-02 if eligible, else individual). An Erosion & Sediment (E&S) plan + a Post-Construction Stormwater Management (PCSM) plan are required. Applications are usually submitted to and reviewed by the local County Conservation District, not DEP directly." },
    esc: { program: "Chapter 102 \u2014 Erosion & Sediment Control + Post-Construction Stormwater Management (25 Pa. Code Ch. 102)", agency: "PA DEP Bureau of Clean Water / County Conservation Districts", note: "DISTINCTIVE thresholds: an E&S PLAN is required for any earth disturbance \u22655,000 sq ft (even below the NPDES acre trigger); \u22651 acre additionally needs the NPDES permit. Chapter 102 also mandates a PCSM plan for permanent post-construction stormwater. County Conservation Districts administer most reviews." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification \u2014 issued with the Chapter 105 permit", agency: "PA DEP Bureau of Waterways Engineering & Wetlands", note: "In Pennsylvania the \xA7401 certification is delivered through the Chapter 105 Water Obstruction & Encroachment permit process (below)." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Baltimore, Philadelphia, Pittsburgh Districts span PA) \u2014 \xA7404; PA DEP \u2014 Chapter 105 + state wetlands", assumed: false, note: "PA has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (3 districts cover PA). BUT PA strongly regulates its OWN waters/wetlands via Chapter 105 (Dam Safety & Waterway Management): a Water Obstruction & Encroachment permit (one of ~12 general permits, or an individual permit) is required to alter the course/current/cross-section of a stream, floodway, body of water, or WETLAND. Many projects use a PASPGP (PA State Programmatic General Permit) that jointly satisfies DEP Chapter 105 and the Corps \xA7404." },
    review: { act: "No classic state EIS act \u2014 but the Environmental Rights Amendment (PA Constitution Art. I, \xA727) is a powerful backdrop", agency: "N/A for private development (permit-by-permit); courts apply Art. I \xA727 to government permitting decisions", trigger: "Pennsylvania has no CEQA/SEPA-style EIS requirement for private development. Instead the Environmental Rights Amendment obligates the Commonwealth (as trustee of public natural resources) to weigh environmental effects in its permitting \u2014 a litigation/decision backdrop rather than a checklist applicants file. Treat as informational, not a standalone applicant filing." },
    air: { program: "PA DEP Bureau of Air Quality permits + local programs; fugitive-dust rules", agency: "PA DEP Bureau of Air Quality; Allegheny County Health Dept (Pittsburgh) and Philadelphia Air Management Services run their own programs", when: "Stationary sources with emissions need air permits; Allegheny and Philadelphia counties are delegated local air authorities. Construction dust is handled via the E&S plan / local rules." },
    stateSpecific: [
      { name: "Chapter 105 Water Obstruction & Encroachment Permit", agency: "PA DEP Bureau of Waterways Engineering & Wetlands", portal: "https://www.pa.gov/agencies/dep/programs-and-services/water/bureau-of-waterways-engineering-and-wetlands/stream-and-wetland-regulatory-program", when: "Required for work in/along streams, floodways, lakes/ponds, or wetlands (culverts, outfalls, crossings, fills). ~12 general permits cover common activities; larger impacts need an individual permit. Often issued jointly with the Corps via the PASPGP." },
      { name: "PNDI clearance (PA Natural Diversity Inventory)", agency: "DCNR PA Conservation Explorer + PA Game Commission, Fish & Boat Commission, DCNR, USFWS", portal: "https://conservationexplorer.dcnr.pa.gov/content/environmental-review", when: 'A PNDI environmental review (via the PA Conservation Explorer) is a STANDARD early step screening the project area for threatened/endangered/special-concern species; "hits" require coordination with the relevant jurisdictional agency and are commonly required for Chapter 102/105 permits.' }
    ],
    species: { agency: "PA Game Commission (birds/mammals), PA Fish & Boat Commission (aquatic/reptiles/amphibians), DCNR (plants/natural communities) \u2014 coordinated via PNDI; USFWS for federal ESA", note: "PA splits species jurisdiction across three state agencies, all screened through the PNDI/Conservation Explorer review; federal ESA via USFWS." },
    waterRights: { agency: "PA DEP (riparian/reasonable use) + Susquehanna River Basin Commission (SRBC) & Delaware River Basin Commission (DRBC)", note: "PA is a riparian/reasonable-use state, but the interstate SRBC and DRBC require their OWN approvals/registration for water withdrawals and consumptive uses above thresholds across most of the state \u2014 a distinctive, easily-missed PA layer for water-using projects." },
    damSafety: { agency: "PA DEP Division of Dam Safety (Chapter 105, 25 Pa. Code \xA7105.91)", threshold: "A dam on a watercourse is regulated under Chapter 105 when ANY of: contributory drainage area >100 acres; greatest water depth at max storage >15 ft; or impounding capacity at max storage >50 ac-ft. (Smaller embankments still must be stable.) Construction/alteration requires a DEP permit and PE-designed plans; larger detention/retention impoundments can be captured." },
    summary: "Pennsylvania administers construction stormwater through DEP\u2019s Chapter 102 program \u2014 PAG-02 (large, \u22651 acre) / PAG-01 (small) NPDES general permits with an E&S plan AND a Post-Construction Stormwater Management (PCSM) plan \u2014 but the day-to-day reviewer is usually the local COUNTY CONSERVATION DISTRICT. Note the E&S plan is required at just 5,000 sq ft of earth disturbance, below the 1-acre NPDES trigger. PA has no classic state EIS (the Environmental Rights Amendment, Art. I \xA727, is a permitting backdrop, not an applicant filing). PA has not assumed \xA7404 (USACE, 3 districts) but heavily regulates its own waters/wetlands via the Chapter 105 Water Obstruction & Encroachment permit, often issued jointly with the Corps as a PASPGP. A PNDI clearance (Conservation Explorer) screening for T&E species \u2014 split across the Game Commission, Fish & Boat Commission, and DCNR \u2014 is a standard step. Water withdrawals also need SRBC/DRBC approval across most of PA. Dam safety = DEP Chapter 105 (drainage >100 ac OR depth >15 ft OR >50 ac-ft).",
    sources: ["https://www.pa.gov/agencies/dep/programs-and-services/water/clean-water/stormwater-management/construction-stormwater", "https://www.pa.gov/agencies/dep/programs-and-services/water/bureau-of-waterways-engineering-and-wetlands/stream-and-wetland-regulatory-program", "https://conservationexplorer.dcnr.pa.gov/content/environmental-review", "https://www.pa.gov/agencies/dep/programs-and-services/water/bureau-of-waterways-engineering-and-wetlands/dam-safety"]
  },
  MI: {
    stormwater: { program: "Construction Stormwater Permit-by-Rule (Rule 2190, Part 31 NREPA) \u2014 keyed to a Part 91 SESC permit", number: "Permit-by-Rule (Rule 2190); individual/COC available for larger or special sites", agency: "MI Dept of Environment, Great Lakes & Energy (EGLE) \u2014 Water Resources Division", portal: "https://www.michigan.gov/egle/about/organization/water-resources/soil-erosion/construction-stormwater-overview", threshold: '\u22651 acre of disturbance. Michigan "streamlines" coverage via Permit-by-Rule: a 1\u20135 acre site gets AUTOMATIC stormwater coverage once it obtains a Part 91 SESC permit (below) or acts as an Authorized Public Agency. Requires weekly + within-24-hours-of-significant-rain inspections by a CERTIFIED stormwater operator. (\u22655 ac may use a Certificate of Coverage / individual permit.)' },
    esc: { program: "Part 91 Soil Erosion & Sedimentation Control (SESC), NREPA Part 91 \u2014 distinctive standalone state program, locally administered", agency: "County Enforcing Agencies (CEAs) \u2014 counties are mandated to administer Part 91; some municipalities are designated local agencies", portal: "https://www.michigan.gov/egle/about/organization/water-resources/soil-erosion/sesc-overview", note: "DISTINCTIVE: Part 91 requires a SESC permit for any earth change that disturbs \u22651 acre OR is within 500 FEET of a lake or stream \u2014 the 500-ft proximity trigger is broader than the typical acreage-only test. Permits are issued by the County Enforcing Agency (or a designated municipal agency), and construction stormwater Permit-by-Rule coverage is built on top of the Part 91 permit." },
    wqc401: { program: "Clean Water Act \xA7401 \u2014 effectively integrated; Michigan administers \xA7404 itself (see below)", agency: "EGLE Water Resources Division", note: "Because Michigan ASSUMED the federal \xA7404 program, the state wetland/inland-lakes-&-streams permits incorporate the water-quality review; a separate \xA7401 certification is generally not the gating step it is elsewhere." },
    wetlands404: { agency: "MICHIGAN EGLE \u2014 Michigan is one of only a few states to have ASSUMED \xA7404 (since 1984); USACE retains Great Lakes / traditionally-navigable waters", assumed: true, note: "MAJOR DISTINCTION: Michigan administers the \xA7404 dredge-and-fill program ITSELF (assumed in 1984 \u2014 historically one of only two states, with NJ; a handful more, e.g. FL, briefly joined/suspended). Applicants file ONE Joint Permit Application (JPA) to EGLE and receive BOTH state and federal authorization. The JPA spans NREPA Part 303 (Wetland Protection), Part 301 (Inland Lakes & Streams), and Part 325 (Great Lakes Submerged Lands). USACE retains jurisdiction over the Great Lakes and traditionally navigable waters. (EPA review of state assumption is ongoing nationally \u2014 treat continued assumption as current but verify.)" },
    review: null,
    // Michigan has no EIS-style review for private development. (MEPA is a citizen-suit statute, not a permit/EIS process.)
    air: { program: "EGLE Air Quality Division permits; fugitive-dust rules", agency: "EGLE Air Quality Division", when: "Stationary sources with emissions need AQD permits; routine construction dust is handled via the SESC permit / local rules." },
    stateSpecific: [
      { name: "Joint Permit Application (JPA): Part 303 Wetlands / Part 301 Inland Lakes & Streams / Part 325 Great Lakes Submerged Lands", agency: "EGLE Water Resources Division", portal: "https://www.michigan.gov/egle/about/organization/water-resources/wetlands/permit-categories", when: "Required to fill/dredge/drain a wetland (Part 303), to dredge/fill/build below the ordinary high-water mark of an inland lake or stream (Part 301), or to work on Great Lakes bottomlands (Part 325). One JPA to EGLE yields both state and federal (\xA7404) authorization \u2014 a key Michigan efficiency and the central aquatic permit." },
      { name: "Part 91 SESC permit (County Enforcing Agency)", agency: "County Enforcing Agency / designated municipal agency", portal: "https://www.michigan.gov/egle/about/organization/water-resources/soil-erosion/part-91-agencies", when: "Required before earth change \u22651 ac OR within 500 ft of a lake/stream; it is also the prerequisite for construction stormwater Permit-by-Rule coverage." }
    ],
    species: { agency: "MI Dept of Natural Resources (DNR) + Michigan Natural Features Inventory (MNFI); USFWS for federal ESA", note: "MNFI/DNR review for state threatened-endangered species & natural communities; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "EGLE \u2014 reasonable-use riparian + Water Withdrawal Assessment Tool (WWAT) under the Great Lakes Compact", note: "Michigan is reasonable-use riparian. Large new/increased withdrawals (\u2265100,000 gpd) must be screened through the online Water Withdrawal Assessment Tool (WWAT); the Great Lakes\u2013St. Lawrence River Basin Compact constrains diversions out of the basin." },
    damSafety: { agency: "EGLE Water Resources Division \u2014 Dam Safety Program (NREPA Part 315; Part 307 inland lake levels)", threshold: "Dams are regulated under Part 315 when they are OVER 6 ft in height AND impound 5 surface-acres OR MORE. A permit is required to construct a new dam or to reconstruct/repair/alter/abandon/remove a regulated dam (PE-designed plans). ~1,000 MI dams meet the threshold." },
    summary: "Michigan\u2019s standout feature: it is one of the very few states to have ASSUMED the federal \xA7404 program (since 1984), so EGLE \u2014 not the Corps \u2014 issues most wetland/waterway permits. Applicants file ONE Joint Permit Application covering Part 303 (Wetlands), Part 301 (Inland Lakes & Streams), and Part 325 (Great Lakes Submerged Lands) and get both state and federal authorization (USACE keeps the Great Lakes/navigable waters). Erosion control is the standalone Part 91 SESC program, administered by County Enforcing Agencies, triggered by \u22651 acre OR work within 500 ft of a lake/stream \u2014 and a Part 91 permit is the prerequisite for construction stormwater coverage, which Michigan grants via Permit-by-Rule (Rule 2190) with weekly/post-rain inspections by a certified operator. No EIS-style state review for private development. Species = DNR/MNFI + USFWS; water = reasonable-use + the Water Withdrawal Assessment Tool / Great Lakes Compact; dam safety = EGLE Part 315 (>6 ft AND \u22655 surface-acres).",
    sources: ["https://www.michigan.gov/egle/about/organization/water-resources/soil-erosion/sesc-overview", "https://www.michigan.gov/egle/about/organization/water-resources/wetlands/state-and-federal-wetland-regulations", "https://www.michigan.gov/egle/about/organization/water-resources/soil-erosion/construction-stormwater-overview", "https://www.michigan.gov/egle/about/organization/water-resources/dam-safety"]
  },
  IL: {
    stormwater: { program: "NPDES General Permit for Storm Water Discharges from Construction Site Activities", number: "ILR10 (current; eff. Sep 22, 2023 \u2013 Aug 31, 2028)", agency: "Illinois EPA \u2014 Bureau of Water", portal: "https://epa.illinois.gov/topics/forms/water-permits/storm-water/general-permits.html", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Develop a SWPPP and submit a Notice of Intent (NOI) for ILR10 coverage via U.S. EPA\u2019s CDX (NeT) portal. In NE Illinois, Cook County / Metropolitan Water Reclamation District (MWRD) and Chicago add local stormwater/detention requirements." },
    esc: { program: "Erosion & sediment control via the ILR10 SWPPP (no standalone statewide E&SC permit); local county/municipal soil-erosion ordinances", agency: "Illinois EPA + local governments / Soil & Water Conservation Districts", note: "Illinois has no standalone statewide E&SC permit \u2014 controls live in the ILR10 SWPPP. Many counties/municipalities (especially the Chicago metro under MWRD\u2019s Watershed Management Ordinance) impose their own soil-erosion and detention requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Illinois EPA \u2014 Bureau of Water", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Illinois." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Chicago, Rock Island, St. Louis Districts span IL) \u2014 \xA7404; Illinois EPA \u2014 \xA7401", assumed: false, note: "Illinois has NOT assumed \xA7404 and has NO comprehensive state wetlands permit for PRIVATE land \u2014 private wetland/stream impacts are governed by the federal \xA7404 (USACE) + Illinois EPA \xA7401. The state Interagency Wetland Policy Act (IWPA, 20 ILCS 830) regulates wetlands only for STATE-funded/state-agency actions, not ordinary private development. Note: in the Chicago region, the MWRD Watershed Management Ordinance regulates isolated waters/wetlands locally." },
    review: null,
    // Illinois has no EIS-style state environmental review for private development (EcoCAT/IWPA are agency-action consultations).
    air: { program: "Illinois EPA Bureau of Air permits; fugitive-dust / open-burning rules", agency: "Illinois EPA Bureau of Air", when: "Stationary sources with emissions need air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "EcoCAT consultation (Ecological Compliance Assessment Tool)", agency: "Illinois Dept of Natural Resources (IDNR) + IL Natural Heritage Database", portal: "https://dnr.illinois.gov/programs/ecocat.html", when: 'EcoCAT is the standard FIRST-STEP online screening for impacts to state threatened/endangered species and Natural Areas. Required for state/local-government-authorized actions and routinely run for development due diligence; a "hit" triggers formal IDNR consultation. The signature IL environmental-screening step.' }
    ],
    species: { agency: "IDNR + Illinois Endangered Species Protection Board + IL Natural Heritage Database (via EcoCAT); USFWS for federal ESA", note: "State species/Natural Areas review runs through EcoCAT \u2192 IDNR consultation; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "IDNR Office of Water Resources (regulated riparian; Lake Michigan allocation)", note: "Illinois is regulated-riparian. The standout is the Lake Michigan Water Allocation program (IDNR OWR) \u2014 NE Illinois communities need a Lake Michigan allocation permit to use lake water, a significant constraint in the Chicago region; elsewhere groundwater/surface use is largely by reasonable use." },
    damSafety: { agency: "IDNR Office of Water Resources \u2014 Dam Safety (17 Ill. Adm. Code Part 3702)", threshold: "Dams are classified by HAZARD potential into three classes. Dams in the two higher hazard classes always require a Part 3702 permit; low-hazard dams need a permit for construction/modification if they meet size criteria. Construction/alteration requires PE-designed plans and IDNR approval." },
    summary: "Illinois runs construction stormwater through the Illinois EPA ILR10 general permit (SWPPP + NOI via U.S. EPA\u2019s CDX; \u22651 acre; current cycle Sep 2023\u2013Aug 2028). Compared with neighboring states, Illinois has FEWER state-specific overlays: it has not assumed \xA7404 and has no comprehensive state wetlands permit for private land, so private wetland/stream impacts go through the federal \xA7404 (USACE \u2014 3 districts) + Illinois EPA \xA7401; the state IWPA covers only state-funded projects. The signature IL step is the EcoCAT consultation (IDNR) \u2014 the standard online screen for state-listed species and Natural Areas. There is no EIS-style state review for private development. In the Chicago region, the MWRD Watershed Management Ordinance and a Lake Michigan water allocation (IDNR OWR) are the big local layers. Dam safety = IDNR OWR, Part 3702 (hazard-class based).",
    sources: ["https://epa.illinois.gov/topics/forms/water-permits/storm-water/general-permits.html", "https://dnr.illinois.gov/programs/ecocat.html", "https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=279&ChapterID=5", "https://dnr.illinois.gov/waterresources/damsafetyprogram.html"]
  },
  MA: {
    stormwater: { program: "FEDERAL EPA Construction General Permit (CGP) \u2014 Massachusetts is NOT an NPDES-delegated state", number: "U.S. EPA CGP (issued by EPA Region 1; current 2022 CGP)", agency: "U.S. EPA Region 1 (MassDEP is NOT authorized to run NPDES)", portal: "https://www.epa.gov/npdes-permits/massachusetts-npdes-permits", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Because EPA \u2014 not the state \u2014 runs NPDES in MA, file the NOI for the FEDERAL CGP through EPA\u2019s NeT/CDX system and prepare an EPA-compliant SWPPP. (MassDEP co-regulates via \xA7401 + the Wetlands Protection Act, below.)" },
    esc: { program: "Erosion & sediment control via the federal EPA CGP SWPPP; local controls via Conservation Commissions / MS4s", agency: "U.S. EPA (CGP) + local Conservation Commissions / municipalities", note: "No separate state E&SC permit \u2014 erosion/sediment controls live in the EPA CGP SWPPP. Locally, the Conservation Commission\u2019s Wetlands Protection Act Order of Conditions (below) and MS4 stormwater bylaws usually impose the binding erosion-control requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification (314 CMR 9.00)", agency: "MassDEP", note: "MassDEP issues the \xA7401 dredge/fill water-quality certification for work in waters/wetlands \u2014 required alongside the USACE \xA7404 and frequently coordinated with the local Wetlands Protection Act review." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District, via the MA Programmatic General Permit) \u2014 \xA7404; MassDEP \xA7401 + LOCAL Conservation Commissions \u2014 state Wetlands Protection Act", assumed: false, note: "MA has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District (most projects use the streamlined MA Programmatic General Permit). The dominant state layer is the Wetlands Protection Act (see stateSpecific): local Conservation Commissions regulate work in wetland resource areas, the 100-ft BUFFER ZONE, and the 200-ft RIVERFRONT AREA \u2014 a permit most MA development near water cannot avoid." },
    review: { act: "Massachusetts Environmental Policy Act (MEPA)", agency: "EEA \u2014 MEPA Office", trigger: "Applies to projects that require one or more State Agency Actions (permits/funding/land) AND exceed MEPA review thresholds. Process: Environmental Notification Form (ENF) \u2192 possibly an Environmental Impact Report (EIR). NOTE: MEPA is a disclosure/mitigation REVIEW, not itself a permit \u2014 but it can gate the state permits a project needs." },
    air: { program: "MassDEP Bureau of Air & Waste permits; fugitive-dust / nuisance rules", agency: "MassDEP", when: "Stationary sources with emissions need MassDEP air permits/plan approvals; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Wetlands Protection Act \u2014 Order of Conditions (local Conservation Commission)", agency: "Municipal Conservation Commission (under MGL c.131 \xA740, 310 CMR 10.00; MassDEP appeals/oversight)", portal: "https://www.mass.gov/info-details/protecting-wetlands-in-massachusetts", when: "File a Notice of Intent with the local Conservation Commission for work in a wetland resource area, the 100-ft BUFFER ZONE, or the 200-ft RIVERFRONT AREA (along perennial streams). After a public hearing the Commission issues an Order of Conditions (within 21 days of close). THE central, locally-administered MA site permit \u2014 most development near water triggers it. Many towns also have stricter local wetlands bylaws." },
      { name: "Chapter 91 Waterways License (tidelands / great ponds / waterfront)", agency: "MassDEP Waterways Program", portal: "https://www.mass.gov/chapter-91-the-massachusetts-public-waterfront-act", when: "Required for fill/structures in tidelands, Commonwealth tidelands, great ponds, and certain waterways \u2014 the marquee MA waterfront/coastal licensing program." }
    ],
    species: { agency: "MassWildlife Natural Heritage & Endangered Species Program (NHESP) under the MA Endangered Species Act (MESA); USFWS for federal ESA", note: 'A standard MA step: check the NHESP Priority/Estimated Habitat maps. Work within mapped Priority Habitat can be a "take" of a state-listed species and triggers NHESP regulatory review (and a MESA permit/conservation plan); federal ESA via USFWS where applicable.' },
    waterRights: { agency: "MassDEP \u2014 Water Management Act (registrations & permits)", note: "Under the Water Management Act, withdrawals averaging \u2265100,000 gallons/day require a registration or a Water Management Act permit from MassDEP; smaller uses are unregulated. Riparian/reasonable-use otherwise." },
    damSafety: { agency: "DCR Office of Dam Safety (302 CMR 10.00)", threshold: "A structure is a jurisdictional dam (Commissioner approval required to construct/alter) once it EXCEEDS 6 ft in height OR impounds \u226515 ac-ft \u2014 small dams under BOTH (<15 ac-ft AND \u22646 ft) are exempt. Dams are also hazard-classified for inspection frequency. Larger detention impoundments can be captured." },
    summary: "Massachusetts is NOT an NPDES-delegated state, so construction stormwater is the FEDERAL EPA Construction General Permit issued by EPA Region 1 (file the NOI through EPA\u2019s NeT/CDX; \u22651 acre; EPA-compliant SWPPP) \u2014 not a state permit. The defining MA layer is local: under the Wetlands Protection Act, municipal Conservation Commissions issue an Order of Conditions for work in wetland resource areas, the 100-ft buffer zone, or the 200-ft riverfront area \u2014 most development near water triggers it (MassDEP adds the \xA7401 certification; USACE New England District handles \xA7404, usually via the MA Programmatic General Permit). MEPA review (ENF \u2192 EIR) applies to projects above thresholds needing state action, though it is a review, not a permit. Chapter 91 licenses waterfront/tidelands work. NHESP Priority Habitat (MESA) review is a standard species check; water = Water Management Act (\u2265100k gpd); dam safety = DCR Office of Dam Safety (>6 ft OR \u226515 ac-ft).",
    sources: ["https://www.epa.gov/npdes-permits/massachusetts-npdes-permits", "https://www.mass.gov/info-details/protecting-wetlands-in-massachusetts", "https://www.mass.gov/orgs/massachusetts-environmental-policy-act-office", "https://www.mass.gov/office-of-dam-safety"]
  },
  MN: {
    stormwater: { program: "NPDES/SDS Construction Stormwater General Permit", number: "MNR100001", agency: "MN Pollution Control Agency (MPCA)", portal: "https://www.pca.state.mn.us/business-with-us/construction-stormwater", threshold: "\u22651 acre of disturbance (or part of a common plan \u22651 ac; or <1 ac if MPCA finds a water-resource risk). Apply online to MPCA and keep a SWPPP. EARLY-FILING TRAP: projects disturbing \u226550 acres with a discharge point within one mile of (and flowing to) a special or impaired water must apply 30 days before construction." },
    esc: { program: "Erosion & sediment control via the MNR100001 SWPPP (no standalone state E&SC permit); local MS4 programs", agency: "MPCA + local MS4s", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Metro/MS4 communities (Twin Cities) and watershed districts add local erosion/stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "MPCA", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Minnesota." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (St. Paul District) \u2014 \xA7404; MN Wetland Conservation Act (WCA, local LGUs/BWSR) + DNR Public Waters \u2014 state", assumed: false, note: "MN has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE St. Paul District. The state wetland layer is the Wetland Conservation Act (WCA): it requires avoiding/minimizing/REPLACING wetland impacts statewide and is administered by LOCAL GOVERNMENT UNITS (LGUs \u2014 counties, cities, SWCDs, watershed districts) with BWSR oversight and a Technical Evaluation Panel. SEPARATELY, the DNR Public Waters Work Permit governs work below the ordinary high water level of public waters/public-waters wetlands. So a wetland/lake project can need a Corps \xA7404, a WCA approval from the LGU, AND a DNR permit." },
    review: { act: "Minnesota Environmental Policy Act \u2014 Environmental Assessment Worksheet (EAW) / Environmental Impact Statement (EIS)", agency: "Environmental Quality Board (EQB) framework; a Responsible Governmental Unit (RGU) conducts the review", trigger: "Minn. Rules 4410.4300 (mandatory EAW) and 4410.4400 (mandatory EIS) list project types and thresholds (e.g. number of residential units, acreage of development, animal feedlots) that compel an EAW or EIS before approvals. A defined-threshold review (unlike discretionary CEQA/SEPA) \u2014 check the categories early." },
    air: { program: "MPCA air permits; fugitive-dust / open-burning rules", agency: "MPCA", when: "Stationary sources with emissions need MPCA air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Wetland Conservation Act (WCA) approval", agency: "Local Government Unit (LGU) with BWSR oversight + Technical Evaluation Panel", portal: "https://bwsr.state.mn.us/wca-program-guidance-and-information", when: "Required to drain, fill, or excavate a wetland anywhere in MN (sequencing: avoid \u2192 minimize \u2192 replace). Applications go to the LOCAL LGU (county/city/SWCD/watershed district), not a single state office \u2014 a distinctive Minnesota structure." },
      { name: "DNR Public Waters Work Permit", agency: "MN Dept of Natural Resources (DNR)", portal: "https://www.dnr.state.mn.us/waters/watermgmt_section/pwpermits/index.html", when: "Required for work below the ordinary high water level (OHWL) of public waters / public-waters wetlands \u2014 filling, excavation, shore protection, bridges/culverts, dredging, water-level controls, dams. Separate from WCA and \xA7404." }
    ],
    species: { agency: "MN DNR \u2014 Natural Heritage Information System (NHIS) review; USFWS for federal ESA", note: "A standard MN step is a Natural Heritage Review / NHIS data request screening for state-listed species & rare features; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "MN DNR \u2014 Water Appropriation Permit Program", note: "A DNR Water Appropriation Permit is required to withdraw MORE THAN 10,000 gallons/day OR 1,000,000 gallons/year of surface or ground water \u2014 a relatively low threshold that catches construction dewatering, irrigation, and water-supply uses." },
    damSafety: { agency: "MN DNR \u2014 Dam Safety Program (Minn. Rules Ch. 6115)", threshold: "A DNR Dam Safety permit is required for dams that are GREATER THAN 6 ft high AND could retain MORE THAN 15 ac-ft of water; smaller structures are exempt. Larger detention/retention impoundments can be captured." },
    summary: "Minnesota runs construction stormwater through MPCA\u2019s MNR100001 general permit (SWPPP; \u22651 acre; note the 30-day early-filing rule for \u226550-ac sites near special/impaired waters). MN has not assumed \xA7404 (USACE St. Paul). The distinctive Minnesota structure is wetlands: the Wetland Conservation Act (avoid/minimize/replace) is administered by LOCAL GOVERNMENT UNITS with BWSR oversight, and the DNR Public Waters Work Permit separately governs work below the OHWL \u2014 so a project can need a Corps \xA7404, a local WCA approval, and a DNR permit. State environmental review uses defined-threshold EAW/EIS categories (Minn. Rules 4410). Species = DNR Natural Heritage (NHIS) + USFWS; water = DNR Appropriation Permit at a low >10,000 gpd / >1M gal-yr threshold (catches dewatering); dam safety = DNR (>6 ft AND >15 ac-ft).",
    sources: ["https://www.pca.state.mn.us/business-with-us/construction-stormwater", "https://bwsr.state.mn.us/wca-program-guidance-and-information", "https://www.dnr.state.mn.us/waters/watermgmt_section/pwpermits/index.html", "https://www.eqb.state.mn.us/environmental-review/mandatory-categories-environmental-review", "https://www.dnr.state.mn.us/waters/surfacewater_section/damsafety/index.html"]
  },
  MO: {
    stormwater: { program: "Land Disturbance (Construction Stormwater) General Permit \u2014 two permits by ownership", number: "MOR100 (public land: city/county/state/federal) / MORA (all other / private land)", agency: "Missouri Dept of Natural Resources (MoDNR) \u2014 Water Protection Program", portal: "https://dnr.mo.gov/water/business-industry-other-entities/permits-certification-engineering-fees/stormwater/construction-land-disturbance", threshold: "\u22651 acre of disturbance (or part of a common plan \u22651 ac). Two general permits split by ownership: MOR100 for publicly-owned land and MORA for all other (private) land. A SWPPP with site-specific BMPs is required. St. Louis (MSD) and Kansas City add local stormwater requirements." },
    esc: { program: "Erosion & sediment control via the land-disturbance permit SWPPP (no standalone state E&SC permit); local land-disturbance ordinances", agency: "MoDNR + local governments", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Cities/counties (notably St. Louis County/MSD and Kansas City) impose their own land-disturbance and detention ordinances." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "MoDNR Water Protection Program", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Missouri." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Kansas City, St. Louis, Little Rock, Memphis, Rock Island Districts span MO)", assumed: false, note: "Missouri has NOT assumed \xA7404 and has NO broad standalone state wetlands permit program for private land \u2014 wetland/stream dredge-fill is federal Corps jurisdiction (with MoDNR \xA7401). Missouri is comparatively LIGHT on state-specific environmental overlays for land development." },
    review: null,
    // Missouri has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "MoDNR Air Pollution Control Program permits + local agencies; fugitive-dust / open-burning rules", agency: "MoDNR Air Pollution Control Program; St. Louis (City & County) and Kansas City run local air programs", when: "Stationary sources with emissions need air permits (delegated local agencies in the two metros); routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      // Missouri has few state-specific land-development overlays beyond the construction permit; the marquee items are the major-water-user registration and dam safety.
      { name: "Major Water User registration", agency: "MoDNR", portal: "https://dnr.mo.gov/water/business-industry-other-entities/reporting/major-water-users", when: "Any user with the capability of producing \u2265100,000 gallons/day (\u224870 gpm) from all wells/surface intakes must complete a one-time Major Water User registration and report usage annually (RSMo 256.400\u2013256.433). Catches larger water-supply/irrigation/industrial uses; it is a registration/reporting program, not an appropriation permit." }
    ],
    species: { agency: "Missouri Dept of Conservation (MDC) + Missouri Natural Heritage Program; USFWS for federal ESA", note: "MDC / Natural Heritage review for state species of conservation concern; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "MoDNR (riparian / reasonable use; Major Water User registration)", note: "Missouri is a riparian/reasonable-use state with no appropriation permitting; the only state water-use control is the Major Water User registration & annual reporting at \u2265100,000 gpd. Generally one of the least water-constrained states for development." },
    damSafety: { agency: "MoDNR \u2014 Dam & Reservoir Safety Program (Missouri Geological Survey)", threshold: "Missouri regulates only NONFEDERAL, NONAGRICULTURAL dams that are 35 FEET OR MORE in height \u2014 a notably HIGH threshold, so many smaller dams/detention basins are NOT state-regulated (a frequently-cited gap). A construction permit is required to build, and a safety/registration permit to operate, a \u226535-ft dam." },
    summary: "Missouri runs construction stormwater through MoDNR\u2019s land-disturbance general permits \u2014 split by ownership into MOR100 (public land) and MORA (private land) \u2014 both \u22651 acre with a SWPPP. Missouri is comparatively LIGHT on state-specific overlays: it has not assumed \xA7404 and has no broad state wetlands permit for private land (federal Corps \xA7404 + MoDNR \xA7401 govern waters), no state environmental review act, and a riparian water regime whose only control is a Major Water User registration at \u2265100,000 gpd. Notably, the Dam & Reservoir Safety program regulates only nonfederal, nonagricultural dams \u226535 ft high \u2014 a high threshold that leaves many smaller impoundments unregulated. Air = MoDNR (with St. Louis/Kansas City local agencies); species = MDC + USFWS. For a developer, Missouri\u2019s binding requirements are usually the land-disturbance permit + local (St. Louis MSD / KC) stormwater rules rather than state environmental overlays.",
    sources: ["https://dnr.mo.gov/water/business-industry-other-entities/permits-certification-engineering-fees/stormwater/construction-land-disturbance", "https://dnr.mo.gov/land-geology/businesses-landowners-permittees/permits/dam-reservoir-safety", "https://dnr.mo.gov/water/business-industry-other-entities/reporting/major-water-users"]
  },
  IN: {
    stormwater: { program: 'Construction Stormwater General Permit (CSGP) \u2014 replaced "Rule 5" (327 IAC 15-5) on Dec 18, 2021', number: 'Construction Stormwater General Permit (CSGP); the old 327 IAC 15-5 "Rule 5" is retired', agency: "Indiana Dept of Environmental Management (IDEM)", portal: "https://www.in.gov/idem/stormwater/construction-land-disturbance-permitting/", threshold: '\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). NOTE: as of Dec 18, 2021 Indiana no longer permits under the old "Rule 5" (327 IAC 15-5) \u2014 coverage is now the Construction Stormwater General Permit (CSGP), with NOI/coverage through IDEM. A construction/SWPPP plan is required; the local Soil & Water Conservation District (SWCD) typically does plan review.' },
    esc: { program: "Erosion & sediment control via the CSGP construction plan / SWPPP (no standalone state E&SC permit); local SWCD review", agency: "IDEM + local Soil & Water Conservation Districts (SWCDs) / MS4s", note: "No separate state E&SC permit \u2014 controls live in the CSGP construction plan. SWCDs commonly perform plan review and inspections, and MS4 communities add local stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "IDEM", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Indiana." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Louisville, Detroit, Chicago Districts span IN) \u2014 \xA7404; IDEM \u2014 state-regulated (isolated) wetlands", assumed: false, note: "Indiana has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE. Indiana does regulate STATE-regulated (isolated) wetlands under IC 13-18-22 (Class I/II/III), but the 2021 law SEA 389 substantially NARROWED it: Class I wetlands are now EXEMPT from permitting entirely (no size cutoff) and need no compensatory mitigation; Class II/III still require an isolated-wetland permit. Post-Sackett, federal coverage of isolated wetlands also shrank, so confirm whether a given wetland is federal, state Class II/III, or unregulated." },
    review: null,
    // Indiana has NO state environmental review act for private development (no CEQA/SEPA-style "little NEPA").
    air: { program: "IDEM Office of Air Quality permits; fugitive-dust / open-burning rules", agency: "IDEM Office of Air Quality", when: "Stationary sources with emissions need IDEM air permits; routine construction dust is handled via the construction plan / local rules." },
    stateSpecific: [
      { name: "State-Regulated (Isolated) Wetland Permit \u2014 IC 13-18-22", agency: "IDEM", portal: "https://www.in.gov/idem/waterways/information-about/state-regulated-wetlands-program/", when: "Required to impact a Class II or Class III state-regulated (isolated) wetland not covered by federal \xA7404. Class I wetlands are exempt (post-SEA 389). Determining a wetland\u2019s class early is key in Indiana since it dictates whether any state permit applies." },
      { name: "Significant Water Withdrawal Facility (SWWF) registration", agency: "Indiana DNR (IC 14-25-7-15)", portal: "https://www.in.gov/dnr/water/water-availability-use-rights/significant-water-withdrawal-facility-registration/", when: "A facility able to withdraw >100,000 gallons/day (aggregate, all sources) must register with IDNR within 3 months of completion and report annual use. A registration/reporting program, not an appropriation permit; catches larger water-supply/dewatering uses." }
    ],
    species: { agency: "Indiana DNR \u2014 Division of Fish & Wildlife / Natural Heritage Data Center; USFWS for federal ESA", note: "IDNR Natural Heritage review for state-listed species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Indiana DNR (riparian / reasonable use; SWWF registration)", note: "Indiana is riparian/reasonable-use with no appropriation permitting; the only state water-use control is the Significant Water Withdrawal Facility registration at >100,000 gpd. Lake Michigan/Great Lakes Compact constrains diversions in NW Indiana." },
    damSafety: { agency: "Indiana DNR \u2014 Division of Water, Dam & Levee Safety (IC 14-27-7.5)", threshold: "A dam is under IDNR jurisdiction if it has a drainage area above the dam >1 square mile, OR exceeds 20 ft in height, OR impounds >100 ac-ft. Dams are hazard-classified (high/significant/low) to set design, permit, and inspection criteria; construction/alteration of a regulated dam requires IDNR review." },
    summary: 'Indiana permits construction stormwater through IDEM\u2019s Construction Stormwater General Permit (CSGP), which REPLACED the long-standing "Rule 5" (327 IAC 15-5) on Dec 18, 2021 (\u22651 acre; construction plan/SWPPP; local SWCDs usually review). Indiana is relatively light on state overlays: no state environmental review act, not assumed \xA7404 (USACE \u2014 3 districts). Its notable state feature is the isolated-wetlands program (IC 13-18-22, Class I/II/III), but the 2021 SEA 389 narrowed it sharply \u2014 Class I wetlands are now wholly exempt, leaving only Class II/III requiring a state permit; combined with post-Sackett federal shrinkage, wetland CLASSIFICATION is the key early question. Water use is riparian with only a Significant Water Withdrawal Facility registration (>100k gpd) via IDNR; species = IDNR Natural Heritage + USFWS; dam safety = IDNR (drainage >1 sq mi OR >20 ft OR >100 ac-ft, hazard-classified).',
    sources: ["https://www.in.gov/idem/stormwater/construction-land-disturbance-permitting/", "https://www.in.gov/idem/waterways/information-about/state-regulated-wetlands-program/", "https://www.in.gov/dnr/water/dams-and-levees/", "https://www.in.gov/dnr/water/water-availability-use-rights/significant-water-withdrawal-facility-registration/"]
  },
  WI: {
    stormwater: { program: "WPDES Construction Site Storm Water Runoff General Permit (ch. NR 216)", number: "WPDES Construction Site GP (NR 216)", agency: "WI Dept of Natural Resources (WDNR)", portal: "https://dnr.wisconsin.gov/topic/Stormwater/construction", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Wisconsin runs its own delegated NPDES program (WPDES). Submit an NOI to WDNR and develop BOTH an Erosion & Sediment Control Plan AND a (post-construction) Storm Water Management Plan per NR 151/NR 216." },
    esc: { program: "Erosion & Sediment Control Plan + Post-Construction Storm Water Management under NR 151 / NR 216", agency: "WDNR + local governments (and DSPS for building-site erosion under the Uniform Dwelling Code)", note: "Wisconsin requires a distinct Erosion & Sediment Control Plan and a post-construction Storm Water Management Plan (NR 151 performance standards). For 1- and 2-family dwellings, construction-site erosion control runs through the DSPS Uniform Dwelling Code (SPS 361); commercial/other via WDNR + local programs." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification \u2014 integrated with the wetland/waterway permits", agency: "WDNR", note: "WDNR issues \xA7401 certification; for wetlands it is delivered through the NR 103 Wetland Water Quality Certification / wetland permit, and for waterways through the Chapter 30 process." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (St. Paul District) \u2014 \xA7404; WDNR \u2014 strong state wetland program (NR 103) + Chapter 30 waterways", assumed: false, note: "WI has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE St. Paul District. BUT Wisconsin runs a STRONG independent state wetland program: an individual or general Wetland Water Quality Certification / wetland permit (ch. NR 103) is required for activities in wetlands INCLUDING NONFEDERAL (isolated) wetlands \u2014 so a state wetland permit can be needed where no federal \xA7404 applies (important post-Sackett). SEPARATELY, Chapter 30 (navigable waters) permits govern work in/near lakes and streams." },
    review: { act: "Wisconsin Environmental Policy Act (WEPA)", agency: "WDNR / the acting state agency", trigger: "WEPA applies to STATE AGENCY actions \u2014 including WDNR\u2019s issuance of its own permits \u2014 for which the agency may prepare an Environmental Assessment (EA) or EIS. It is not a separate private-applicant filing, but it can shape and lengthen the DNR permit decisions a project depends on." },
    air: { program: "WDNR Air Management permits; fugitive-dust / open-burning rules", agency: "WDNR Air Management Program", when: "Stationary sources with emissions need WDNR air permits; routine construction dust is handled via the erosion-control plan / local rules." },
    stateSpecific: [
      { name: "Chapter 30 Waterway / Navigable Waters Permit", agency: "WDNR Waterways", portal: "https://dnr.wisconsin.gov/topic/Waterways/Permits/PermitProcess.html", when: "Required for work in or affecting navigable waters \u2014 structures/deposits below the ordinary high-water mark, dredging, culverts, bank work, and artificial water bodies within 500 ft of (or connecting to) a navigable waterway. Individual or general permits; very commonly triggered by site work near lakes/streams." },
      { name: "Wetland Individual/General Water Quality Certification (NR 103)", agency: "WDNR", portal: "https://dnr.wisconsin.gov/topic/Wetlands/permits", when: "Required to discharge dredged/fill material or otherwise impact a wetland \u2014 including nonfederal wetlands \u2014 under Wisconsin\u2019s state wetland program. An individual WQC is required for nonfederal wetlands; general permits cover defined low-impact activities." }
    ],
    species: { agency: "WDNR \u2014 Natural Heritage Inventory / Endangered Resources Review; USFWS for federal ESA", note: "A WDNR Endangered Resources Review (NHI database screen) is a standard step for state-listed species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "WDNR \u2014 riparian + public-trust doctrine for navigable waters; High Capacity Well approval", note: "Wisconsin is riparian with a strong PUBLIC-TRUST doctrine over navigable waters (basis for Chapter 30). Groundwater: a High Capacity Well approval from WDNR is required for wells able to withdraw >100,000 gallons/day (aggregated per property)." },
    damSafety: { agency: "WDNR \u2014 Dam Safety Program (Wis. Stat. ch. 31)", threshold: "Construction, modification, or abandonment of a dam requires WDNR approval under ch. 31 (the 1917 Water Power Law). Dams are size/hazard-classified for design and inspection; larger structures (and any on navigable waters) face the strictest review. (Confirm exact height/storage cutoffs with WDNR per project \u2014 treat numeric thresholds as unverified.)" },
    summary: "Wisconsin runs its delegated NPDES program (WPDES) through WDNR: construction stormwater is the NR 216 Construction Site Storm Water General Permit (\u22651 acre), requiring BOTH an Erosion & Sediment Control Plan and a post-construction Storm Water Management Plan (NR 151). WI has not assumed \xA7404 (USACE St. Paul) but runs a STRONG independent state wetland program \u2014 an NR 103 Wetland Water Quality Certification is required for wetland impacts including NONFEDERAL/isolated wetlands (a state permit can apply where no federal \xA7404 does). Chapter 30 navigable-waters permits separately govern work in/near lakes and streams (rooted in Wisconsin\u2019s public-trust doctrine). WEPA review attaches to WDNR\u2019s own permit actions. Species = WDNR Endangered Resources Review + USFWS; water = riparian + High Capacity Well approval (>100k gpd); dam safety = WDNR ch. 31.",
    sources: ["https://dnr.wisconsin.gov/topic/Stormwater/construction", "https://dnr.wisconsin.gov/topic/Waterways/Permits/PermitProcess.html", "https://dnr.wisconsin.gov/topic/Wetlands/permits", "https://dnr.wisconsin.gov/topic/dams/regulations.html", "https://dnr.wisconsin.gov/topic/Wells/HighCap"]
  },
  MD: {
    stormwater: { program: "NPDES General Permit for Stormwater Discharges Associated with Construction Activity", number: "20-CP (current general permit)", agency: "Maryland Dept of the Environment (MDE) \u2014 Water & Science Administration", portal: "https://mde.maryland.gov/programs/water/wwp/pages/gp_construction.aspx", threshold: "\u22651 acre of earth disturbance (or part of a larger common plan \u22651 ac). NPDES coverage (Permit 20-CP) is TIED to an approved Erosion & Sediment Control plan + Stormwater Management plan (below); the local Soil Conservation District reviews the E&SC plan. Most of the substantive review is the E&SC/SWM approval, not a standalone SWPPP." },
    esc: { program: "Maryland Erosion & Sediment Control law + Stormwater Management Act of 2007 (Environmental Site Design)", agency: "MDE + local Soil Conservation Districts (E&SC plan review) and local SWM authorities", note: "DISTINCTIVE thresholds & standard: an approved E&SC plan is required for earth disturbance \u22655,000 sq ft OR \u2265100 cubic yards of soil \u2014 reviewed/approved by the local SOIL CONSERVATION DISTRICT. SEPARATELY, the Stormwater Management Act of 2007 mandates Environmental Site Design (ESD) \u2014 small-scale/nonstructural practices \u2014 to the MAXIMUM EXTENT PRACTICABLE (MEP). ESD-to-MEP is a defining Maryland requirement that shapes site layout, not just end-of-pipe controls." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "MDE", note: "Issued in connection with a USACE \xA7404 authorization; in MD often coordinated with the state Nontidal Wetlands & Waterways permit." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Baltimore District) \u2014 \xA7404; MDE \u2014 Nontidal Wetlands & Waterways permit + Tidal Wetlands license/permit", assumed: false, note: "Maryland has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Baltimore District. BUT Maryland strongly regulates its OWN waters: an MDE Nontidal Wetlands & Waterways permit is required for impacts to nontidal wetlands, their 25-ft expanded buffer, the 100-yr floodplain, and streams; and a Tidal Wetlands license/permit governs work in tidal wetlands. So a wetland/stream project typically needs BOTH a state MDE permit and the Corps \xA7404 (often coordinated via a joint application)." },
    review: null,
    // Maryland has no broad state EIS act for private development (state-agency-action review is limited; private dev governed by E&SC/SWM + Critical Area + wetlands).
    air: { program: "MDE Air & Radiation Administration permits; fugitive-dust rules", agency: "MDE Air & Radiation Administration", when: "Stationary sources with emissions need MDE air permits; routine construction dust is handled via the E&SC plan / local rules." },
    stateSpecific: [
      { name: "Chesapeake & Atlantic Coastal Bays Critical Area", agency: "MD Critical Area Commission + local Critical Area programs", portal: "https://dnr.maryland.gov/criticalarea/pages/faqs.aspx", when: "The Critical Area is ALL LAND WITHIN 1,000 FEET of tidal waters and tidal wetlands. Within it, development is tightly controlled \u2014 a minimum 100-ft (often wider) vegetated BUFFER where development is largely prohibited, impervious-surface caps, and limits on land classified RCA/LDA/IDA. A major, frequently-controlling constraint for waterfront/eastern-MD and Bay-area sites." },
      { name: "Nontidal Wetlands & Waterways / Tidal Wetlands permit", agency: "MDE", portal: "https://mde.maryland.gov/programs/water/wetlandsandwaterways/pages/index.aspx", when: "Required to impact nontidal wetlands (+25-ft buffer), the 100-yr nontidal floodplain, or streams (Nontidal Wetlands & Waterways permit), or tidal wetlands (Tidal Wetlands license/permit). Usually coordinated with the Corps \xA7404." }
    ],
    species: { agency: "MD DNR \u2014 Wildlife & Heritage Service (state); USFWS for federal ESA", note: "DNR Wildlife & Heritage Service review (rare/threatened/endangered species & sensitive areas, often via a Natural Heritage data request) is a standard step; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "MDE \u2014 Water & Science Administration (Water Appropriation or Use Permit)", note: "Maryland is regulated-riparian: a Water Appropriation or Use Permit from MDE is generally required to withdraw water above a low threshold (uses over ~10,000 gallons/day; small domestic uses exempt). Catches larger water-supply, irrigation, and some dewatering uses." },
    damSafety: { agency: "MDE \u2014 Dam Safety Program (Water & Science Administration)", threshold: "MDE regulates the construction, repair, and removal of dams; a Small Pond / dam approval or a dam-safety permit applies depending on size and downstream hazard (small-pond approvals are commonly handled through the Soil Conservation District for agricultural ponds). Confirm exact height/storage cutoffs with MDE per project \u2014 treat numeric thresholds as unverified." },
    summary: "Maryland permits construction stormwater through MDE\u2019s NPDES General Permit 20-CP (\u22651 acre), but coverage is TIED to an approved Erosion & Sediment Control plan (required at just 5,000 sq ft or 100 cu yd, reviewed by the local Soil Conservation District) plus a Stormwater Management plan. The defining Maryland standard is the Stormwater Management Act of 2007: Environmental Site Design (ESD) to the Maximum Extent Practicable \u2014 small-scale/nonstructural practices that shape site layout. Maryland has not assumed \xA7404 (USACE Baltimore) but strongly regulates its own waters via the Nontidal Wetlands & Waterways permit and Tidal Wetlands license. The signature overlay is the Chesapeake & Atlantic Coastal Bays Critical Area \u2014 all land within 1,000 ft of tidal waters, with a \u2265100-ft buffer and impervious caps, often controlling Bay-area development. Species = DNR Wildlife & Heritage + USFWS; water = MDE Appropriation/Use Permit (low ~10k gpd threshold); dam safety = MDE.",
    sources: ["https://mde.maryland.gov/programs/water/wwp/pages/gp_construction.aspx", "https://mde.maryland.gov/programs/water/stormwatermanagementprogram/pages/erosionsedimentcontrol.aspx", "https://mde.maryland.gov/programs/water/stormwatermanagementprogram/pages/swm2007.aspx", "https://dnr.maryland.gov/criticalarea/pages/faqs.aspx"]
  },
  NJ: {
    stormwater: { program: "NJPDES Construction Activity Stormwater General Permit (5G3)", number: "5G3 (NJPDES construction general permit)", agency: "NJ Dept of Environmental Protection (NJDEP)", portal: "https://dep.nj.gov/njpdes-stormwater/industrial-stormwater-program/general-permits/5g3/", threshold: "\u22651 acre of disturbance (clearing/grading/excavation). NJ runs its own NJPDES program; the 5G3 general permit requires a Soil Erosion & Sediment Control (SESC) plan, and authorization is tied to SESC certification by the local Soil Conservation District (below)." },
    esc: { program: "NJ Soil Erosion & Sediment Control Act (N.J.S.A. 4:24-39 et seq., since 1976)", agency: "Local Soil Conservation Districts (certify SESC plans); State Soil Conservation Committee / NJ Dept of Agriculture", portal: "https://www.nj.gov/agriculture/divisions/anr/nrc/njerosion.shtml", note: "A certified SESC plan is required for essentially all non-agricultural construction disturbing MORE THAN 5,000 SQ FT \u2014 certified by the local Soil Conservation District, and a prerequisite tied to the 5G3 stormwater coverage. (Note: in NJ the E&SC program sits under the Dept of Agriculture / SCDs, distinct from NJDEP.)" },
    wqc401: { program: "Clean Water Act \xA7401 \u2014 integrated; NJ administers \xA7404 itself (see below)", agency: "NJDEP", note: "Because New Jersey ASSUMED the \xA7404 program, freshwater wetland water-quality review is folded into the NJDEP Freshwater Wetlands permit rather than being a separate gating \xA7401 step." },
    wetlands404: { agency: "NJ DEP \u2014 New Jersey is one of only TWO states (with MI) to have ASSUMED \xA7404 (effective 1994); USACE retains tidal waters / traditionally navigable waters", assumed: true, note: 'MAJOR DISTINCTION: New Jersey administers the \xA7404 freshwater dredge-and-fill program ITSELF under the Freshwater Wetlands Protection Act (FWPA) \u2014 assumed in 1993, effective 1994 (the second assumed state, with Michigan). The FWPA regulates ALL activities in freshwater wetlands AND in "transition areas" (upland buffers, up to 150 ft for exceptional-resource wetlands) \u2014 broader than the wetland line itself. USACE keeps tidal waters and traditionally navigable waters. So most freshwater wetland work in NJ is a STATE (NJDEP) permit, not a Corps permit.' },
    review: null,
    // New Jersey has no broad state EIS act for private development; the dense land-use permit stack (below) does the work instead.
    air: { program: "NJDEP Air Quality permits; fugitive-dust / nuisance rules", agency: "NJDEP Division of Air Quality", when: "Stationary sources with emissions need NJDEP air permits; routine construction dust is handled via the SESC plan / local rules." },
    stateSpecific: [
      { name: "Freshwater Wetlands permit + Transition Area waiver (FWPA)", agency: "NJDEP Division of Land Resource Protection", portal: "https://dep.nj.gov/wlm/lrp/", when: "Required for disturbance of freshwater wetlands OR their transition areas (buffers). Because NJ assumed \xA7404, this state permit replaces the Corps permit for most freshwater work \u2014 a single NJDEP Land Use review." },
      { name: "Flood Hazard Area Control Act (FHACA) permit + riparian zone", agency: "NJDEP (N.J.A.C. 7:13)", portal: "https://dep.nj.gov/wlm/lrp/flood-hazard-areas/", when: "Required for regulated activities in a flood hazard area or RIPARIAN ZONE (a 50/150/300-ft vegetated buffer along regulated waters depending on resource value). Described as the most stringent statewide flood-mitigation/stream-corridor standards in the U.S.; very commonly triggered near any stream." },
      { name: "CAFRA / Coastal (Waterfront Development, Coastal Wetlands) permit", agency: "NJDEP (Coastal Zone Management, N.J.A.C. 7:7)", portal: "https://dep.nj.gov/wlm/lrp/coastal-zone/", when: "Development in the coastal zone needs a Coastal Areas Facility Review Act (CAFRA) permit, plus Waterfront Development and Coastal Wetlands permits as applicable \u2014 permit-by-rule / general / individual tiers depending on size and location." },
      { name: "Highlands Preservation Area Approval + Pinelands Commission approval", agency: "NJ Highlands Council / NJDEP (Highlands Act); NJ Pinelands Commission", portal: "https://www.nj.gov/pinelands/", when: "Development in the ~400,000-acre Highlands Preservation Area (Highlands Water Protection & Planning Act, 2004) needs a Highlands Preservation Area Approval; development in the Pinelands National Reserve needs Pinelands Commission approval (filed with the Commission + municipality). Powerful regional overlays in north and south NJ respectively." }
    ],
    species: { agency: "NJDEP Natural Heritage Program + the Landscape Project (habitat mapping); USFWS for federal ESA", note: "NJ\u2019s Landscape Project habitat maps and Natural Heritage data drive threatened-endangered species review, which is integrated into NJDEP Land Use permits; federal ESA \xA77/\xA710 via USFWS where applicable." },
    waterRights: { agency: "NJDEP (regulated riparian; Water Allocation / Water Use registration)", note: "A NJDEP Water Allocation permit is required for diversions of 100,000 gallons/day or more (smaller uses register); a distinctive feature given NJ\u2019s dense water-supply planning." },
    damSafety: { agency: "NJDEP Dam Safety (Bureau of Dam Safety & Flood Control; N.J.A.C. 7:20)", threshold: "Dams are classified by size & downstream hazard (Class I high / II significant / III low / IV small) \u2014 construction, reconstruction, repair, or removal of a regulated dam requires an NJDEP Dam Safety permit and PE-designed plans. Larger detention impoundments can be captured." },
    summary: "New Jersey is the SECOND state (with Michigan) to have ASSUMED the federal \xA7404 program: under the Freshwater Wetlands Protection Act, NJDEP \u2014 not the Corps \u2014 permits freshwater wetland work, and the FWPA also regulates TRANSITION-AREA buffers around wetlands (USACE keeps tidal/navigable waters). Construction stormwater is the NJPDES 5G3 general permit (\u22651 acre), tied to a Soil Erosion & Sediment Control plan certified by the local Soil Conservation District (required above 5,000 sq ft; the E&SC program sits under the Dept of Agriculture/SCDs). New Jersey then layers an unusually dense permit STACK: the Flood Hazard Area Control Act (riparian-zone buffers \u2014 the strictest in the U.S.), CAFRA/coastal permits in the shore zone, and the Highlands and Pinelands regional overlays. No broad state EIS, but these programs collectively make NJ one of the most heavily permitted states. Species = NJDEP Natural Heritage / Landscape Project + USFWS; water = NJDEP Water Allocation (\u2265100k gpd); dam safety = NJDEP (Class I\u2013IV).",
    sources: ["https://dep.nj.gov/njpdes-stormwater/industrial-stormwater-program/general-permits/5g3/", "https://dep.nj.gov/wlm/lrp/flood-hazard-areas/", "https://dep.nj.gov/wlm/lrp/coastal-zone/", "https://www.nj.gov/pinelands/", "https://www.nj.gov/agriculture/divisions/anr/nrc/njerosion.shtml"]
  },
  CT: {
    stormwater: { program: "General Permit for the Discharge of Stormwater and Dewatering Wastewaters from Construction Activities", number: "CT DEEP Construction Stormwater GP", agency: "CT Dept of Energy & Environmental Protection (DEEP)", portal: "https://portal.ct.gov/DEEP/Water-Regulating-and-Discharges/Stormwater/Construction-Stormwater-GP", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Register with DEEP and prepare a Stormwater Pollution Control Plan (SWPCP). NOTE: 1\u20135 acre sites can be exempt from state registration if reviewed/approved by a qualifying LOCAL land-use commission program \u2014 local review substitutes for state coverage at the small end." },
    esc: { program: "CT Guidelines for Soil Erosion & Sediment Control (CGS \xA722a-325 et seq.)", agency: "Municipal land-use commissions (E&SC plan certification) + DEEP guidelines", note: "A soil erosion & sediment control plan (per the state Guidelines) is required and is generally reviewed/certified at the MUNICIPAL level for land disturbance above the local threshold (commonly >\xBD acre). Ties into the construction stormwater coverage." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "CT DEEP", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the state." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District) \u2014 \xA7404; MUNICIPAL Inland Wetlands & Watercourses Agencies \u2014 state inland wetlands; DEEP \u2014 tidal wetlands & coastal structures/dredging/fill", assumed: false, note: "CT has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District. The DISTINCTIVE CT layer: under the Inland Wetlands & Watercourses Act, EVERY municipality has its own Inland Wetlands & Watercourses Agency that permits regulated activities in inland wetlands/watercourses \u2014 and CT defines wetlands by SOIL TYPE (poorly drained, very poorly drained, alluvial, floodplain), not vegetation, so the regulated area can differ from the federal line. DEEP handles tidal wetlands and coastal structures/dredging/fill in the coastal boundary." },
    review: null,
    // Connecticut Environmental Policy Act (CEPA) applies to STATE-agency actions only, not private development.
    air: { program: "CT DEEP Bureau of Air Management permits; fugitive-dust rules", agency: "CT DEEP Bureau of Air Management", when: "Stationary sources with emissions need DEEP air permits; routine construction dust is handled via the SWPCP / local rules." },
    stateSpecific: [
      { name: "Municipal Inland Wetlands & Watercourses permit", agency: "Municipal Inland Wetlands & Watercourses Agency (state-mandated, locally administered)", portal: "https://portal.ct.gov/DEEP/Water/Inland-Wetlands/Inland-Wetlands-and-Watercourses", when: "Required to conduct a regulated activity in or near an inland wetland or watercourse (and its upland review area). Administered town-by-town; the SOIL-BASED wetland definition means a delineation by a soil scientist is often the first step on a CT site." },
      { name: "Coastal / tidal wetlands & structures-dredging-fill permits + flood management", agency: "CT DEEP (coastal boundary, Long Island Sound)", portal: "https://portal.ct.gov/DEEP/Water/Dams/Dams-Safety", when: "In the coastal boundary, DEEP permits tidal wetlands work and structures/dredging/fill; a flood-management certification applies to activities in/affecting floodplains for state/municipal projects." }
    ],
    species: { agency: "CT DEEP Natural Diversity Data Base (NDDB) review; USFWS for federal ESA", note: "An NDDB review (state-listed species & natural communities) is a standard early screen, often required for DEEP permits and many municipal approvals; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "CT DEEP \u2014 Water Diversion Program", note: "Riparian, but a Water Diversion permit from DEEP is required to withdraw surface or ground water exceeding 50,000 gallons in any 24-hour period (a relatively low threshold) \u2014 also triggered by activities that modify/alter surface waters." },
    damSafety: { agency: "CT DEEP Dam Safety (CGS \xA722a-401 et seq.)", threshold: "Dams are hazard-classified \u2014 Class C (high) / Class B (significant) / Class A (low) / others \u2014 based on downstream consequences of failure. Construction/repair/alteration of a regulated dam requires DEEP authorization (a Dam Safety permit or general permit), and Class B/C owners must file an Emergency Action Plan every two years." },
    summary: "Connecticut\u2019s construction stormwater is the DEEP Construction Stormwater General Permit (\u22651 acre; SWPCP) \u2014 but uniquely, 1\u20135 acre sites can rely on a qualifying LOCAL land-use review instead of state registration. The defining CT feature is the Inland Wetlands & Watercourses Act: EVERY municipality runs its own Inland Wetlands Agency, and CT defines wetlands by SOIL TYPE (not vegetation), so a soil-scientist delineation and a municipal wetlands permit are central to most CT sites (USACE handles \xA7404; CT has not assumed it). CEPA review is for state actions only. DEEP handles coastal/tidal wetlands and structures/dredging/fill. Species = DEEP NDDB review + USFWS; water = DEEP Water Diversion permit at a low >50,000 gpd/24-hr threshold; dam safety = DEEP, hazard-classified (Class A/B/C).",
    sources: ["https://portal.ct.gov/DEEP/Water-Regulating-and-Discharges/Stormwater/Construction-Stormwater-GP", "https://portal.ct.gov/DEEP/Water/Inland-Wetlands/Inland-Wetlands-and-Watercourses", "https://portal.ct.gov/DEEP/Water/Diversions/Water-Diversion-Permits", "https://portal.ct.gov/DEEP/Water/Dams/Dams-Safety"]
  },
  RI: {
    stormwater: { program: "RIPDES Construction General Permit (RIR100000)", number: "RIR100000 (RIPDES Construction GP)", agency: "RI Dept of Environmental Management (RIDEM) \u2014 Office of Water Resources", portal: "https://dem.ri.gov/environmental-protection-bureau/water-resources/permitting/stormwater-permitting/construction", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). A RI Registered PE must certify the Soil Erosion & Sediment Control plan and a SWPPP is required. EFFICIENCY: RIDEM uses ONE combined Office of Water Resources application covering Freshwater Wetlands, \xA7401 Water Quality Certification, Groundwater Discharge/UIC, and the RIPDES Construction GP." },
    esc: { program: "Soil Erosion & Sediment Control via the RIPDES CGP (PE-certified plan); RI Soil Erosion & Sediment Control Handbook", agency: "RIDEM + local (some municipal soil erosion ordinances)", note: "No standalone state E&SC permit separate from the RIPDES CGP \u2014 but a RI Registered PE must certify the E&SC plan for \u22651-acre projects per the state handbook. Some municipalities add local soil-erosion review." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "RIDEM Office of Water Resources", note: "Issued with a USACE \xA7404 authorization; in RI handled through the combined RIDEM OWR application alongside the Freshwater Wetlands permit." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District) \u2014 \xA7404; RIDEM \u2014 Freshwater Wetlands; CRMC \u2014 coastal", assumed: false, note: 'RI has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District. RIDEM runs a BROAD state Freshwater Wetlands program. NOTE (2022 rule overhaul): the old terms "perimeter wetland" and "riverbank wetland" are RETIRED; the rules now use Jurisdictional Area / Buffer Zone. Jurisdiction extends 200 ft outward from a river, stream, or drinking-water reservoir and 100 ft from other wetlands, with mapped Buffer Zones of 25\u2013200 ft. So RIDEM jurisdiction reaches well beyond the wetland edge.' },
    review: null,
    // Rhode Island has no broad state EIS act for private development.
    air: { program: "RIDEM Office of Air Resources permits; fugitive-dust rules", agency: "RIDEM Office of Air Resources", when: "Stationary sources with emissions need RIDEM air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "RIDEM Freshwater Wetlands permit (Jurisdictional Area / Buffer Zone)", agency: "RIDEM Office of Water Resources", portal: "https://dem.ri.gov/environmental-protection-bureau/water-resources/permitting/freshwater-wetlands", when: "Required to alter a freshwater wetland or its Jurisdictional Area (buffers up to 200 ft from rivers/streams/reservoirs, 100 ft from other wetlands, plus floodplains/areas subject to flooding). Post-2022 rules apply statewide. Submitted via the combined OWR application." },
      { name: "CRMC Assent (coastal zone)", agency: "RI Coastal Resources Management Council (CRMC)", portal: "https://www.crmc.ri.gov/", when: "A CRMC Assent is required for activities within the coastal zone \u2014 generally sites within 200 ft of coastal features/tidal waters (and certain activities affecting them). Assents are typically valid 3 years. This is the coastal analog to RIDEM\u2019s inland jurisdiction." }
    ],
    species: { agency: "RIDEM Natural Heritage / RI Natural History Survey; USFWS for federal ESA", note: "Natural Heritage data review for state species & rare habitat (often via RINHS); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "RI Water Resources Board + RIDEM (riparian; large-withdrawal registration)", note: "Rhode Island is riparian; large water withdrawals are registered/managed through the Water Resources Board and RIDEM. Generally less constraining than western prior-appropriation regimes." },
    damSafety: { agency: "RIDEM Dam Safety Program (Office of Compliance & Inspection)", threshold: "RIDEM inspects and regulates dams whose failure could cause loss of life or significant property damage (hazard-based: high/significant/low). Construction/alteration and a Dam Operation permit may be required; owners are responsible for safe condition. (Confirm exact size/hazard cutoffs with RIDEM per project.)" },
    summary: 'Rhode Island\u2019s construction stormwater is the RIPDES Construction General Permit (RIR100000; \u22651 acre; PE-certified E&SC plan + SWPPP), and RIDEM streamlines review with ONE combined Office of Water Resources application covering wetlands, \xA7401, GWD/UIC, and the CGP. RI has not assumed \xA7404 (USACE New England) but runs a BROAD freshwater wetlands program \u2014 and a 2022 rule overhaul replaced "perimeter/riverbank wetland" with a Jurisdictional Area extending 200 ft from rivers/streams/reservoirs and 100 ft from other wetlands (Buffer Zones 25\u2013200 ft), so jurisdiction reaches far beyond the wetland edge. Coastal work needs a CRMC Assent (generally within 200 ft of the coast). No broad state EIS. Species = RIDEM Natural Heritage/RINHS + USFWS; water = riparian (Water Resources Board); dam safety = RIDEM (hazard-based).',
    sources: ["https://dem.ri.gov/environmental-protection-bureau/water-resources/permitting/stormwater-permitting/construction", "https://dem.ri.gov/environmental-protection-bureau/water-resources/permitting/freshwater-wetlands", "https://www.crmc.ri.gov/", "https://dem.ri.gov/environmental-protection-bureau/compliance-and-inspection/compliance-programs/dam-safety"]
  },
  NH: {
    stormwater: { program: "FEDERAL EPA Construction General Permit (CGP) \u2014 New Hampshire is NOT an NPDES-delegated state", number: "U.S. EPA CGP (EPA Region 1)", agency: "U.S. EPA Region 1 (state stormwater/erosion handled by NHDES via the Alteration of Terrain permit)", portal: "https://www.des.nh.gov/land/land-development", threshold: "\u22651 acre of disturbance \u2192 coverage under the FEDERAL EPA CGP (file the NOI through EPA\u2019s NeT/CDX; EPA-compliant SWPPP). EPA \u2014 not NHDES \u2014 issues the NPDES permit. The substantive STATE stormwater/erosion review is the NHDES Alteration of Terrain (AoT) permit (below)." },
    esc: { program: "NHDES Alteration of Terrain (AoT) permit (RSA 485-A:17) \u2014 distinctive state terrain/stormwater/erosion permit", agency: "NH Dept of Environmental Services (NHDES) Land Resources Management", portal: "https://gc.nh.gov/rsa/html/l/485-A/485-A-17.htm", note: "DISTINCTIVE: an AoT permit is required for earth-moving that cumulatively (over a 10-year period) disturbs MORE THAN 100,000 SQ FT of terrain \u2014 OR more than 50,000 sq ft if any part is within the protected shoreland. It governs terrain alteration, stormwater management, and erosion control. (Note the cumulative 10-year accounting \u2014 phased projects can trip it.)" },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NHDES", note: "Issued in connection with a USACE \xA7404 authorization; coordinated with the NHDES Wetlands permit and the NH State Programmatic General Permit (NHSPGP)." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District, via the NH State Programmatic General Permit/NHSPGP) \u2014 \xA7404; NHDES \u2014 state Wetlands permit (RSA 482-A)", assumed: false, note: "NH has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District (most work uses the NHSPGP, with the Corps reviewing NHDES-permitted projects for federal jurisdiction). The state NHDES Wetlands permit (RSA 482-A) independently regulates dredge/fill/structures in wetlands, surface waters, tidal buffer zones, sand dunes, and areas adjacent to municipally-designated prime wetlands." },
    review: null,
    // New Hampshire has no broad state EIS act for private development.
    air: { program: "NHDES Air Resources Division permits; fugitive-dust rules", agency: "NHDES Air Resources Division", when: "Stationary sources with emissions need NHDES air permits; routine construction dust is handled via the AoT/SWPPP / local rules." },
    stateSpecific: [
      { name: "Alteration of Terrain (AoT) permit (RSA 485-A:17)", agency: "NHDES Land Resources Management", portal: "https://gc.nh.gov/rsa/html/l/485-A/485-A-17.htm", when: "The core NH land-development permit: >100,000 sq ft of disturbance (cumulative over 10 yrs), or >50,000 sq ft within the protected shoreland, or work on steep slopes. Functions as NH\u2019s state stormwater/erosion review on top of the federal EPA CGP." },
      { name: "Shoreland Water Quality Protection Act permit (RSA 483-B)", agency: "NHDES", portal: "https://www.des.nh.gov/protected-shoreland-faq", when: "Within the PROTECTED SHORELAND \u2014 250 ft from the reference line of public waters (fourth-order-and-higher streams, lakes/ponds \u226510 acres, tidal waters) \u2014 Minimum Shoreland Protection Standards apply and a Shoreland permit is required for most disturbance, vegetation removal, and impervious-surface limits. A common NH waterfront constraint." }
    ],
    species: { agency: "NH Natural Heritage Bureau + NH Fish & Game Dept (state); USFWS for federal ESA", note: "NH Natural Heritage Bureau data check (NHB DataCheck) for state-listed species & exemplary natural communities is a standard early step; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "NHDES (riparian; large groundwater withdrawal permit / water-use registration)", note: "New Hampshire is riparian; a Large Groundwater Withdrawal permit is required above statutory thresholds (~57,600 gallons/day) and larger users register water use with NHDES. Generally less constraining than western prior-appropriation regimes." },
    damSafety: { agency: "NHDES Dam Bureau (RSA 482)", threshold: "NHDES regulates the construction, reconstruction, repair, and removal of dams; jurisdiction is size/hazard-based (menace/significant/high-hazard classifications), and a Dam permit + PE-designed plans are required for regulated structures. (Confirm exact height/storage cutoffs with the Dam Bureau per project.)" },
    summary: "New Hampshire is NOT an NPDES-delegated state, so construction stormwater is the FEDERAL EPA Construction General Permit (EPA Region 1; NOI via NeT; \u22651 acre) \u2014 not a state permit. The substantive STATE review is the NHDES Alteration of Terrain (AoT) permit (RSA 485-A:17), required for disturbance over 100,000 sq ft (cumulative over 10 years) or 50,000 sq ft within the protected shoreland \u2014 NH\u2019s core land-development stormwater/erosion approval. NH has not assumed \xA7404 (USACE New England via the NHSPGP) but runs its own Wetlands permit program (RSA 482-A) covering wetlands, surface waters, tidal buffers, and dunes. The Shoreland Water Quality Protection Act (RSA 483-B) adds a 250-ft protected-shoreland permit along larger waters. No broad state EIS. Species = NH Natural Heritage Bureau + Fish & Game + USFWS; water = riparian + large-groundwater-withdrawal permit; dam safety = NHDES Dam Bureau.",
    sources: ["https://www.des.nh.gov/land/land-development", "https://gc.nh.gov/rsa/html/l/485-A/485-A-17.htm", "https://www.des.nh.gov/protected-shoreland-faq", "https://www.des.nh.gov/land/waterfront-development"]
  },
  VT: {
    stormwater: { program: "Construction General Permit (CGP) 3-9020 for Stormwater Runoff from Construction Sites", number: "3-9020", agency: "VT Dept of Environmental Conservation (DEC) \u2014 Stormwater Program (Agency of Natural Resources)", portal: "https://dec.vermont.gov/content/general-permit-3-9020-stormwater-runoff-construction-sites", threshold: "\u22651 acre of earth disturbance (or part of a common plan \u22651 ac). Apply via the ANR Online portal; the CGP covers Low Risk and Moderate Risk sites, while High Risk projects \u2014 including those concurrently disturbing >5 acres or exceeding a 14-day stabilization schedule \u2014 need an INDIVIDUAL permit. (Vermont also has separate operational stormwater permits for impervious-surface thresholds.)" },
    esc: { program: "Erosion prevention & sediment control via the 3-9020 CGP (risk-based: Low/Moderate/High)", agency: "VT DEC Stormwater Program", note: "No separate state E&SC permit \u2014 controls live in the 3-9020 CGP, which is risk-tiered. Vermont also imposes low impervious-area thresholds for its operational/state stormwater permits, so redevelopment can trigger stormwater review even below 1 acre." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "VT DEC", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the state." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District) \u2014 \xA7404; VT DEC Wetlands Program \u2014 Vermont Wetland Rules", assumed: false, note: "VT has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District. The state Vermont Wetland Rules independently regulate Class I and Class II wetlands AND their buffers: a 100-ft buffer for Class I wetlands and a 50-ft buffer for Class II (most VT wetlands are Class II). A state wetland permit is required to alter a significant wetland or its buffer \u2014 separate from \xA7404." },
    review: { act: "Act 250 \u2014 Vermont Land Use & Development Law (10 V.S.A. Ch. 151)", agency: "District Environmental Commissions (9 districts) / VT Natural Resources Board / Land Use Review Board", trigger: 'Act 250 review is required for "development" above jurisdictional thresholds: improvements on >10 acres (or >1 acre in towns WITHOUT permanent zoning & subdivision bylaws), commercial/industrial construction on >1 acre, housing of 10+ units, extraction of >100,000 cu ft of earth in 12 months, or any development above 2,500 ft elevation. A 10-criterion review (water, soils, traffic, aesthetics, etc.). The signature Vermont land-use gate \u2014 distinct from local zoning and from the stormwater/wetland permits.' },
    air: { program: "VT DEC Air Quality & Climate Division permits; fugitive-dust rules", agency: "VT DEC Air Quality & Climate Division", when: "Stationary sources with emissions need DEC air permits; routine construction dust is handled via the CGP / local rules." },
    stateSpecific: [
      { name: "Act 250 Land Use Permit", agency: "District Environmental Commission (Natural Resources Board / Land Use Review Board)", portal: "https://act250.vermont.gov/act250-program", when: "The defining VT review \u2014 required for development above the thresholds above (10 ac / 1 ac in unzoned towns / 10+ units / commercial-industrial >1 ac / >2,500 ft elevation). Evaluated against 10 statutory criteria; can attach significant conditions and is appealable." },
      { name: "Vermont Wetland permit + Lake/Stream Alteration permits", agency: "VT DEC", portal: "https://dec.vermont.gov/watershed/wetlands/jurisdictional-wetlands", when: "Wetland permit to alter a Class I/II wetland or its buffer (100/50 ft); Stream Alteration and Lake Encroachment permits for work in/near rivers, streams, and lakes." }
    ],
    species: { agency: "VT Fish & Wildlife Dept \u2014 Natural Heritage Inventory (NHI); USFWS for federal ESA", note: "A VT Natural Heritage Inventory data review for state threatened-endangered species & significant natural communities is a standard step (and an Act 250 criterion); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "VT DEC (riparian; water-withdrawal reporting)", note: "Vermont is riparian/reasonable-use; large water withdrawals are reported/registered with DEC. Generally one of the less water-constrained states for development." },
    damSafety: { agency: "VT DEC Dam Safety Program (10 V.S.A. Ch. 43)", threshold: 'A state permit (Dam Order) is required for the construction, alteration, or removal of a dam \u2014 including off-stream and "dug" ponds/lagoons \u2014 that impounds MORE THAN 500,000 cubic feet of liquid (incl. accumulated sediment) to the top of the non-overflow structure. Regulates non-power, non-federal dams.' },
    summary: "Vermont\u2019s construction stormwater is DEC\u2019s risk-tiered Construction General Permit 3-9020 (\u22651 acre; Low/Moderate Risk under the GP, High Risk or >5-ac concurrent disturbance \u2192 individual permit; apply via ANR Online), and VT\u2019s low impervious-area thresholds mean redevelopment can trigger stormwater review even below an acre. The signature Vermont layer is ACT 250 \u2014 a statewide land-use & development review by District Environmental Commissions against 10 criteria, triggered by thresholds like >10 acres, 10+ housing units, commercial/industrial >1 acre, unzoned-town >1 acre, or development above 2,500 ft elevation. VT has not assumed \xA7404 (USACE New England) but the Vermont Wetland Rules regulate Class I/II wetlands and their 100/50-ft buffers; Stream Alteration and Lake Encroachment permits cover waterway work. Species = VT Fish & Wildlife NHI + USFWS; water = riparian; dam safety = DEC (dams impounding >500,000 cu ft).",
    sources: ["https://dec.vermont.gov/content/general-permit-3-9020-stormwater-runoff-construction-sites", "https://act250.vermont.gov/act250-program", "https://dec.vermont.gov/watershed/wetlands/jurisdictional-wetlands", "https://dec.vermont.gov/water-investment/dam-safety"]
  },
  ME: {
    stormwater: { program: "Maine Construction General Permit (MCGP) + Stormwater Management Law (Chapter 500)", number: "MCGP (current permit effective Jan 14, 2025)", agency: "Maine Dept of Environmental Protection (DEP) \u2014 Bureau of Land & Water Quality", portal: "https://www.maine.gov/dep/land/stormwater/construction.html", threshold: '\u22651 acre of disturbance \u2192 MCGP (Maine runs the delegated MEPDES program). "Large Construction Activity" = \u22655 acres disturbed (added scrutiny). SEPARATELY, Maine\u2019s Stormwater Management Law / Chapter 500 sets stormwater standards for projects disturbing >1 acre (lower impervious thresholds apply in urban/sensitive watersheds).' },
    esc: { program: "Erosion & sediment control via the MCGP + Maine\u2019s basic Erosion & Sedimentation Control BMP standard", agency: "Maine DEP", note: "No standalone state E&SC permit \u2014 controls live in the MCGP. Maine also imposes a statewide basic-standard requirement to use erosion & sedimentation control BMPs for any activity, even below permit thresholds." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Maine DEP", note: "Issued in connection with a USACE \xA7404 authorization; commonly coordinated with the NRPA permit and the Maine State Programmatic General Permit (Maine SPGP)." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New England District, via the Maine State Programmatic General Permit) \u2014 \xA7404; Maine DEP \u2014 Natural Resources Protection Act (NRPA)", assumed: false, note: "ME has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE New England District (most projects use the Maine SPGP). The state NRPA is the key wetland/waterway permit: DEP permits activities IN, ON, OR OVER any protected natural resource \u2014 freshwater & coastal wetlands, great ponds, rivers/streams/brooks, coastal sand dunes, fragile mountain areas, significant wildlife habitat \u2014 and on land ADJACENT to great ponds, rivers/streams/brooks, and coastal wetlands." },
    review: { act: 'Site Location of Development Act ("Site Law", 38 M.R.S. \xA7481 et seq.)', agency: "Maine DEP (or a delegated municipality)", trigger: "DEP review of LARGE developments: generally projects creating MORE THAN 3 ACRES of new impervious area (buildings/parking) OR occupying MORE THAN 20 ACRES of land (e.g. subdivisions, golf courses, ski areas), plus certain structures and metallic mineral mining. A comprehensive site-impact review (stormwater, traffic, soils, wildlife, infrastructure) \u2014 the signature Maine large-project gate, distinct from the construction stormwater permit." },
    air: { program: "Maine DEP Bureau of Air Quality permits; fugitive-dust rules", agency: "Maine DEP Bureau of Air Quality", when: "Stationary sources with emissions need DEP air permits; routine construction dust is handled via the MCGP / local rules." },
    stateSpecific: [
      { name: 'Site Location of Development Act permit ("Site Law")', agency: "Maine DEP", portal: "https://www.maine.gov/dep/land/sitelaw/", when: "Required for large developments: >3 acres new impervious area, or >20 acres occupied, or qualifying subdivisions/structures. The defining Maine large-project review." },
      { name: "Natural Resources Protection Act (NRPA) permit", agency: "Maine DEP", portal: "https://www.maine.gov/dep/land/nrpa/", when: "Required for activities in/on/over protected natural resources (wetlands, great ponds, rivers/streams/brooks, coastal wetlands, sand dunes, significant wildlife habitat) or on adjacent land. A Permit-by-Rule track exists for many minor activities." }
    ],
    species: { agency: "Maine Dept of Inland Fisheries & Wildlife (MDIFW) + Maine Natural Areas Program (MNAP); USFWS for federal ESA", note: "MDIFW significant-wildlife-habitat review (folded into NRPA/Site Law) and MNAP rare-plants/natural-communities data are standard steps; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Maine DEP (riparian; large-withdrawal reporting)", note: "Maine is riparian/reasonable-use; large water withdrawals are reported/registered. Generally one of the less water-constrained states for development." },
    damSafety: { agency: "Maine Emergency Management Agency (MEMA) \u2014 Dam Safety (1989 statute); Maine DEP regulates dam construction/water-level via NRPA & hydro", threshold: "NOTE: Maine\u2019s dam-safety statute is administered by the Maine EMERGENCY MANAGEMENT AGENCY (MEMA), not DEP \u2014 it focuses on dams posing a risk of loss of life or substantial property damage (hazard-based). DEP separately regulates dam construction/alteration and water levels through NRPA and hydropower authorities. (Confirm size/hazard cutoffs with MEMA per project.)" },
    summary: 'Maine runs the delegated MEPDES program: construction stormwater is the Maine Construction General Permit (MCGP, current permit eff. Jan 14, 2025; \u22651 acre, with "Large Construction" \u22655 acres), and the separate Stormwater Management Law / Chapter 500 sets stormwater standards for >1-acre projects (lower impervious thresholds in sensitive watersheds). Two distinctive Maine programs dominate: (1) the Site Location of Development Act ("Site Law") \u2014 DEP review of large developments (>3 acres new impervious or >20 acres occupied); and (2) the Natural Resources Protection Act (NRPA) \u2014 DEP permits for work in or adjacent to protected resources (wetlands, great ponds, streams, coastal areas, significant wildlife habitat). ME has not assumed \xA7404 (USACE New England via the Maine SPGP). Notably, dam safety is administered by the Maine EMERGENCY MANAGEMENT AGENCY, not DEP. Species = MDIFW + Maine Natural Areas Program + USFWS; water = riparian.',
    sources: ["https://www.maine.gov/dep/land/stormwater/construction.html", "https://www.maine.gov/dep/land/sitelaw/", "https://www.maine.gov/dep/land/nrpa/", "https://www.maine.gov/dep/land/dams-hydro/documents/ip-dams.html"]
  },
  DE: {
    stormwater: { program: "Delaware Sediment & Stormwater Program \u2014 approved Sediment & Stormwater Management plan (+ NPDES construction coverage)", number: "Sediment & Stormwater plan (7 DE Admin. Code 5101); NPDES construction GP", agency: "DE Dept of Natural Resources & Environmental Control (DNREC) \u2014 Division of Watershed Stewardship", portal: "https://dnrec.delaware.gov/watershed-stewardship/sediment-stormwater/", threshold: "An approved Sediment & Stormwater Management plan is required for land disturbance >5,000 SQ FT \u2014 well below the 1-acre federal stormwater trigger. Plans are reviewed by DNREC or by delegated agencies: Certified Construction Reviewers (CCRs), counties, and conservation districts. (NPDES construction coverage applies at \u22651 acre on top of the state plan.)" },
    esc: { program: "Combined Sediment & Stormwater plan (DE Sediment & Stormwater Regulations, 7 DE Admin. Code 5101)", agency: "DNREC Division of Watershed Stewardship + delegated agencies (CCRs, counties, conservation districts)", note: "Delaware combines sediment control and stormwater management into one plan at the >5,000 sq ft threshold. Much of the review is DELEGATED to Certified Construction Reviewers and the counties/conservation districts." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "DNREC", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Delaware." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Philadelphia District) \u2014 \xA7404 + NONTIDAL wetlands; DNREC \u2014 TIDAL wetlands & Subaqueous Lands", assumed: false, note: "DE has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Philadelphia District, which is the main regulator of NONTIDAL wetlands in Delaware. The state DNREC piece is strongest in TIDAL areas: a Wetlands (tidal) permit and a Subaqueous Lands permit are required for dredging/filling/construction/bulkheading in tidal wetlands and on state-owned subaqueous lands (below mean low water)." },
    review: null,
    // Delaware has no broad state EIS act for private development (the Coastal Zone Act is an industrial-siting program, see stateSpecific).
    air: { program: "DNREC Division of Air Quality permits; fugitive-dust rules", agency: "DNREC Division of Air Quality", when: "Stationary sources with emissions need DNREC air permits; routine construction dust is handled via the Sediment & Stormwater plan / local rules." },
    stateSpecific: [
      { name: "Coastal Zone Act permit (industrial siting)", agency: "DNREC Coastal Zone Act Program", portal: "https://dnrec.delaware.gov/coastal-zone-act/", when: "DISTINCTIVE DELAWARE LAW (1971): NEW HEAVY INDUSTRY is PROHIBITED in the coastal zone (oil refineries, paper mills, incinerators, steel plants, LNG terminals, etc.), and other manufacturing requires a Coastal Zone Act permit. Matters for industrial/energy development along the Delaware River/Bay corridor \u2014 not typical for ordinary site-civil, but a hard stop for heavy industry." },
      { name: "Tidal Wetlands + Subaqueous Lands permit", agency: "DNREC Wetlands & Subaqueous Lands Section", portal: "https://dnrec.delaware.gov/water/wetlands/permits/", when: "Required for dredging, filling, construction, bulkheading, or excavation in state-regulated tidal wetlands or on public subaqueous lands (tidal lands below mean low water). The core DNREC water-resource permit for waterfront/tidal sites." }
    ],
    species: { agency: "DNREC Natural Heritage & Endangered Species Program; USFWS for federal ESA", note: "DNREC Natural Heritage data review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "DNREC \u2014 Water Allocation (7 DE Admin. Code 7303)", note: "Delaware is riparian; a Water Allocation permit is required for MAJOR water withdrawals, but is NOT needed for minor surface-water withdrawals under 50,000 gallons/day. Catches larger water-supply, irrigation, and industrial uses." },
    damSafety: { agency: "DNREC (limited dam-safety regulation; Delaware has very few jurisdictional dams)", threshold: "Delaware has relatively few regulated dams given its flat, low-relief terrain; dam-related work is addressed through DNREC (and the Sediment & Stormwater / Subaqueous Lands programs for impoundments). Confirm any specific structure with DNREC \u2014 treat thresholds as unverified." },
    summary: "Delaware regulates construction earth disturbance at a LOW threshold: an approved Sediment & Stormwater Management plan is required above just 5,000 sq ft (well below the 1-acre federal trigger), reviewed by DNREC or by delegated Certified Construction Reviewers, counties, and conservation districts. DE has not assumed \xA7404 (USACE Philadelphia handles nontidal wetlands), but DNREC strongly regulates TIDAL wetlands and Subaqueous Lands (dredge/fill/bulkhead below mean low water). The distinctive Delaware law is the Coastal Zone Act (1971), which BANS new heavy industry in the coastal zone and permits other manufacturing \u2014 a hard constraint for industrial/energy projects along the Delaware River/Bay. No broad state EIS. Species = DNREC Natural Heritage + USFWS; water = DNREC Water Allocation permit for major withdrawals (>50,000 gpd surface); dam safety is minimal given the terrain.",
    sources: ["https://dnrec.delaware.gov/watershed-stewardship/sediment-stormwater/", "https://dnrec.delaware.gov/coastal-zone-act/", "https://dnrec.delaware.gov/water/wetlands/permits/", "https://dnrec.delaware.gov/water/commercial-government/water-allocation/permitting/"]
  },
  WV: {
    stormwater: { program: "WV/NPDES Construction Stormwater General Permit", number: "WV0115924 (current permit eff. Apr 6, 2024 \u2013 Apr 5, 2029)", agency: "WV Dept of Environmental Protection (WVDEP) \u2014 Division of Water & Waste Management", portal: "https://dep.wv.gov/wwe/programs/stormwater/csw/pages/home.aspx", threshold: '\u22651 acre of earth disturbance. File a Notice of Intent at least 15 days before commencing; a SWPPP is required. Projects \u22651 and <3 acres use a simpler "Minor Construction Activity" application (still with a SWPPP); \u22653 acres use the full NOI process.' },
    esc: { program: "Erosion & sediment control via the WV0115924 CGP SWPPP (no standalone state E&SC permit)", agency: "WVDEP + local governments", note: "No separate state E&SC permit for general land development \u2014 controls live in the CGP SWPPP. (Note: surface mining is separately and heavily regulated under SMCRA, but that is not general site-civil development.)" },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "WVDEP \u2014 Division of Water & Waste Management", portal: "https://dep.wv.gov/wwe/programs/pages/401certification.aspx", note: "Required for activities needing a federal \xA7404 permit; given WV\u2019s mountainous terrain, stream crossings/impacts are common and the \xA7401 certification (state) pairs with the Corps \xA7404 and PASPGP-type authorizations." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Huntington, Pittsburgh, Baltimore, Norfolk Districts span WV)", assumed: false, note: "WV has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (four districts cover the state). WVDEP issues the companion \xA7401 certification. WV does not run a broad standalone state wetlands-permit program beyond the \xA7401/stream-disturbance review \u2014 stream/wetland work is primarily a federal \xA7404 + state \xA7401 matter." },
    review: null,
    // West Virginia has no broad state environmental review act for private development.
    air: { program: "WVDEP Division of Air Quality permits; fugitive-dust rules", agency: "WVDEP Division of Air Quality", when: "Stationary sources with emissions need DAQ permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      // West Virginia is comparatively light on state-specific land-development overlays beyond the CGP + 401; stream-disturbance/401 is the main aquatic touchpoint, and dam safety below.
      { name: "Stream Activity / \xA7401 Water Quality Certification", agency: "WVDEP Division of Water & Waste Management", portal: "https://dep.wv.gov/wwe/programs/pages/401certification.aspx", when: "For any work affecting streams/waters of the state tied to a federal \xA7404 (very common in WV\u2019s steep terrain \u2014 culverts, crossings, fills). The \xA7401 certification is the state\u2019s primary aquatic-resource sign-off." }
    ],
    species: { agency: "WV Division of Natural Resources (WVDNR) + WV Natural Heritage Program; USFWS for federal ESA", note: "WVDNR/Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (e.g. Indiana/northern long-eared bats, freshwater mussels)." },
    waterRights: { agency: "WVDEP (riparian; Large Quantity User registration / water-use survey)", note: "West Virginia is a riparian/reasonable-use state with no appropriation permitting; large water users register and report under the state water-resources survey. Generally one of the least water-constrained states for development." },
    damSafety: { agency: "WVDEP Dam Safety Program (W. Va. Code \xA722-14; CSR 47-34)", threshold: "A jurisdictional dam is one that is \u226525 ft in height AND can impound \u226515 ac-ft, OR \u22656 ft in height AND can impound \u226550 ac-ft. Construction/alteration of a regulated dam requires a WVDEP Dam Safety permit and PE-designed plans; dams are hazard-classified. Larger detention/retention impoundments can be captured." },
    summary: "West Virginia\u2019s construction stormwater is the WV/NPDES General Permit WV0115924 (current 2024\u20132029; \u22651 acre; NOI 15 days ahead + SWPPP, with a simpler Minor Construction Activity track for 1\u2013<3 acres). WV is comparatively light on state-specific land-development overlays: no broad state environmental review act, and it has not assumed \xA7404 (USACE \u2014 four districts) so stream/wetland work is a federal \xA7404 + WVDEP \xA7401 matter (frequently triggered by crossings/culverts in steep terrain). There is no broad standalone state wetlands permit beyond \xA7401. Air = WVDEP DAQ; species = WVDNR + Natural Heritage + USFWS (watch listed bats/mussels); water = riparian with large-user registration; dam safety = WVDEP (\u226525 ft & \u226515 ac-ft, or \u22656 ft & \u226550 ac-ft). (Surface mining is separately regulated under SMCRA but is outside general site-civil development.)",
    sources: ["https://dep.wv.gov/wwe/programs/stormwater/csw/pages/home.aspx", "https://dep.wv.gov/wwe/programs/pages/401certification.aspx", "https://dep.wv.gov/WWE/ee/ds/"]
  },
  KY: {
    stormwater: { program: "KPDES Construction Stormwater General Permit", number: "KYR10", agency: "KY Energy & Environment Cabinet \u2014 Division of Water (DOW)", portal: "https://eec.ky.gov/Environmental-Protection/Water/PermitCert/KPDES/Pages/default.aspx", threshold: "\u22651 acre of disturbance (or part of a common plan \u22651 ac; <1 ac if DOW finds a water-quality risk). File an NOI with KY DOW; a BMP plan/SWPPP is required. IMPORTANT: KYR10 does NOT authorize construction within streams or wetlands \u2014 that needs a separate Floodplain/Stream Construction permit (below) plus the Corps \xA7404 / DOW \xA7401." },
    esc: { program: "Erosion prevention & sediment control via the KYR10 BMP plan/SWPPP (no standalone state E&SC permit)", agency: "KY DOW + local MS4s", note: "No separate state E&SC permit \u2014 controls live in the KYR10 BMP plan. MS4 communities add local stormwater requirements; KY has a voluntary KEPSC (Erosion Prevention & Sediment Control) training/certification." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "KY DOW", note: "Required for activities needing a federal \xA7404 permit; often combined with the state Floodplain/Stream Construction permit for in-stream work." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Louisville, Huntington, Nashville, Memphis Districts span KY)", assumed: false, note: "KY has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (four districts cover KY). KY DOW issues the companion \xA7401 certification. There is no broad standalone state wetlands-permit program beyond \xA7401; in-stream work is governed by the Floodplain/Stream Construction permit + \xA7404/\xA7401." },
    review: null,
    // Kentucky has no broad state environmental review act for private development.
    air: { program: "KY Division for Air Quality permits; fugitive-dust / open-burning rules", agency: "KY Division for Air Quality", when: "Stationary sources with emissions need DAQ permits; routine construction dust is handled via the BMP plan / local rules." },
    stateSpecific: [
      { name: "Floodplain / Stream Construction permit (KRS 151)", agency: "KY Division of Water \u2014 Floodplain Management", portal: "https://eec.ky.gov/Environmental-Protection/Water/FloodDrought/Pages/UnderstandYourFloodHazards.aspx", when: "DISTINCTIVE & BROAD: ANY type of development IN, ALONG, OR ACROSS a stream (or in a floodplain/floodway) requires a state Floodplain permit from DOW \u2014 residential/commercial structures, stream crossings, fill, stream alterations/relocations, excavation, grading, and small stream impoundments. Because KYR10 explicitly does NOT cover in-stream work, this is the key companion permit for any site touching a watercourse." }
    ],
    species: { agency: "KY Dept of Fish & Wildlife Resources + KY State Nature Preserves (Natural Heritage); USFWS for federal ESA", note: "KDFWR / Natural Heritage review for state species & habitat (KY\u2019s cave & aquatic fauna \u2014 bats, mussels, cavefish \u2014 are notable); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "KY Division of Water \u2014 Water Withdrawal permits (401 KAR 4:010)", note: "Kentucky requires a Water Withdrawal permit/authorization for withdrawals of \u226510,000 gallons/day of public water (streams, lakes, groundwater) \u2014 a relatively low threshold that catches larger water-supply, irrigation, and some construction dewatering uses (apply 4\u20136 months ahead)." },
    damSafety: { agency: "KY Division of Water \u2014 Dam Safety", threshold: "Dams are hazard-classified: Class C (high \u2014 failure may cause loss of life/serious damage), Class B (moderate \u2014 significant property damage, no loss of life envisioned), Class A (low \u2014 little additional damage). Construction/alteration of a regulated dam requires DOW approval and PE-designed plans, with design rigor scaled to hazard class." },
    summary: "Kentucky\u2019s construction stormwater is the KPDES KYR10 general permit (\u22651 acre; NOI + BMP plan/SWPPP to the Division of Water). KY is comparatively light on broad state overlays \u2014 no state environmental review act, not assumed \xA7404 (USACE, four districts), and no standalone state wetlands program beyond \xA7401. The distinctive and easily-missed KY requirement is the Floodplain/Stream Construction permit (KRS 151): ANY development in, along, or across a stream (or in a floodplain) needs a DOW floodplain permit, and KYR10 explicitly does NOT authorize in-stream work \u2014 so stream crossings, fills, and grading near watercourses trigger this separate permit plus the \xA7404/\xA7401. Air = KY DAQ; species = KDFWR + Natural Heritage + USFWS (watch cave/aquatic fauna); water = DOW Water Withdrawal permit at a low \u226510,000 gpd; dam safety = DOW (hazard Class A/B/C).",
    sources: ["https://eec.ky.gov/Environmental-Protection/Water/PermitCert/KPDES/Pages/default.aspx", "https://eec.ky.gov/Environmental-Protection/Water/FloodDrought/Pages/UnderstandYourFloodHazards.aspx", "https://eec.ky.gov/Environmental-Protection/Water/FloodDrought/Pages/DamSafety.aspx", "https://eec.ky.gov/Environmental-Protection/Water/Protection/Pages/WaterWithdrawal.aspx"]
  },
  IA: {
    stormwater: { program: "NPDES Storm Water General Permit No. 2 (Storm Water Discharge Associated with Construction Activities)", number: "General Permit No. 2 (GP2)", agency: "Iowa Dept of Natural Resources (Iowa DNR)", portal: "https://www.iowadnr.gov/environmental-protection/water-quality/stormwater-program/stormwater-permit-information", threshold: "\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). File a Notice of Intent with Iowa DNR and prepare a SWPPP." },
    esc: { program: "Erosion & sediment control via the GP2 SWPPP (no standalone state E&SC permit); local ordinances", agency: "Iowa DNR + local governments", note: "No separate state E&SC permit \u2014 controls live in the GP2 SWPPP (Iowa SUDAS provides standard E&SC specifications widely adopted by municipalities). Local communities add their own grading/erosion rules." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Iowa DNR", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Iowa." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Rock Island, Omaha, St. Paul, Kansas City Districts span IA)", assumed: false, note: "IA has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (four districts cover Iowa). Iowa DNR issues the \xA7401 certification. There is no broad standalone state wetlands-permit program; the state-specific aquatic permits are Sovereign Lands and Floodplain (below)." },
    review: null,
    // Iowa has no broad state environmental review act for private development.
    air: { program: "Iowa DNR Air Quality Bureau permits; fugitive-dust / open-burning rules", agency: "Iowa DNR Air Quality Bureau", when: "Stationary sources with emissions need DNR air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Flood Plain Development permit", agency: "Iowa DNR \u2014 Flood Plain Management", portal: "https://www.iowadnr.gov/environmental-protection/land-quality/flood-plain-management/flood-plain-dev-permits", when: "Required for construction/fill/structures in the floodplain or floodway of streams above DNR thresholds (channels draining larger areas). Apply via the DNR PERMT system; coordinate with local floodplain ordinances and FEMA." },
      { name: "Sovereign Lands Construction permit", agency: "Iowa DNR \u2014 Land Quality", portal: "https://www.iowadnr.gov/environmental-protection/land-quality/sovereign-lands-permits", when: "Required for any construction on, above, or under STATE-OWNED beds and waters (beds of navigable rivers, natural lakes, meandered streams). Processing 30\u2013160 days; permits valid 2 years. The distinctive Iowa aquatic-lands permit for work in/over public waterbodies." }
    ],
    species: { agency: "Iowa DNR + Iowa Natural Areas Inventory; USFWS for federal ESA", note: "Iowa DNR / Natural Areas Inventory review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Iowa DNR \u2014 Water Allocation & Use (Water Use permit)", note: "A Water Use permit is required for any withdrawal of \u226525,000 gallons/day (24-hour period); short-term/one-year uses (e.g. construction dewatering, well drilling, highway work) use a Registration of Minor Non-Recurring Use. A relatively low threshold that catches construction dewatering." },
    damSafety: { agency: "Iowa DNR \u2014 Dam Safety (Iowa Admin. Code Ch. 567-73)", threshold: "Iowa DNR regulates the construction, modification, and removal of dams under Ch. 73, with permitting and design requirements scaled by size and downstream hazard classification. (Exact height/storage cutoffs vary by hazard class \u2014 confirm with Iowa DNR per project; treat numeric thresholds as unverified.)" },
    summary: "Iowa\u2019s construction stormwater is the Iowa DNR NPDES Storm Water General Permit No. 2 (\u22651 acre; NOI + SWPPP; the widely-used SUDAS standards supply E&SC specs). Iowa is light on broad state overlays \u2014 no state environmental review act, not assumed \xA7404 (USACE, four districts), and no standalone state wetlands program. The two distinctive Iowa permits are the Flood Plain Development permit (construction in floodplains/floodways above DNR thresholds, via the PERMT system) and the Sovereign Lands Construction permit (any work on state-owned beds of navigable rivers, lakes, and meandered streams; 30\u2013160-day processing). Species = Iowa DNR + Natural Areas Inventory + USFWS; water = Iowa DNR Water Use permit at a low \u226525,000 gpd (catches dewatering); dam safety = Iowa DNR Ch. 73 (size/hazard-based).",
    sources: ["https://www.iowadnr.gov/environmental-protection/water-quality/stormwater-program/stormwater-permit-information", "https://www.iowadnr.gov/environmental-protection/land-quality/flood-plain-management/flood-plain-dev-permits", "https://www.iowadnr.gov/environmental-protection/land-quality/sovereign-lands-permits", "https://www.iowadnr.gov/environmental-protection/water-quality/water-supply-engineering/water-allocation-use"]
  },
  KS: {
    stormwater: { program: "NPDES Stormwater Runoff from Construction Activities General Permit", number: "KDHE Construction Stormwater GP", agency: "Kansas Dept of Health & Environment (KDHE) \u2014 Bureau of Water", portal: "https://www.kdhe.ks.gov/757/Construction-Stormwater", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Develop a SWPPP before applying, submit a Notice of Intent to KDHE, and file a Notice of Termination at final stabilization." },
    esc: { program: "Erosion & sediment control via the CGP SWPPP (no standalone state E&SC permit); local ordinances", agency: "KDHE + local governments", note: "No separate state E&SC permit \u2014 controls live in the CGP SWPPP. Local jurisdictions (Wichita, Kansas City metro, etc.) add their own grading/erosion requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "KDHE Bureau of Water", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Kansas." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Kansas City, Tulsa, Albuquerque Districts span KS)", assumed: false, note: "KS has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (Kansas City District covers most of KS). KDHE issues the \xA7401 certification. No broad standalone state wetlands-permit program; the state water-structure permits (stream/floodplain, dam safety) are administered by the Kansas Dept of Agriculture\u2019s Division of Water Resources." },
    review: null,
    // Kansas has no broad state environmental review act for private development.
    air: { program: "KDHE Bureau of Air permits; fugitive-dust / open-burning rules", agency: "KDHE Bureau of Air", when: "Stationary sources with emissions need KDHE air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Stream Obstruction / Floodplain permit (KDA Division of Water Resources)", agency: "Kansas Dept of Agriculture \u2014 Division of Water Resources (DWR), Chief Engineer", portal: "https://www.agriculture.ks.gov/divisions-programs/division-of-water-resources/water-structures/stream-and-floodplain-permits", when: "A DWR permit is required for stream obstructions, channel changes, levees, and certain construction in the floodplain/floodway of designated streams \u2014 the state water-structure approval, separate from the federal \xA7404." },
      { name: "Threatened & Endangered Species Action Permit", agency: "Kansas Dept of Wildlife & Parks (KDWP) \u2014 under the Kansas Nongame & Endangered Species Conservation Act", portal: "https://ksoutdoors.gov/Services/Threatened-and-Endangered-Wildlife/Threatened-and-Endangered-Species-Action-Permit", when: "A state Action Permit is required for activities affecting Kansas-listed threatened/endangered species or designated critical habitat; KDWP does an ecological review and may impose conditions (typically processed within ~30 days). A distinct STATE species permit (beyond federal ESA)." }
    ],
    species: { agency: "Kansas Dept of Wildlife & Parks (KDWP) + Kansas Natural Heritage Inventory; USFWS for federal ESA", note: "Kansas has its OWN species Action Permit (above) under the state Nongame & Endangered Species Conservation Act \u2014 an actual permit, not just consultation; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Kansas Dept of Agriculture \u2014 Division of Water Resources (DWR), Chief Engineer (Kansas Water Appropriation Act)", note: 'PRIOR-APPROPRIATION ("first in time, first in right") for surface and ground water, administered by the DWR Chief Engineer. A water right (appropriation permit) is required to divert/use water; SIGNIFICANT in western Kansas over the depleting Ogallala/High Plains Aquifer (Groundwater Management Districts, LEMAs). Securing water can gate large/agricultural/industrial development.' },
    damSafety: { agency: "Kansas Dept of Agriculture \u2014 Division of Water Resources, Dam Safety (Chief Engineer)", threshold: "The Chief Engineer regulates construction/operation/maintenance of any dam that is \u226525 ft in height, OR \u22656 ft in height with the ability to store \u226550 ac-ft from the auxiliary spillway. Dams are hazard-classified; a permit and PE-designed plans are required for jurisdictional structures." },
    summary: "Kansas\u2019 construction stormwater is the KDHE NPDES Construction General Permit (\u22651 acre; SWPPP + NOI + NOT). KS is light on broad state overlays \u2014 no state environmental review act, not assumed \xA7404 (USACE Kansas City), no standalone state wetlands program. Two state-specific points stand out: (1) WATER RIGHTS \u2014 Kansas is strict prior-appropriation, administered by the Dept of Agriculture\u2019s Division of Water Resources/Chief Engineer, and securing an appropriation is significant over the depleting Ogallala in western KS; and (2) a genuine state Threatened & Endangered Species ACTION PERMIT via KDWP (not just consultation). Stream-obstruction/floodplain and dam-safety permits are also DWR (Dept of Agriculture), not KDHE. Dam safety jurisdiction: \u226525 ft, or \u22656 ft with \u226550 ac-ft. Species = KDWP Action Permit + USFWS; air = KDHE.",
    sources: ["https://www.kdhe.ks.gov/757/Construction-Stormwater", "https://www.agriculture.ks.gov/divisions-programs/division-of-water-resources/water-appropriation/water-law-basics", "https://www.agriculture.ks.gov/divisions-programs/division-of-water-resources/water-structures/dam-safety-program/permit-requirements", "https://ksoutdoors.gov/Services/Threatened-and-Endangered-Wildlife/Threatened-and-Endangered-Species-Action-Permit"]
  },
  NE: {
    stormwater: { program: "NPDES Construction Stormwater General Permit", number: "NER210000", agency: "NE Dept of Water, Energy & Environment (DWEE) \u2014 formerly NDEE; Nebraska merged its environment/energy and natural-resources agencies into DWEE", portal: "https://dee.nebraska.gov/permitting/online-general-permit/construction-storm-water", threshold: "\u22651 acre of disturbance (or <1 ac if part of a larger common plan). Apply online via the state portal and prepare a SWPPP. (Note current permit number is NER210000.)" },
    esc: { program: "Erosion & sediment control via the NER210000 SWPPP (no standalone state E&SC permit); local programs", agency: "DWEE + local governments (e.g. Omaha/Lincoln, Papio-Missouri River watershed)", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Metro/MS4 communities and some watershed partnerships add local requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NE DWEE", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Nebraska." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha & Kansas City Districts)", assumed: false, note: "NE has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (Omaha District covers most of NE). DWEE issues the \xA7401 certification. No broad standalone state wetlands-permit program; note Nebraska\u2019s Rainwater Basin and Sandhills wetlands draw federal/USFWS attention." },
    review: null,
    // Nebraska has no broad state environmental review act for private development.
    air: { program: "NE DWEE Air Quality permits; fugitive-dust / open-burning rules", agency: "NE DWEE Air Quality Division", when: "Stationary sources with emissions need DWEE air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Natural Resources District (NRD) groundwater / well permit", agency: "One of Nebraska\u2019s 23 Natural Resources Districts (NRDs)", portal: "https://www.nrdnet.org/programs/water", when: "DISTINCTIVE NEBRASKA STRUCTURE: 23 locally-governed NRDs administer GROUNDWATER (well registration, well permits \u2014 generally needed for wells >50 gpm; allocations, chemigation, and in fully/over-appropriated areas, moratoriums on new wells) plus local flood-control and erosion programs. For any high-capacity/irrigation well or development relying on groundwater, the local NRD is a required early stop \u2014 a layer that exists in no other state." },
      { name: "Surface Water Appropriation permit (DWEE)", agency: "NE DWEE (formerly Dept of Natural Resources) \u2014 Surface Water", portal: "https://dnr.nebraska.gov/surface-water", when: 'A state permit is required to divert/store surface water (irrigation, industrial, municipal, storage, etc.); Nebraska surface water is prior-appropriation ("first in time, first in right") with a priority date per permit.' }
    ],
    species: { agency: "Nebraska Game & Parks Commission + Natural Heritage Program; USFWS for federal ESA", note: "NGPC consultation under the Nebraska Nongame & Endangered Species Conservation Act; federal ESA \xA77/\xA710 via USFWS (whooping crane, pallid sturgeon, and Platte River species are notable in NE)." },
    waterRights: { agency: "DUAL SYSTEM: NE DWEE (surface water, prior-appropriation) + the 23 NRDs (groundwater)", note: "Nebraska\u2019s signature water structure: SURFACE water is prior-appropriation administered by DWEE (state), while GROUNDWATER is managed LOCALLY by the 23 NRDs (registration, permits, allocations, moratoriums). Integrated management areas coordinate the two in stressed basins. This dual state/local split is unique to Nebraska." },
    damSafety: { agency: "NE DWEE \u2014 Dam Safety (Safety of Dams & Reservoirs Act)", threshold: "DWEE has jurisdiction over dams with a total height \u226525 ft OR an impounding capacity \u226550 ac-ft (at top of dam). Four hazard classes: High / Significant / Low / Minimal. A permit and PE-designed plans are required to construct/alter a jurisdictional dam." },
    summary: "Nebraska\u2019s construction stormwater is the NPDES Construction General Permit NER210000 (\u22651 acre; SWPPP), now administered by the new Dept of Water, Energy & Environment (DWEE), into which Nebraska merged its former environment/energy (NDEE) and natural-resources (DNR) agencies. NE has not assumed \xA7404 (USACE Omaha) and has no broad state wetlands program or state environmental review act. The signature Nebraska feature is its WATER STRUCTURE: a dual system where SURFACE water is prior-appropriation administered by the state (DWEE), while GROUNDWATER is managed LOCALLY by 23 Natural Resources Districts (NRDs) that issue well permits (typically for wells >50 gpm), set allocations, and can impose moratoriums in over-appropriated areas \u2014 so any groundwater-reliant or high-capacity-well project must engage the local NRD. Species = NGPC + USFWS; dam safety = DWEE (\u226525 ft or \u226550 ac-ft, four hazard classes).",
    sources: ["https://dee.nebraska.gov/permitting/online-general-permit/construction-storm-water", "https://www.nrdnet.org/programs/water", "https://dnr.nebraska.gov/surface-water", "https://dwee.nebraska.gov/dam-safety"]
  },
  OK: {
    stormwater: { program: "OPDES Construction Stormwater General Permit", number: "OKR10", agency: "Oklahoma Dept of Environmental Quality (DEQ) \u2014 Water Quality Division", portal: "https://oklahoma.gov/deq/permits/water-permits/stormwater-permitting/construction-stormwater.html", threshold: '\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). File a Notice of Intent with DEQ and prepare a SWPPP. ("OPDES" = Oklahoma Pollutant Discharge Elimination System \u2014 the state-delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the OKR10 SWPPP (no standalone state E&SC permit); local programs", agency: "Oklahoma DEQ + local governments (Oklahoma City, Tulsa MS4s)", note: "No separate state E&SC permit \u2014 controls live in the OKR10 SWPPP. Metro/MS4 communities add local stormwater/erosion requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Oklahoma DEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Oklahoma." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Tulsa & Little Rock Districts)", assumed: false, note: "OK has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (Tulsa District covers most of OK). Oklahoma DEQ issues the \xA7401 certification. No broad standalone state wetlands-permit program." },
    review: null,
    // Oklahoma has no broad state environmental review act for private development.
    air: { program: "Oklahoma DEQ Air Quality Division permits; fugitive-dust / open-burning rules", agency: "Oklahoma DEQ Air Quality Division", when: "Stationary sources with emissions need DEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Oklahoma Water Resources Board (OWRB) Water Use permit", agency: "Oklahoma Water Resources Board (OWRB)", portal: "https://oklahoma.gov/owrb/water-permitting.html", when: 'SURFACE ("stream") water is publicly owned and subject to APPROPRIATION \u2014 a permit from OWRB is required for all uses except domestic use and on-property capture of diffused surface water (the Grand River Basin is an exception). GROUNDWATER use also requires an OWRB permit except for domestic use. Securing a water permit can gate water-reliant development.' },
      { name: "Split NPDES jurisdiction (DEQ vs. EPA-retained)", agency: "DEQ (most), with EPA retaining authority over ag (Oklahoma Dept of Agriculture/ODAFF) and oil-&-gas (Oklahoma Corporation Commission)", portal: "https://www.deq.ok.gov/", when: "Note for OK: DEQ holds delegated NPDES/OPDES authority for general construction/industrial, but EPA RETAINS NPDES authority for agricultural production and for oil-&-gas E&P/pipelines regulated by the Corporation Commission. A site\u2019s sector determines whether DEQ or EPA is the permitting authority." }
    ],
    species: { agency: "Oklahoma Dept of Wildlife Conservation (ODWC) + Oklahoma Natural Heritage Inventory; USFWS for federal ESA", note: "ODWC / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (e.g. American burying beetle, lesser prairie-chicken in parts of OK)." },
    waterRights: { agency: "Oklahoma Water Resources Board (OWRB)", note: 'Surface ("stream") water is publicly owned and APPROPRIATED by OWRB (permit required for non-domestic use; Grand River Basin excepted); groundwater is subject to OWRB permitting (reasonable regulation, permit required except domestic). A single board (OWRB) handles both \u2014 distinct from states that split surface/ground administration.' },
    damSafety: { agency: "Oklahoma Water Resources Board (OWRB) \u2014 Dam Safety", threshold: "OWRB regulates all jurisdictionally-sized, non-federally-owned dams; jurisdiction is size/hazard-based (commonly \u226525 ft height or \u226550 ac-ft storage, with hazard-potential classification driving requirements). A permit and PE-designed plans are required to construct/alter a jurisdictional dam. (Confirm exact cutoffs with OWRB per project.)" },
    summary: "Oklahoma\u2019s construction stormwater is the OPDES Construction General Permit OKR10 (DEQ; \u22651 acre; NOI + SWPPP). A notable OK wrinkle is SPLIT NPDES jurisdiction: DEQ holds delegated authority for general construction/industrial, but EPA RETAINS authority over agricultural production and over oil-&-gas/pipeline discharges regulated by the Oklahoma Corporation Commission \u2014 so the site\u2019s sector dictates the permitting authority. OK has not assumed \xA7404 (USACE Tulsa) and has no broad state wetlands program or state environmental review act. The Oklahoma Water Resources Board (OWRB) is the single agency for BOTH surface-water appropriation and groundwater permitting AND dam safety \u2014 securing a water permit can gate water-reliant development. Species = ODWC + USFWS; air = DEQ; dam safety = OWRB (jurisdictionally-sized non-federal dams).",
    sources: ["https://oklahoma.gov/deq/permits/water-permits/stormwater-permitting/construction-stormwater.html", "https://oklahoma.gov/owrb/water-permitting.html", "https://oklahoma.gov/owrb/dam-safety.html", "https://www.deq.ok.gov/"]
  },
  AR: {
    stormwater: { program: "NPDES Construction Stormwater General Permit", number: "ARR150000", agency: "Arkansas Division of Environmental Quality (DEQ) \u2014 Office of Water Quality (under the Arkansas Dept of Energy & Environment)", portal: "https://adeq.state.ar.us/water/permits/npdes/stormwater/", threshold: "\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). File a Notice of Intent + SWPPP; coverage begins 10 business days after DEQ deems the NOI complete (sites <5 ac get a streamlined/automatic-coverage path)." },
    esc: { program: "Erosion & sediment control via the ARR150000 SWPPP (no standalone state E&SC permit); local programs", agency: "Arkansas DEQ + local governments", note: "No separate state E&SC permit \u2014 controls live in the ARR150000 SWPPP. Local jurisdictions (Little Rock, NW Arkansas) add their own grading/erosion requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Arkansas DEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Arkansas." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Little Rock, Memphis, Vicksburg, Tulsa Districts span AR)", assumed: false, note: "AR has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (Little Rock District covers most of AR). Arkansas DEQ issues the \xA7401 certification. No broad standalone state wetlands-permit program." },
    review: null,
    // Arkansas has no broad state environmental review act for private development.
    air: { program: "Arkansas DEQ Office of Air Quality permits; fugitive-dust / open-burning rules", agency: "Arkansas DEQ Office of Air Quality", when: "Stationary sources with emissions need DEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Surface-water diversion registration + dam safety (Natural Resources Division)", agency: "Arkansas Dept of Agriculture \u2014 Natural Resources Division (formerly the Arkansas Natural Resources Commission/ANRC)", portal: "https://agriculture.arkansas.gov/natural-resources/", when: "NOTE the reorg: water rights, dam safety, and floodplain management moved from the Arkansas Natural Resources Commission (ANRC) into the Dept of Agriculture\u2019s Natural Resources Division. Non-domestic surface-water diversions must be registered/reported, and dam construction/alteration requires Dam Safety approval \u2014 separate from DEQ." }
    ],
    species: { agency: "Arkansas Game & Fish Commission (AGFC) + Arkansas Natural Heritage Commission (ANHC); USFWS for federal ESA", note: "AGFC / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Arkansas Dept of Agriculture \u2014 Natural Resources Division (riparian + registration; excess-surface-water/non-riparian permits)", note: 'Arkansas is riparian, but the Natural Resources Division requires registration/reporting of non-domestic water diversions/withdrawals, and permits the use of "excess surface water" and certain non-riparian transfers. Generally less constraining than western prior-appropriation regimes.' },
    damSafety: { agency: "Arkansas Dept of Agriculture \u2014 Natural Resources Division, Dam Safety", threshold: "Dam Safety regulates jurisdictionally-sized non-federal dams (commonly \u226525 ft in height OR \u226550 ac-ft of storage, with hazard classification). Construction/alteration of a regulated dam requires approval and PE-designed plans. (Confirm exact cutoffs with the Natural Resources Division per project.)" },
    summary: "Arkansas\u2019 construction stormwater is the NPDES Construction General Permit ARR150000 (Arkansas DEQ, under the Dept of Energy & Environment; \u22651 acre; NOI + SWPPP; coverage 10 business days after a complete NOI). AR is light on broad state overlays \u2014 no state environmental review act, not assumed \xA7404 (USACE Little Rock), no standalone state wetlands program. NOTE a reorg: water rights, dam safety, and floodplain management now sit under the Arkansas Dept of Agriculture\u2019s Natural Resources Division (formerly the Arkansas Natural Resources Commission/ANRC) \u2014 so a water-diversion registration or dam-safety approval comes from Agriculture, not DEQ. Arkansas is riparian (registration/reporting of non-domestic withdrawals; excess-surface-water permits). Species = AGFC + Natural Heritage + USFWS; air = DEQ Office of Air Quality.",
    sources: ["https://adeq.state.ar.us/water/permits/npdes/stormwater/", "https://agriculture.arkansas.gov/natural-resources/", "https://ee.arkansas.gov/environment/"]
  },
  LA: {
    stormwater: { program: "LPDES Construction Stormwater General Permits \u2014 LAR100000 (large, \u22655 ac) + a small-construction GP (1\u2013<5 ac)", number: "LAR100000 (large construction, \u22655 acres); separate small-construction GP for 1\u2013<5 acres", agency: "Louisiana Dept of Environmental Quality (LDEQ) \u2014 Water Permits Division", portal: "https://www.deq.louisiana.gov/water-permits-division", threshold: 'Construction stormwater coverage applies at \u22651 acre, but Louisiana SPLITS it by size: LAR100000 covers LARGE construction (\u22655 acres or a common plan \u22655 ac); a separate general permit covers SMALL construction (1\u2013<5 ac). NOI + SWPPP via LDEQ; operators choose a 1\u20135-year coverage term and pre-pay annual maintenance fees. ("LPDES" = the Louisiana-delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the LPDES construction SWPPP (no standalone state E&SC permit); local/parish rules", agency: "LDEQ + local (parish/municipal)", note: "No separate state E&SC permit \u2014 controls live in the LPDES construction SWPPP. Parishes/municipalities (and levee/drainage districts) add local requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "LDEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Louisiana." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (New Orleans & Vicksburg Districts) \u2014 \xA7404; LDEQ \xA7401; LA DENR \u2014 Coastal Use Permit in the coastal zone", assumed: false, note: "LA has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE (New Orleans District), and given Louisiana\u2019s vast wetlands the federal \xA7404 is the dominant wetland regulator (no broad standalone state freshwater wetlands permit). In the COASTAL ZONE, the state Coastal Use Permit (below) adds a parallel state authorization for dredge/fill and development." },
    review: { act: 'Public-trust duty under the LA Constitution / Environmental Quality Act (the "IT decision" / Save Ourselves doctrine)', agency: "LDEQ (applied to its own permitting)", trigger: 'Louisiana has no CEQA/SEPA-style EIS for private development, but under the "IT" line of cases LDEQ has a constitutional PUBLIC-TRUST duty to weigh and minimize environmental costs against social/economic benefits when it issues permits \u2014 a substantive permitting standard/backdrop, not a separate applicant EIS filing.' },
    air: { program: "LDEQ Air Permits Division; fugitive-dust rules", agency: "LDEQ", when: "Stationary sources with emissions need LDEQ air permits; routine construction dust is handled via the SWPPP / local rules. (Louisiana\u2019s industrial corridor makes Title V/major-source air permitting prominent for industrial projects.)" },
    stateSpecific: [
      { name: "Coastal Use Permit (CUP)", agency: "LA Dept of Energy & Natural Resources (DENR) \u2014 Office of Coastal Management (formerly the Dept of Natural Resources/DNR), under the State & Local Coastal Resources Management Act of 1978", portal: "https://www.denr.louisiana.gov/page/applying-for-a-coastal-use-permit", when: 'DISTINCTIVE: a Coastal Use Permit is required for most development in the Louisiana COASTAL ZONE (the lower third of the state) \u2014 dredge/fill, bulkheads, shoreline work, and other development. Administered by DENR (note: Louisiana reorganized DNR into the Dept of Energy & Natural Resources). Local programs in approved parishes handle "uses of local concern."' },
      { name: "Groundwater Well Registration (Office of Conservation)", agency: "LA DENR \u2014 Office of Conservation, Ground Water Resources Program", portal: "https://denr.louisiana.gov/page/gwr-program-page", when: "New water wells must be registered with the Commissioner of Conservation; larger withdrawals are managed for aquifer sustainability (notably the Sparta and Chicot aquifers). Relevant to water-supply/industrial/irrigation development." }
    ],
    species: { agency: "LA Dept of Wildlife & Fisheries (LDWF) + Louisiana Natural Heritage Program; USFWS for federal ESA", note: "LDWF / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (Louisiana black bear history, coastal birds, Gulf sturgeon)." },
    waterRights: { agency: "LA DENR \u2014 Office of Conservation (groundwater) + surface-water management", note: "Louisiana is riparian/civil-law; groundwater wells are registered with the Office of Conservation and large withdrawals managed for sustainability. Surface-water use from running waters is generally available subject to state management; less of a hard gate than western prior-appropriation." },
    damSafety: { agency: "LA Dept of Transportation & Development (DOTD) \u2014 Dam Safety Program", threshold: "NOTE: Louisiana dam safety is administered by DOTD (not LDEQ/DENR). DOTD regulates the construction/modification of regulated dams to limit downstream hazard; an Application to Construct/Modify a Dam and PE-designed plans are required for jurisdictional structures. (Confirm size/hazard cutoffs with DOTD per project.)" },
    summary: 'Louisiana runs the delegated LPDES program through LDEQ: construction stormwater is split by size \u2014 LAR100000 for LARGE construction (\u22655 acres) and a separate small-construction general permit for 1\u2013<5 acres (NOI + SWPPP; 1\u20135-year coverage terms with pre-paid maintenance fees). Given Louisiana\u2019s enormous wetlands, the federal \xA7404 (USACE New Orleans) is the dominant wetland regulator and LA has not assumed it. The signature Louisiana layer is the COASTAL USE PERMIT \u2014 required for most development in the coastal zone under the State & Local Coastal Resources Management Act, administered by the new Dept of Energy & Natural Resources (DENR, formerly DNR). LDEQ also carries a constitutional public-trust ("IT decision") duty to weigh environmental costs in permitting. Groundwater wells register with DENR\u2019s Office of Conservation; species = LDWF + USFWS; and notably dam safety is administered by DOTD, not the environmental agency.',
    sources: ["https://www.deq.louisiana.gov/water-permits-division", "https://www.denr.louisiana.gov/page/applying-for-a-coastal-use-permit", "https://dotd.la.gov/about/office-of-project-delivery/engineering/public-works/dam-safety/", "https://denr.louisiana.gov/page/gwr-program-page"]
  },
  MS: {
    stormwater: { program: "NPDES Large Construction (\u22655 ac) + Small Construction (1\u2013<5 ac) Stormwater General Permits", number: "Large Construction GP / Small Construction GP", agency: "MS Dept of Environmental Quality (MDEQ) \u2014 Environmental Permits Division", portal: "https://www.mdeq.ms.gov/permits/environmental-permits-division/applications-forms/generalpermits/", threshold: "Coverage at \u22651 acre, split by size: Small Construction GP for 1\u2013<5 acres, Large Construction GP for \u22655 acres. File a Notice of Intent with MDEQ and prepare a SWPPP (per the MDEQ SWPPP Guidance Manual). A Coastal Wastewater Info Sheet is required for sites in Hancock, Harrison, Jackson, Pearl River, and Stone counties." },
    esc: { program: "Erosion & sediment control via the construction GP SWPPP / Erosion & Sediment Controls (no standalone state E&SC permit)", agency: "MDEQ + local governments", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. MDEQ\u2019s Erosion Control & Stormwater Manual sets BMP standards; local jurisdictions add their own grading rules." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "MDEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Mississippi." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Vicksburg, Mobile, Memphis Districts span MS) \u2014 \xA7404; MDEQ \xA7401; MS Dept of Marine Resources (MDMR) \u2014 coastal wetlands", assumed: false, note: "MS has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE. No broad standalone state freshwater wetlands program. IN THE COASTAL ZONE (Hancock, Harrison, Jackson counties), the MS Dept of Marine Resources (MDMR) \u2014 not MDEQ \u2014 is the point of contact for coastal wetlands permits (publicly-owned tidelands below mean high tide)." },
    review: null,
    // Mississippi has no broad state environmental review act for private development.
    air: { program: "MDEQ Air Division permits; fugitive-dust / open-burning rules", agency: "MDEQ Air Division", when: "Stationary sources with emissions need MDEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Coastal Wetlands / Coastal Program permit (MDMR)", agency: "MS Dept of Marine Resources (MDMR) \u2014 Mississippi Coastal Program", portal: "https://dmr.ms.gov/permitting/", when: "In the three COASTAL COUNTIES (Hancock, Harrison, Jackson), MDMR administers coastal wetlands and coastal-zone use permitting (tidelands, marshes, water-bottoms). The distinct coastal authority \u2014 separate from MDEQ \u2014 for waterfront/tidal development." },
      { name: "Water Use permit (MDEQ)", agency: "MDEQ \u2014 Water Availability & Use", portal: "https://www.mdeq.ms.gov/permits/water-availability-and-use/forms/", when: "Under Mississippi\u2019s Water Rights Act, all water is public property and an MDEQ Water Use permit is required to appropriate/use surface or ground water above statutory thresholds (with usage reporting) \u2014 more of a permit-based system than pure riparian." }
    ],
    species: { agency: "MS Dept of Wildlife, Fisheries & Parks (MDWFP) + Mississippi Natural Heritage Program; USFWS for federal ESA", note: "MDWFP / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (Gulf sturgeon, gopher tortoise, coastal birds)." },
    waterRights: { agency: "MDEQ \u2014 Water Availability & Use (Water Rights Act; permit/appropriation)", note: "Mississippi declares all water PUBLIC property under its Water Rights Act and runs a permit/appropriation system (with reporting) \u2014 a water-use permit from MDEQ is required above thresholds, distinguishing it from pure-riparian states." },
    damSafety: { agency: "MDEQ \u2014 Dam Safety Division (statewide)", threshold: "MDEQ regulates dams statewide, classified High / Significant / Low hazard; High- and Significant-hazard dams require PE inspections at set intervals. Construction/alteration of a regulated dam requires MDEQ approval and PE-designed plans (size + hazard based). (Confirm exact cutoffs with MDEQ per project.)" },
    summary: "Mississippi\u2019s construction stormwater is split by size \u2014 MDEQ\u2019s Small Construction GP (1\u2013<5 ac) and Large Construction GP (\u22655 ac), with a NOI + SWPPP and a Coastal Wastewater Info Sheet for the southern counties. MS has not assumed \xA7404 (USACE Vicksburg/Mobile) and has no broad state freshwater wetlands program. The distinctive coastal layer: in the three coastal counties (Hancock, Harrison, Jackson) the MS Dept of Marine Resources (MDMR) \u2014 not MDEQ \u2014 handles coastal wetlands/coastal-use permitting. Mississippi\u2019s Water Rights Act makes all water public and requires an MDEQ Water Use permit to appropriate above thresholds (more permit-based than pure riparian). No broad state EIS. Species = MDWFP + USFWS; dam safety = MDEQ (High/Significant/Low hazard).",
    sources: ["https://www.mdeq.ms.gov/permits/environmental-permits-division/applications-forms/generalpermits/", "https://dmr.ms.gov/permitting/", "https://www.mdeq.ms.gov/water/dam-safety/", "https://www.mdeq.ms.gov/permits/water-availability-and-use/forms/"]
  },
  AL: {
    stormwater: { program: "NPDES Construction Stormwater General Permit", number: "ALR100000", agency: "Alabama Dept of Environmental Management (ADEM)", portal: "https://adem.alabama.gov/water/npdes-programs/construction-general-permit", threshold: '\u22651 acre of disturbance (or <1 ac if part of a common plan \u22651 ac). Submit a Notice of Intent to ADEM and implement a Construction Best Management Practices Plan (CBMPP) certified by a Qualified Credentialed Professional (QCP). For "priority" sites (discharging to 303(d) turbidity/siltation-impaired waters, TMDL waters, Outstanding Alabama Water, or specially-designated waters) the CBMPP must be submitted to ADEM with the NOI.' },
    esc: { program: "Construction Best Management Practices Plan (CBMPP) under ALR100000 (no standalone state E&SC permit); QCP-certified", agency: "ADEM + local governments", note: "Alabama\u2019s distinctive twist: the erosion/sediment plan (CBMPP) must be prepared/certified by a Qualified Credentialed Professional (QCP), and priority-watershed sites must submit it to ADEM for review (not just keep it on site)." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "ADEM", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Alabama." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Mobile District)", assumed: false, note: "AL has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Mobile District. ADEM issues the \xA7401 certification. No broad standalone state freshwater wetlands program; coastal wetlands/water-bottoms are handled through ADEM\u2019s Coastal Program (below)." },
    review: null,
    // Alabama has no broad state environmental review act for private development.
    air: { program: "ADEM Air Division permits; Jefferson County Dept of Health runs a local air program (Birmingham)", agency: "ADEM Air Division; Jefferson County local air program", when: "Stationary sources with emissions need ADEM air permits; Jefferson County (Birmingham) is a delegated local air authority. Routine construction dust is handled via the CBMPP / local rules." },
    stateSpecific: [
      { name: "Alabama Coastal Area Management Program (ACAMP) permit", agency: "ADEM Coastal Section (Mobile/Baldwin counties)", portal: "https://adem.alabama.gov/coastal", when: "In the Alabama Coastal Area (Mobile & Baldwin counties), ADEM\u2019s Coastal Program reviews/permits beach & dune construction, developments/subdivisions >5 acres, dredging/filling of state water-bottoms and wetlands, groundwater wells \u226550 gpm, energy-facility siting, and other coastal-impact activities. The distinctive AL coastal-zone gate." },
      { name: "Office of Water Resources \u2014 Certificate of Use / Water Use registration", agency: "Alabama Dept of Economic & Community Affairs (ADECA) \u2014 Office of Water Resources (OWR)", portal: "https://adeca.alabama.gov/water-management/", when: "Capacity to withdraw \u2265100,000 gallons/day requires registration with OWR and a Certificate of Use under the Water Use Reporting Program. OWR also runs Alabama\u2019s Floodplain Management and drought programs." }
    ],
    species: { agency: "Alabama Dept of Conservation & Natural Resources (ADCNR) + Alabama Natural Heritage Program; USFWS for federal ESA", note: "Alabama is one of the most aquatically biodiverse states in the U.S. \u2014 freshwater mussels, snails, and fish drive heavy USFWS ESA involvement; ADCNR/Natural Heritage handle state review. Expect significant species scrutiny near streams." },
    waterRights: { agency: "Alabama Dept of Economic & Community Affairs \u2014 Office of Water Resources (riparian; Certificate of Use / Water Use Reporting)", note: "Alabama is riparian/reasonable-use with no appropriation permitting; the state control is the Water Use Reporting Program / Certificate of Use for withdrawals \u2265100,000 gpd. Generally one of the less water-constrained states." },
    damSafety: { agency: "Alabama Emergency Management Agency (AEMA) \u2014 newly-created Dam Safety Program (SB 284, 2023; SB 378 moved oversight to AEMA)", threshold: "NOTABLE: Alabama was historically the ONLY U.S. state with NO state dam-safety program. SB 284 (signed July 2023) established a program, with later legislation (SB 378) shifting oversight to AEMA \u2014 but participation/inspection is currently largely VOLUNTARY and the program is still standing up. Treat as evolving; for most projects there is no mandatory state dam permit yet (verify current status)." },
    summary: 'Alabama\u2019s construction stormwater is the ADEM NPDES permit ALR100000 (\u22651 acre; NOI + a Construction Best Management Practices Plan, or CBMPP, certified by a Qualified Credentialed Professional \u2014 and submitted to ADEM for "priority" impaired-watershed sites). AL has not assumed \xA7404 (USACE Mobile) and has no broad state freshwater wetlands program. Two AL-specific points: (1) the Alabama Coastal Area Management Program (ADEM) governs development in Mobile & Baldwin counties \u2014 beach/dune work, large subdivisions, dredge/fill, wells \u226550 gpm; and (2) DAM SAFETY \u2014 Alabama was long the only state without a dam-safety program, and the new one (SB 284, 2023; now under AEMA) is still standing up and largely voluntary. Water = ADECA Office of Water Resources (Certificate of Use \u2265100k gpd). Species scrutiny is high given Alabama\u2019s aquatic biodiversity (ADCNR + USFWS).',
    sources: ["https://adem.alabama.gov/water/npdes-programs/construction-general-permit", "https://adem.alabama.gov/coastal", "https://adeca.alabama.gov/water-management/", "https://damsafety.org/alabama"]
  },
  ND: {
    stormwater: { program: "NDPDES Construction Stormwater General Permit", number: "NDR10-0000", agency: "North Dakota Dept of Environmental Quality (NDDEQ)", portal: "https://deq.nd.gov/WQ/2_NDPDES_Permits/", threshold: '\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). File an NOI with NDDEQ and prepare a SWPPP. ("NDPDES" = the North Dakota-delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the NDR10-0000 SWPPP (no standalone state E&SC permit); local programs", agency: "NDDEQ + local governments", note: "No separate state E&SC permit \u2014 controls live in the NDR10-0000 SWPPP. Cities (Fargo, Bismarck) add local stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NDDEQ", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in North Dakota." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha & St. Paul Districts)", assumed: false, note: "ND has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE. No broad standalone state wetlands-permit program. REGIONALLY SIGNIFICANT: North Dakota\u2019s PRAIRIE POTHOLE wetlands (millions of small depressional wetlands across the eastern/central state) are heavily regulated by the federal \xA7404 program (and the federal Swampbuster/USDA rules for ag) \u2014 a frequent and complex constraint on land development and conversion." },
    review: null,
    // North Dakota has no broad state environmental review act for private development.
    air: { program: "NDDEQ Air Quality Division permits; fugitive-dust rules", agency: "NDDEQ Air Quality Division", when: "Stationary sources with emissions need NDDEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Water Appropriation (Water) permit", agency: "North Dakota Dept of Water Resources (DWR) \u2014 State Engineer (formerly the State Water Commission)", portal: "https://www.dwr.nd.gov/reg_approp/waterpermits/", when: "PRIOR-APPROPRIATION: a water permit from DWR is required before putting surface or ground water to beneficial use, except for domestic, livestock, fish/wildlife, and recreational uses under 12.5 acre-feet/year. Required for larger water-supply/irrigation/industrial development." },
      { name: "Sovereign Lands permit", agency: "North Dakota Dept of Water Resources (DWR) \u2014 State Engineer", portal: "https://www.dwr.nd.gov/reg_approp/waterpermits/", when: "A Sovereign Lands permit is required for construction or alteration on the beds and banks of navigable waters (e.g. the Missouri/Red Rivers, large lakes) held in trust by the state \u2014 separate from the federal \xA7404." }
    ],
    species: { agency: "ND Game & Fish Dept + ND Natural Heritage Inventory; USFWS for federal ESA", note: "NDGF / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (piping plover, whooping crane migration, Dakota skipper)." },
    waterRights: { agency: "North Dakota Dept of Water Resources (DWR) \u2014 State Engineer (prior appropriation)", note: "Prior-appropriation (NDCC Ch. 61): a DWR water permit is required to appropriate surface or ground water for beneficial use above the small-use/domestic exemptions (>12.5 ac-ft/yr). Securing water can gate larger development in the semi-arid west." },
    damSafety: { agency: "North Dakota Dept of Water Resources (DWR) \u2014 Dam Safety (NDCC \xA761-16.1-38)", threshold: "DWR reviews construction-permit applications for dams, holding ponds, lagoons, and other water-retention structures; dams are classified low / medium / high hazard. A construction permit and engineered design are required for jurisdictional structures. (Exact size cutoffs vary \u2014 confirm with DWR per project; treat numeric thresholds as unverified.)" },
    summary: "North Dakota\u2019s construction stormwater is the NDPDES NDR10-0000 general permit (NDDEQ; \u22651 acre; NOI + SWPPP). ND has not assumed \xA7404 (USACE Omaha/St. Paul) and has no broad state wetlands program \u2014 but the PRAIRIE POTHOLE wetlands that blanket eastern/central ND are heavily regulated by the federal \xA7404 (and USDA Swampbuster for ag), a major and complex development constraint. Water is PRIOR-APPROPRIATION: a Dept of Water Resources (DWR, formerly the State Water Commission) water permit is required to appropriate surface/ground water above small-use exemptions (>12.5 ac-ft/yr), and a Sovereign Lands permit covers work on navigable beds/banks. No broad state EIS. Species = ND Game & Fish + USFWS; dam safety = DWR (low/medium/high hazard).",
    sources: ["https://deq.nd.gov/WQ/2_NDPDES_Permits/", "https://www.dwr.nd.gov/reg_approp/waterpermits/", "https://www.swc.nd.gov/reg_approp/dam_safety/"]
  },
  SD: {
    stormwater: { program: "General Permit for Storm Water Discharges Associated with Construction Activities", number: "SD Construction Storm Water GP", agency: "SD Dept of Agriculture & Natural Resources (DANR) \u2014 Office of Water, Surface Water Quality (DANR formed April 19, 2021 from the Ag + DENR merger)", portal: "https://danr.sd.gov/OfficeOfWater/SurfaceWaterQuality/stormwater/StormWaterConstruction.aspx", threshold: "\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). Develop a SWPPP first, then submit a Notice of Intent at least 15 DAYS before construction. (Note: SD\u2019s environmental agency is now DANR, after the 2021 merger of the Dept of Agriculture and the Dept of Environment & Natural Resources/DENR.)" },
    esc: { program: "Erosion & sediment control via the Construction SWGP SWPPP (no standalone state E&SC permit); local programs", agency: "DANR + local governments", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Sioux Falls / Rapid City add local stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "SD DANR", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in South Dakota." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha District)", assumed: false, note: "SD has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Omaha District. DANR issues the \xA7401 certification. No broad standalone state wetlands-permit program; prairie-pothole wetlands in eastern SD are regulated through federal \xA7404 / USDA Swampbuster." },
    review: null,
    // South Dakota has no broad state environmental review act for private development.
    air: { program: "SD DANR Air Quality Program permits; fugitive-dust rules", agency: "SD DANR Air Quality Program", when: "Stationary sources with emissions need DANR air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Water Right (appropriation) permit", agency: "SD DANR \u2014 Water Rights Program (Chief Engineer)", portal: "https://danr.sd.gov/OfficeOfWater/WaterRights/default.aspx", when: "PRIOR-APPROPRIATION: a water-right permit from DANR is required to appropriate surface or ground water for beneficial use, except small domestic use (up to ~25,920 gallons/day or a peak 25 gpm). Required for larger water-supply/irrigation/industrial development." }
    ],
    species: { agency: "SD Game, Fish & Parks (GFP) + SD Natural Heritage Program; USFWS for federal ESA", note: "GFP / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (whooping crane migration, piping plover, American burying beetle)." },
    waterRights: { agency: "SD DANR \u2014 Water Rights Program (prior appropriation)", note: 'Prior-appropriation ("first in time, first in right"), administered by the DANR Chief Engineer; a permit is required to appropriate water above the domestic exemption (~25,920 gpd / 25 gpm). Significant for irrigation/industrial use in the semi-arid west.' },
    damSafety: { agency: "SD DANR \u2014 Water Rights Division, Safety of Dams Program", threshold: "A jurisdictional dam is one with crest height \u226525 ft AND storage \u226515 ac-ft, OR crest height >6 ft AND storage \u226550 ac-ft. Construction/alteration of a regulated dam requires DANR Water Rights approval and engineered design. Larger detention/retention impoundments can be captured." },
    summary: "South Dakota\u2019s construction stormwater is the DANR Construction Storm Water General Permit (\u22651 acre; SWPPP + NOI filed 15 days ahead). Note the agency: SD merged the Dept of Agriculture and the Dept of Environment & Natural Resources (DENR) into DANR in April 2021. SD has not assumed \xA7404 (USACE Omaha) and has no broad state wetlands program (eastern-SD prairie-pothole wetlands run through federal \xA7404 / Swampbuster). Water is PRIOR-APPROPRIATION via the DANR Water Rights Program \u2014 a permit is required to appropriate above the small domestic exemption (~25,920 gpd / 25 gpm). No broad state EIS. Species = SD Game, Fish & Parks + USFWS; dam safety = DANR Water Rights (\u226525 ft & \u226515 ac-ft, or >6 ft & \u226550 ac-ft).",
    sources: ["https://danr.sd.gov/OfficeOfWater/SurfaceWaterQuality/stormwater/StormWaterConstruction.aspx", "https://danr.sd.gov/OfficeOfWater/WaterRights/default.aspx", "https://danr.sd.gov/OfficeOfWater/WaterRights/Dams/DamSafety.aspx"]
  },
  MT: {
    stormwater: { program: "MPDES Construction Stormwater General Permit", number: "MTR100000", agency: "Montana Dept of Environmental Quality (DEQ)", portal: "https://deq.mt.gov/Permitting", threshold: '\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Apply for MTR100000 with a SWPPP; Montana requires a designated MT SWPPP Administrator AND MT SWPPP Preparer on the project. ("MPDES" = the Montana-delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the MTR100000 SWPPP (no standalone state E&SC permit); local programs", agency: "Montana DEQ + local governments", note: "No separate state E&SC permit \u2014 controls live in the SWPPP (with the required MT SWPPP Administrator/Preparer roles). Cities/counties add local grading/erosion rules." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification + the 318 short-term turbidity authorization", agency: "Montana DEQ (with FWP for 318)", note: "DEQ issues \xA7401 certification; the related 318 Authorization covers short-term turbidity from in-stream construction/restoration (joint DEQ/FWP). These accompany federal \xA7404 and the 310 permit." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha District) \u2014 \xA7404; LOCAL Conservation Districts \u2014 the 310 stream permit; DEQ/FWP \u2014 318 turbidity", assumed: false, note: 'MT has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Omaha District. DISTINCTIVE Montana stream layer: the "310 permit" under the Natural Streambed & Land Preservation Act is required for any PRIVATE/non-government construction that alters a PERENNIAL stream or its bed/banks \u2014 and it is administered by the LOCAL CONSERVATION DISTRICT (not the state). The 318 authorization (DEQ/FWP) covers short-term turbidity. So in-stream work in MT typically needs a 310 (Conservation District) + 318 + \xA7404/\xA7401.' },
    review: { act: "Montana Environmental Policy Act (MEPA)", agency: "The acting state agency (e.g. DEQ) \u2014 for its own actions/permits", trigger: "MEPA requires state agencies to do an interdisciplinary environmental review (EA or EIS) for state actions \u2014 including issuing certain permits \u2014 that may significantly affect Montana\u2019s human environment. It attaches to the STATE agency\u2019s decision (a backdrop to DEQ permitting), not as a separate private-applicant EIS filing. (MEPA\u2019s scope, incl. climate analysis, has been the subject of recent legislation/litigation \u2014 verify current state.)" },
    air: { program: "Montana DEQ Air Quality permits; fugitive-dust / open-burning rules", agency: "Montana DEQ Air Quality Bureau", when: "Stationary sources with emissions need DEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "310 Permit (Natural Streambed & Land Preservation Act)", agency: "Local Conservation District (administered locally; FWP technical role)", portal: "https://dnrc.mt.gov/licenses-and-permits/stream-permitting/", when: "Required for private/non-government construction that works in or alters a PERENNIAL stream (bed/banks, crossings, diversions, bank stabilization). Applied for through the LOCAL Conservation District \u2014 a uniquely Montana, locally-administered stream permit." },
      { name: "Water Right (appropriation) permit", agency: "Montana Dept of Natural Resources & Conservation (DNRC)", portal: "https://dnrc.mt.gov/Water-Resources/Water-Rights/", when: "PRIOR-APPROPRIATION (Montana Water Use Act): a DNRC permit/certificate is required to appropriate water; several basins are CLOSED to new surface-water appropriations, making water a real constraint for new development." }
    ],
    species: { agency: "Montana Fish, Wildlife & Parks (FWP) + Montana Natural Heritage Program; USFWS for federal ESA", note: "FWP / Natural Heritage review for state species & habitat (and FWP\u2019s role in 310/318 stream work); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (grizzly bear, bull trout, sage-grouse considerations)." },
    waterRights: { agency: "Montana DNRC \u2014 Water Rights (prior appropriation; Montana Water Use Act)", note: "Prior-appropriation administered by DNRC; new appropriations require a permit and several basins are CLOSED/highly restricted. Securing water can gate development, especially in western/closed-basin areas." },
    damSafety: { agency: "Montana DNRC \u2014 Dam Safety Program", threshold: "DNRC\u2019s dam-safety jurisdiction focuses on HIGH-HAZARD dams (those whose failure could cause loss of life) with storage at/above the statutory threshold (generally \u226550 ac-ft). Owners of regulated high-hazard dams need a Certificate of Approval / operating permit and engineered oversight. (Confirm exact thresholds with DNRC per project.)" },
    summary: 'Montana\u2019s construction stormwater is the MPDES MTR100000 general permit (DEQ; \u22651 acre; SWPPP with required MT SWPPP Administrator + Preparer). MT has not assumed \xA7404 (USACE Omaha). The signature Montana feature is the "310 permit" under the Natural Streambed & Land Preservation Act \u2014 required for private work that alters a PERENNIAL stream and administered by the LOCAL CONSERVATION DISTRICT (with a 318 short-term-turbidity authorization from DEQ/FWP for in-stream work) \u2014 so stream crossings/bank work in MT need a 310 + 318 + the Corps \xA7404/\xA7401. MEPA applies to state-agency actions/permits (an environmental-review backdrop, not an applicant EIS). Water is prior-appropriation via DNRC, with several CLOSED basins. Species = FWP + USFWS; dam safety = DNRC (high-hazard focus).',
    sources: ["https://deq.mt.gov/Permitting", "https://dnrc.mt.gov/licenses-and-permits/stream-permitting/", "https://dnrc.mt.gov/Water-Resources/Water-Rights/", "https://dnrc.mt.gov/Water-Resources/Dam-Safety/Rules-and-Regulations"]
  },
  ID: {
    stormwater: { program: "IPDES Construction Stormwater General Permit", number: "IDR100000", agency: "Idaho Dept of Environmental Quality (IDEQ)", portal: "https://www.deq.idaho.gov/permits/water-quality-permits-certifications/stormwater-permits/", threshold: "\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Obtain coverage under the IPDES Construction General Permit (IDR100000) with a SWPPP. NOTE: Idaho now runs its OWN delegated program \u2014 IPDES (Idaho Pollutant Discharge Elimination System) \u2014 phased in by IDEQ from July 2018 and completed July 2021 (it used to be the federal EPA permit)." },
    esc: { program: "Erosion & sediment control via the IDR100000 SWPPP (no standalone state E&SC permit); local programs", agency: "IDEQ + local governments", when: "No separate state E&SC permit \u2014 controls live in the SWPPP. Cities (Boise) add local stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Idaho DEQ", note: "Idaho now administers \xA7401 certification through IDEQ (post-IPDES delegation) for activities needing a federal \xA7404 permit." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Walla Walla & Sacramento Districts) \u2014 \xA7404; Idaho Dept of Water Resources \u2014 Stream Channel Alteration", assumed: false, note: "ID has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE. No broad standalone state wetlands-permit program. The state aquatic permit is the IDWR Stream Channel Alteration permit (below) for work that alters a natural stream channel \u2014 often filed jointly with the Corps." },
    review: null,
    // Idaho has no broad state environmental review act for private development.
    air: { program: "Idaho DEQ Air Quality permits; fugitive-dust / open-burning rules", agency: "Idaho DEQ Air Quality", when: "Stationary sources with emissions need IDEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Stream Channel Alteration permit (Stream Channel Protection Act)", agency: "Idaho Dept of Water Resources (IDWR)", portal: "https://idwr.idaho.gov/streams/", when: "Required before any work that obstructs, diminishes, alters, relocates, or changes the natural shape/flow of a stream channel \u2014 crossings, diversions, bank work, fills. Filed as a joint-agency application; commonly paired with the Corps \xA7404 and IDEQ \xA7401." },
      { name: "Water Right (appropriation) permit", agency: "Idaho Dept of Water Resources (IDWR)", portal: "https://idwr.idaho.gov/water-rights/overview/", when: "PRIOR-APPROPRIATION (Idaho Constitution Art. XV): a water right is established only by appropriation and beneficial use, and can be lost by non-use. The Snake River Plain aquifer and conjunctive surface/ground management make securing water a significant constraint for development." }
    ],
    species: { agency: "Idaho Dept of Fish & Game (IDFG) + Idaho Natural Heritage (Idaho Fish & Wildlife Information System); USFWS for federal ESA", note: "IDFG / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (salmon/steelhead, bull trout, sage-grouse)." },
    waterRights: { agency: "Idaho Dept of Water Resources (IDWR) \u2014 prior appropriation", note: "Prior-appropriation administered by IDWR; a water right is established by appropriation + beneficial use (and lost by non-use). Conjunctive management of the Snake River Plain aquifer and senior surface rights makes water a real development constraint in much of southern Idaho." },
    damSafety: { agency: "Idaho Dept of Water Resources (IDWR) \u2014 Safety of Dams (IDAPA 37.03.06)", threshold: "IDWR regulates dams \u226510 ft in height OR reservoirs \u226550 ac-ft in storage. Size classes: Large (\u226540 ft or >4,000 ac-ft), Intermediate (>20\u2013<40 ft or 100\u20134,000 ac-ft), Small (\u226420 ft and <100 ac-ft). Construction/enlargement of a regulated dam requires IDWR approval and engineered plans." },
    summary: "Idaho now runs its OWN delegated NPDES program \u2014 IPDES \u2014 administered by IDEQ (delegation completed July 2021); construction stormwater is the IPDES Construction General Permit IDR100000 (\u22651 acre; SWPPP). ID has not assumed \xA7404 (USACE Walla Walla/Sacramento) and has no broad state wetlands program; the state aquatic permit is the IDWR Stream Channel Alteration permit for work in natural stream channels (often joint with the Corps \xA7404 + IDEQ \xA7401). No broad state EIS. Water is PRIOR-APPROPRIATION via IDWR \u2014 water rights are established by appropriation/beneficial use, and conjunctive management of the Snake River Plain aquifer makes securing water a real constraint. Species = Idaho Fish & Game + USFWS (salmon/steelhead, bull trout); dam safety = IDWR (\u226510 ft or \u226550 ac-ft; Large/Intermediate/Small classes).",
    sources: ["https://www.deq.idaho.gov/permits/water-quality-permits-certifications/stormwater-permits/", "https://idwr.idaho.gov/streams/", "https://idwr.idaho.gov/water-rights/overview/", "https://adminrules.idaho.gov/rules/current/37/370306.pdf"]
  },
  WY: {
    stormwater: { program: "WYPDES Construction Stormwater General Permits \u2014 Large (\u22655 ac) + Small (1\u2013<5 ac)", number: "WYR100000 (large, \u22655 ac) / WYR10A000 (small, 1\u2013<5 ac)", agency: "Wyoming Dept of Environmental Quality (WDEQ) \u2014 Water Quality Division", portal: "https://deq.wyoming.gov/water-quality/wypdes/discharge-permitting/storm-water-permitting/large-and-small-construction-general-permit/", threshold: 'Coverage at \u22651 acre, split by size: Small Construction GP (WYR10A000) for 1\u2013<5 acres, Large Construction GP (WYR100000) for \u22655 acres. File an NOI with WDEQ and prepare a SWPPP. ("WYPDES" = the Wyoming-delegated NPDES program.)' },
    esc: { program: "Erosion & sediment control via the WYPDES construction GP SWPPP (no standalone state E&SC permit); local programs", agency: "WDEQ + local governments", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Cities (Cheyenne, Casper) add local stormwater requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "WDEQ Water Quality Division", note: "Issued in connection with a USACE \xA7404 authorization affecting waters of the U.S. in Wyoming." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Omaha District)", assumed: false, note: "WY has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Omaha District. WDEQ issues the \xA7401 certification. No broad standalone state wetlands-permit program." },
    review: { act: "No broad EIS for private dev \u2014 but the Wyoming Industrial Siting Act applies to LARGE industrial/energy facilities", agency: "WDEQ Industrial Siting Division / Industrial Siting Council", trigger: "Wyoming has no CEQA/SEPA-style EIS for ordinary private development. For MAJOR industrial facilities (estimated construction cost at/above an indexed threshold \u2014 historically $96M, now ~$231M) the Industrial Siting Act requires a permit: a socio-economic + environmental impact assessment before construction. Relevant to energy/industrial projects, not typical site-civil." },
    air: { program: "WDEQ Air Quality Division permits; fugitive-dust rules", agency: "WDEQ Air Quality Division", when: "Stationary sources with emissions need WDEQ air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Water Right (appropriation) permit", agency: "Wyoming State Engineer's Office (SEO)", portal: "https://seo.wyo.gov/ground-water", when: "PRIOR-APPROPRIATION: Wyoming does NOT recognize riparian rights \u2014 you must obtain a permit from the State Engineer BEFORE constructing any project that appropriates surface or ground water for beneficial use. A frequent gating step for water-reliant development." },
      { name: "Industrial Siting permit (large facilities)", agency: "WDEQ Industrial Siting Division", portal: "https://deq.wyoming.gov/industrial-siting-2/", when: "For major industrial/energy facilities above the indexed cost threshold (~$231M) \u2014 a state socio-economic/environmental review and permit before construction. Not triggered by ordinary land development." }
    ],
    species: { agency: "Wyoming Game & Fish Dept (WGFD) + Wyoming Natural Diversity Database (WYNDD); USFWS for federal ESA", note: "WGFD / WYNDD review for state species & habitat. SAGE-GROUSE Core Area policy is a notable Wyoming-specific constraint (executive-order density/disturbance caps in mapped core habitat); federal ESA \xA77/\xA710 via USFWS as applicable." },
    waterRights: { agency: "Wyoming State Engineer's Office (SEO) \u2014 prior appropriation", note: "Strict prior-appropriation; Wyoming does not recognize riparian rights, and a State Engineer permit must be obtained BEFORE constructing any water-appropriation project. Securing water is a real constraint in the arid basins." },
    damSafety: { agency: "Wyoming State Engineer's Office (SEO) \u2014 Safety of Dams", threshold: 'The State Engineer reviews/approves construction and rehabilitation of jurisdictional dams/reservoirs that meet minimum height and capacity criteria. "Special Application" reservoirs (dam <20 ft high AND capacity <20 ac-ft) are a reduced-review category \u2014 so jurisdictional dam-safety review generally attaches at \u226520 ft height or \u226520 ac-ft. PE-designed plans + SEO approval required.' },
    summary: "Wyoming\u2019s construction stormwater is split by size \u2014 the WYPDES Large Construction GP (WYR100000, \u22655 ac) and Small Construction GP (WYR10A000, 1\u2013<5 ac), via WDEQ with a SWPPP. WY has not assumed \xA7404 (USACE Omaha) and has no broad state wetlands program or general EIS. The dominant Wyoming constraint is WATER: strict prior-appropriation administered by the State Engineer\u2019s Office \u2014 Wyoming does NOT recognize riparian rights, and a water-right permit must be secured BEFORE constructing any appropriation project. For major industrial/energy facilities (\u2265~$231M), the Industrial Siting Act adds a socio-economic/environmental review. Species: Wyoming\u2019s SAGE-GROUSE Core Area policy is a notable disturbance constraint (WGFD/WYNDD + USFWS). Dam safety = State Engineer\u2019s Office (jurisdictional generally \u226520 ft or \u226520 ac-ft).",
    sources: ["https://deq.wyoming.gov/water-quality/wypdes/discharge-permitting/storm-water-permitting/large-and-small-construction-general-permit/", "https://seo.wyo.gov/ground-water", "https://deq.wyoming.gov/industrial-siting-2/", "https://seo.wyo.gov/surface-water/safety-of-dams"]
  },
  NM: {
    stormwater: { program: "FEDERAL EPA Construction General Permit (CGP) \u2014 New Mexico is NOT an NPDES-delegated state", number: "U.S. EPA CGP (EPA Region 6)", agency: "U.S. EPA Region 6 (state water quality / \xA7401 by the NM Environment Dept, NMED \u2014 Surface Water Quality Bureau)", portal: "https://www.env.nm.gov/surface-water-quality/npdes-permits-401-certification/", threshold: "\u22651 acre of disturbance \u2192 coverage under the FEDERAL EPA CGP (file the NOI through EPA\u2019s NeT/CDX; EPA-compliant SWPPP). EPA \u2014 not the state \u2014 issues the NPDES permit; NMED reviews federal permits and prepares the \xA7401 certification. NOTE: NM is actively pursuing delegation to run its OWN program (see wetlands404)." },
    esc: { program: "Erosion & sediment control via the federal EPA CGP SWPPP (no standalone state E&SC permit); local programs", agency: "U.S. EPA (CGP) + local governments", note: "No separate state E&SC permit \u2014 controls live in the federal EPA CGP SWPPP. Albuquerque/Bernalillo County and other localities add stormwater/dust requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "NM Environment Dept (NMED) \u2014 Surface Water Quality Bureau", note: "NMED prepares \xA7401 certifications for federal NPDES/\xA7404 permits to confirm compliance with NM water-quality standards \u2014 its primary current role since EPA runs NPDES." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Albuquerque District) \u2014 \xA7404; NMED \u2014 \xA7401 (and a proposed state program post-Sackett)", assumed: false, note: 'NM has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Albuquerque District. EVOLVING/IMPORTANT: post-Sackett, many NM arroyos and ephemeral washes fell OUT of federal WOTUS jurisdiction, and New Mexico is actively pursuing BOTH (a) delegation to run its own NPDES program AND (b) a NEW state surface-water permitting program (incl. dredge/fill into "surface waters of the state") under the NM Water Quality Act to fill the gap. Treat the state program as IN DEVELOPMENT / UNVERIFIED \u2014 confirm current status, as it could add a state permit where today only the (shrunken) federal \xA7404 applies.' },
    review: null,
    // New Mexico has no broad state environmental review act for private development.
    air: { program: "NMED Air Quality Bureau permits; Albuquerque\u2013Bernalillo County Air Quality runs its own program; fugitive-dust rules", agency: "NMED Air Quality Bureau; Albuquerque\u2013Bernalillo County Environmental Health Dept (local)", when: "Stationary sources with emissions need air permits; the Albuquerque/Bernalillo County metro has its OWN local air authority (incl. dust-control rules). Routine construction dust is otherwise handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "Water Right (appropriation) permit", agency: "NM Office of the State Engineer (OSE) / Interstate Stream Commission", portal: "https://www.ose.nm.gov/WR/", when: "PRIOR-APPROPRIATION: all ground and surface water in NM belongs to the public and is subject to appropriation; an OSE water-right permit is required to appropriate/transfer water. With many fully-appropriated basins (Rio Grande, Pecos, declared groundwater basins), securing water is often the binding constraint on NM development." },
      { name: "Proposed NM state surface-water / NPDES program (post-Sackett)", agency: "NM Environment Dept (NMED)", portal: "https://www.env.nm.gov/surface-water-quality/point-source-regulation-section/", when: 'WATCH THIS: NM is developing a state NPDES + state surface-water-protection (dredge/fill) program to control discharges to "surface waters of the state" left unregulated after Sackett. Not yet in effect for most projects \u2014 verify current status before relying on it.' }
    ],
    species: { agency: "NM Dept of Game & Fish + NM Energy, Minerals & Natural Resources Dept (Forestry, for plants) + Natural Heritage New Mexico; USFWS for federal ESA", note: "NMDGF / EMNRD Forestry / Natural Heritage review for state species & habitat; federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present (Rio Grande silvery minnow, Southwestern willow flycatcher, lesser prairie-chicken)." },
    waterRights: { agency: "NM Office of the State Engineer (OSE) \u2014 prior appropriation", note: "Strict prior-appropriation administered by the OSE; all water is public and an OSE permit is required to appropriate or transfer. Many NM basins are fully appropriated or are declared groundwater basins \u2014 water is frequently the hardest part of an NM project." },
    damSafety: { agency: "NM Office of the State Engineer (OSE) \u2014 Dam Safety Bureau", threshold: "The OSE Dam Safety Bureau reviews plans/specs for new dams and modifications and inspects existing dams; jurisdictional dams are size/hazard-based (generally \u226525 ft in height or significant storage, with hazard-class design requirements). A permit + PE-designed plans are required for jurisdictional structures. (Confirm exact cutoffs with OSE per project.)" },
    summary: "New Mexico is NOT an NPDES-delegated state, so construction stormwater is the FEDERAL EPA Construction General Permit (EPA Region 6; NOI via NeT; \u22651 acre) \u2014 not a state permit \u2014 while NMED prepares the \xA7401 certification. NM has not assumed \xA7404 (USACE Albuquerque), and post-Sackett many ephemeral arroyos lost federal WOTUS coverage \u2014 so NM is actively developing BOTH NPDES delegation and a new STATE surface-water/dredge-fill permitting program under the NM Water Quality Act (in development; verify). The dominant NM constraint is WATER: strict prior-appropriation via the Office of the State Engineer, with many fully-appropriated basins \u2014 securing water is usually the binding step. No broad state EIS. Air = NMED (with a separate Albuquerque/Bernalillo County authority); species = NMDGF/EMNRD + USFWS; dam safety = OSE Dam Safety Bureau.",
    sources: ["https://www.env.nm.gov/surface-water-quality/npdes-permits-401-certification/", "https://www.env.nm.gov/surface-water-quality/point-source-regulation-section/", "https://www.ose.nm.gov/WR/", "https://www.ose.nm.gov/dams/"]
  },
  AK: {
    stormwater: { program: "APDES Construction General Permit (CGP)", number: "AKR100000", agency: "Alaska Dept of Environmental Conservation (DEC) \u2014 Division of Water", portal: "https://dec.alaska.gov/water/wastewater/", threshold: '\u22651 acre of disturbance (or part of a larger common plan \u22651 ac). Obtain coverage under the APDES CGP (AKR100000) with a SWPPP. ("APDES" = Alaska Pollutant Discharge Elimination System \u2014 Alaska runs its OWN delegated NPDES program through DEC.)' },
    esc: { program: "Erosion & sediment control via the APDES CGP SWPPP (no standalone state E&SC permit); local programs", agency: "Alaska DEC + local governments (boroughs/municipalities)", note: "No separate state E&SC permit \u2014 controls live in the SWPPP. Anchorage and other municipalities add local stormwater/grading requirements." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Alaska DEC", note: "DEC issues \xA7401 certification for federal \xA7404 (and other federal) permits affecting Alaska waters." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Alaska District) \u2014 \xA7404; Alaska DEC \u2014 \xA7401", assumed: false, note: "DEFINING ALASKA CONSTRAINT: roughly 43% of Alaska\u2019s surface is WETLANDS (tundra, permafrost, marshes, bogs), so the federal \xA7404 program (USACE Alaska District) is an enormous, pervasive gate \u2014 most Alaska development touches wetlands. AK has not assumed \xA7404; DEC issues the \xA7401. Alaska has been working toward state \xA7404 assumption (to streamline) \u2014 verify current status. (On much federal land, federal NEPA also applies.)" },
    review: null,
    // Alaska has no broad state environmental review act for PRIVATE development; federal NEPA applies on the extensive federal lands.
    air: { program: "Alaska DEC Air Quality permits; fugitive-dust rules", agency: "Alaska DEC Air Quality", when: "Stationary sources with emissions need DEC air permits; routine construction dust is handled via the SWPPP / local rules." },
    stateSpecific: [
      { name: "ADF&G Fish Habitat Permit (Title 16 / Anadromous Fish Act)", agency: "Alaska Dept of Fish & Game (ADF&G) \u2014 Habitat Section", portal: "https://www.adfg.alaska.gov/index.cfm?adfg=uselicense.fish_habitat_permits", when: "DISTINCTIVE ALASKA PERMIT: under the Anadromous Fish Act (AS 16.05.871) any activity that uses, diverts, obstructs, or alters the natural flow/bed of a SPECIFIED ANADROMOUS waterbody \u2014 road/stream crossings, culverts, gravel removal, water withdrawals, bank work, equipment in the waterway \u2014 requires an ADF&G Fish Habitat Permit. The Anadromous Waters Catalog lists ~20,000 specified streams/rivers/lakes statewide. A frequently-triggered, salmon-driven Alaska permit (a related Title 16 permit covers other fish-bearing waters)." },
      { name: "Water Right / Temporary Water Use authorization", agency: "Alaska DNR \u2014 Division of Mining, Land & Water", portal: "https://dnr.alaska.gov/mlw/water/rights/", when: "Under the Alaska Water Use Act (AS 46.15), a water right (or a Temporary Water Use Authorization) from DNR is needed to divert/impound/withdraw a significant amount of surface or ground water. Water is generally abundant in AK, so this is less of a hard gate than in the arid West." }
    ],
    species: { agency: "Alaska Dept of Fish & Game (ADF&G) + Alaska Natural Heritage Program; USFWS/NMFS for federal ESA", note: "ADF&G habitat/species review (anadromous fish are central, via the Fish Habitat Permit); federal ESA via USFWS/NMFS (marine mammals, certain salmon stocks, polar bear/sea otter in regions). Migratory-bird (MBTA) and Marine Mammal Protection Act issues are also common in AK." },
    waterRights: { agency: "Alaska DNR \u2014 Division of Mining, Land & Water (Alaska Water Use Act)", note: "Alaska uses a prior-appropriation-style water-right system under AS 46.15 (administered by DNR), but with generally abundant water it is rarely the binding constraint that it is in the arid West." },
    damSafety: { agency: "Alaska DNR \u2014 Dam Safety (11 AAC 93)", threshold: "A DNR Certificate of Approval is required to construct or modify a dam that impounds \u226550 ac-ft AND is \u226510 ft high, OR is \u226520 ft high (regardless of storage), OR poses a threat to life and property. PE-designed plans + DNR approval required for jurisdictional structures." },
    summary: "Alaska runs its own delegated NPDES program \u2014 APDES \u2014 through DEC: construction stormwater is the APDES CGP (AKR100000; \u22651 acre; SWPPP). The DEFINING Alaska constraint is WETLANDS: ~43% of the state is wetlands, so the federal \xA7404 program (USACE Alaska District; DEC issues \xA7401) is a pervasive gate on nearly any development (AK has not assumed \xA7404, though it has explored it \u2014 verify). The signature state permit is the ADF&G Fish Habitat Permit under the Anadromous Fish Act \u2014 required for work in/across any of the ~20,000 cataloged anadromous waterbodies (crossings, culverts, gravel, withdrawals), a salmon-driven, frequently-triggered approval. No broad state EIS for private dev (federal NEPA applies on the vast federal lands). Water rights are via DNR (Alaska Water Use Act) but water is usually abundant; dam safety = DNR (\u226550 ac-ft & \u226510 ft, or \u226520 ft, or threat).",
    sources: ["https://dec.alaska.gov/water/wastewater/", "https://dec.alaska.gov/water/wetlands-404", "https://www.adfg.alaska.gov/index.cfm?adfg=uselicense.fish_habitat_permits", "https://dnr.alaska.gov/mlw/water/rights/"]
  },
  HI: {
    stormwater: { program: "NPDES Construction Storm Water General Permit (coverage = Notice of General Permit Coverage / NGPC)", number: "HAR 11-55 Appendix C construction GP; NOI Form C via the DOH e-permitting system", agency: "Hawaii Dept of Health (DOH) \u2014 Clean Water Branch", portal: "https://health.hawaii.gov/cwb/general-permits/", threshold: "\u22651 acre of disturbance (or <1 ac if part of a larger common plan \u22651 ac). File an NOI with DOH and prepare a SWPPP; once approved, the project receives a Notice of General Permit Coverage (NGPC) \u2014 note the NGPC is the coverage notice, not the permit itself." },
    esc: { program: "Erosion & sediment control via the NPDES SWPPP + COUNTY grading ordinances (each county issues its own grading permit)", agency: "DOH (NPDES) + the four counties (Honolulu, Hawai\u02BBi, Maui, Kaua\u02BBi) for grading", note: "No single statewide E&SC permit \u2014 controls live in the SWPPP, and each COUNTY administers its own grading/grubbing/stockpiling ordinance and permit, which is usually the binding land-disturbance approval." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "Hawaii DOH Clean Water Branch", note: "Issued with a USACE \xA7404 authorization. Hawaii\u2019s coral reefs and nearshore waters make \xA7401/\xA7404 review especially sensitive." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Honolulu District) \u2014 \xA7404; DOH \xA7401", assumed: false, note: "HI has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Honolulu District; DOH issues \xA7401. Work in/near streams also needs a state Stream Channel Alteration Permit (CWRM, below). Coral-reef and nearshore impacts draw heightened federal/state attention." },
    review: { act: "Hawai\u02BBi Environmental Policy Act (HEPA), HRS Chapter 343 \u2014 EA/EIS", agency: "Accepting/approving agency; Office of Planning & Sustainable Development Environmental Review Program", trigger: 'HEPA review is TRIGGERED by defined "triggers" \u2014 notably use of STATE or COUNTY lands or funds, use within the Conservation District or the shoreline area, reclassification of conservation land, certain shoreline/wastewater/landfill projects, etc. A triggered action requires an Environmental Assessment (EA) \u2192 Finding of No Significant Impact or an Environmental Impact Statement (EIS). Many HI projects with any public-land/funds/coastal nexus get pulled into Ch. 343.' },
    air: { program: "DOH Clean Air Branch permits; fugitive-dust rules", agency: "Hawaii DOH Clean Air Branch", when: "Stationary sources with emissions need DOH air permits; construction fugitive dust is regulated (HI dust rules) and handled via the SWPPP / county rules." },
    stateSpecific: [
      { name: "Special Management Area (SMA) permit", agency: "County planning department/commission (Coastal Zone Management program; state OPSD oversight)", portal: "https://planning.hawaii.gov/czm/special-management-area-permits/", when: "Development within the coastal SMA needs an SMA permit: an SMA Minor permit (administrative) for projects under $125,000 with no substantial impact, or an SMA Major (Use) permit from the county Planning Commission (City Council on O\u02BBahu) for larger/higher-impact projects. A near-ubiquitous requirement for coastal-zone development." },
      { name: "Conservation District Use Permit (CDUP) + State Land Use Commission districts", agency: "DLNR \u2014 Board of Land & Natural Resources / Office of Conservation & Coastal Lands; State Land Use Commission", portal: "https://dlnr.hawaii.gov/occl/forms-2/", when: "All Hawaii land is in one of FOUR State Land Use districts (Urban, Rural, Agricultural, Conservation). Any use of land in the CONSERVATION district requires a Conservation District Use Permit (CDUP) approved by BLNR before development. Reclassifying land between districts goes to the State Land Use Commission \u2014 a foundational HI land-use gate." }
    ],
    species: { agency: "DLNR Division of Forestry & Wildlife (DOFAW) + Hawaii Natural Heritage; USFWS/NMFS for federal ESA", note: "Hawaii has an exceptional density of ENDEMIC and federally-listed species (forest birds, plants, Hawaiian monk seal, sea turtles, etc.), so DOFAW + USFWS/NMFS review is frequently significant; the state also protects its own listed species." },
    waterRights: { agency: "DLNR \u2014 Commission on Water Resource Management (CWRM); State Water Code, HRS Ch. 174C", note: "Hawaii has a strong PUBLIC-TRUST water doctrine under the State Water Code: in designated Water Management Areas a Water Use Permit (CWRM) is required to use ground/surface water, and a Stream Channel Alteration Permit (SCAP) is required for work in a stream bed/bank. Water allocation is heavily litigated and a real constraint, especially on Maui/O\u02BBahu." },
    damSafety: { agency: "DLNR \u2014 Dam & Reservoir Safety Program (reformed after the 2006 Kaloko Dam failure)", threshold: "DLNR regulates jurisdictional dams/reservoirs (hazard-classified); construction/alteration requires DLNR approval and engineered plans. The program was strengthened after the fatal 2006 Kaloko Reservoir dam failure on Kaua\u02BBi. (Confirm exact size/hazard thresholds with DLNR per project.)" },
    summary: "Hawaii layers more land-use/coastal review on top of construction stormwater than almost any state. Construction stormwater is the DOH Clean Water Branch NPDES general permit (\u22651 acre; SWPPP; coverage via an NGPC), with each COUNTY also running its own grading permit. HI has not assumed \xA7404 (USACE Honolulu; DOH \xA7401), and stream work needs a state Stream Channel Alteration Permit. The defining HI layers: (1) HEPA (HRS Ch. 343) EA/EIS, triggered by state/county lands or funds, conservation/shoreline work, etc.; (2) the Special Management Area (SMA) permit for coastal-zone development (county Minor/Major); and (3) the State Land Use district system \u2014 all land is Urban/Rural/Ag/Conservation, and the Conservation district requires a DLNR Conservation District Use Permit (CDUP), with reclassification via the State Land Use Commission. Water is governed by the State Water Code/CWRM (public-trust; Water Use Permits in Water Management Areas) \u2014 a real, litigated constraint. Species (DOFAW + USFWS) and dam safety (DLNR, post-Kaloko) round it out.",
    sources: ["https://health.hawaii.gov/cwb/general-permits/", "https://planning.hawaii.gov/erp/", "https://planning.hawaii.gov/czm/special-management-area-permits/", "https://dlnr.hawaii.gov/occl/forms-2/", "https://dlnr.hawaii.gov/cwrm/surfacewater/permits/"]
  },
  DC: {
    stormwater: { program: "DC Stormwater Management Regulations \u2014 on-site retention of the Stormwater Retention Volume (SRV); federal EPA CGP + DC MS4 for the NPDES side", number: "DOEE Stormwater Management / SRV (the 1.2-inch storm); federal EPA CGP via EPA Region 3", agency: "DC Dept of Energy & Environment (DOEE) \u2014 stormwater & MS4; U.S. EPA Region 3 issues the NPDES construction permit (DC is not a state)", portal: "https://doee.dc.gov/src", threshold: 'DC\u2019s defining rule: major regulated projects disturbing \u22655,000 sq ft must RETAIN on site the Stormwater Retention Volume (SRV) \u2014 the runoff from a 1.2-INCH storm (0.8-inch for major "substantial improvement" renovations). For the NPDES side, EPA \u2014 not DC \u2014 issues the federal Construction General Permit (\u22651 acre). Land disturbance also needs an Erosion & Sediment Control plan (see esc).' },
    esc: { program: "DOEE Soil Erosion & Sediment Control (ESC) plan + Stormwater Management plan", agency: "DC Dept of Energy & Environment (DOEE)", portal: "https://doee.dc.gov/esc", note: "LOW thresholds: an ESC plan is required for \u226550 SQ FT of land disturbance, and a Stormwater Management plan (SRV retention) for \u22655,000 sq ft. A DOEE pre-construction inspection is required before any land disturbance begins." },
    wqc401: { program: "Clean Water Act \xA7401 Water Quality Certification", agency: "DC DOEE", note: "Issued in connection with a USACE \xA7404 authorization affecting the Anacostia/Potomac and DC waters." },
    wetlands404: { agency: "U.S. Army Corps of Engineers (Baltimore District) \u2014 \xA7404; DOEE \xA7401", assumed: false, note: "DC has NOT assumed \xA7404 \u2014 federal dredge/fill is USACE Baltimore District (Anacostia & Potomac Rivers and tidal areas). DOEE issues \xA7401 and regulates DC waters/wetlands. (DC is a federal district, not a state.)" },
    review: null,
    // No DC-wide EIS for private development; FEDERAL NEPA applies to federal projects/actions in the District (and the National Capital Planning Commission reviews federal-element projects).
    air: { program: "DOEE Air Quality Division permits; fugitive-dust rules", agency: "DC DOEE Air Quality Division", when: "Stationary sources with emissions need DOEE air permits; construction dust is handled via the ESC plan / DOEE rules." },
    stateSpecific: [
      { name: "Stormwater Retention Volume (SRV) + Stormwater Retention Credit (SRC) trading", agency: "DC DOEE", portal: "https://doee.dc.gov/service/purchasing-and-using-stormwater-retention-credits", when: "DISTINCTIVE & NATIONALLY UNIQUE: regulated sites (\u22655,000 sq ft) must retain the SRV (1.2-inch storm) on site, but may meet UP TO 50% of the requirement OFF-SITE using tradable Stormwater Retention Credits (SRCs) \u2014 the first market of its kind in the U.S. \u2014 or by paying an in-lieu fee to DOEE. Sites can also GENERATE SRCs by retaining beyond the SRV (up to a 1.7-inch storm) or installing green infrastructure outside the regulated area." },
      { name: "Federal/National Capital overlays", agency: "National Capital Planning Commission (NCPC), Commission of Fine Arts (CFA); DC building review under the federal Height Act", portal: "https://www.ncpc.gov/", when: "Distinct to the District: federal projects and many projects on/near federal property go through NCPC (and CFA for design); the federal Height of Buildings Act caps building heights citywide. Not environmental per se, but a defining DC development constraint worth flagging." }
    ],
    species: { agency: "DOEE Fisheries & Wildlife Division + DC Natural Heritage; USFWS for federal ESA", note: "DOEE Fisheries & Wildlife review for District species/habitat (Anacostia/Potomac riparian, anadromous fish); federal ESA \xA77/\xA710 via USFWS when a federal nexus or listed species is present." },
    waterRights: { agency: "Riparian; public water supply via DC Water (and the Washington Aqueduct, USACE)", note: "DC is riparian \u2014 there is no appropriation-permit regime; potable supply comes from DC Water (sourced from the Potomac via the Army Corps\u2019 Washington Aqueduct). Water availability is not a development gate the way it is in western prior-appropriation states." },
    damSafety: { agency: "N/A \u2014 the District has no significant jurisdictional dams", threshold: "Not applicable: Washington, DC has no significant state-regulated dams; dam safety is effectively a non-issue for District land development (the major federal water structures on the Potomac are federally managed)." },
    summary: "The District of Columbia (a federal district, not a state) is NOT NPDES-delegated \u2014 U.S. EPA Region 3 issues the federal Construction General Permit (\u22651 acre) \u2014 but DC\u2019s own DOEE Stormwater Management Regulations are the defining requirement: major projects disturbing \u22655,000 sq ft must RETAIN the Stormwater Retention Volume (the 1.2-inch storm) on site, and DC runs the nation\u2019s FIRST Stormwater Retention Credit (SRC) trading market, allowing up to 50% of retention off-site via tradable credits or an in-lieu fee. An Erosion & Sediment Control plan is required at just 50 sq ft, with a mandatory DOEE pre-construction inspection. DC has not assumed \xA7404 (USACE Baltimore; DOEE \xA7401). No DC-wide EIS, but FEDERAL overlays are distinctive \u2014 NCPC/CFA review and the federal Height Act. Species = DOEE Fisheries & Wildlife + USFWS; water is riparian (DC Water supply); dam safety is effectively N/A.",
    sources: ["https://doee.dc.gov/src", "https://doee.dc.gov/esc", "https://doee.dc.gov/service/purchasing-and-using-stormwater-retention-credits", "https://www.epa.gov/npdes/site-stormwater-management-washington-district-columbia"]
  }
};

// ../../../hesiod-checks-api/src/permits/catalog.ts
var CATALOG_NAME = "EntitleHQ permitting catalog";
var CATALOG_VERSION = permit_matrix_default._meta?.version ?? "unknown";
var MATRIX_AS_OF = String(permit_matrix_default._meta?.created ?? "");
var STATE_PROFILES_AS_OF = "2026-12-03";
var STALE_AFTER_DAYS = 365;
var STATE_ENV2 = STATE_ENV;
var PROJECT_TYPES = permit_matrix_default.project_types;
var STATES = Object.keys(STATE_ENV2).sort();
var PRIORITY_RANK = { required: 0, conditional: 1, unlikely: 2 };
var LEVEL_RANK = { federal: 0, state: 1, local: 2 };
var DAY = 864e5;
var PermitsInputError = class extends Error {
  constructor(message, extra = {}) {
    super(message);
    this.extra = extra;
  }
  extra;
};
function catalogInfo(now2) {
  const age = (d) => Math.max(0, Math.floor((Date.UTC(now2.getUTCFullYear(), now2.getUTCMonth(), now2.getUTCDate()) - Date.parse(`${d}T00:00:00Z`)) / DAY));
  const m = age(MATRIX_AS_OF), s = age(STATE_PROFILES_AS_OF);
  return {
    name: CATALOG_NAME,
    version: CATALOG_VERSION,
    permit_matrix_as_of: MATRIX_AS_OF,
    state_profiles_as_of: STATE_PROFILES_AS_OF,
    age_days: { permit_matrix: m, state_profiles: s },
    stale: m > STALE_AFTER_DAYS || s > STALE_AFTER_DAYS,
    stale_after_days: STALE_AFTER_DAYS,
    note: "A research aid, not a permit determination. Confirm each permit and threshold with the agency for the site before relying on it."
  };
}
function unverifiedFields(profile) {
  const out = [];
  const walk = (v, path) => {
    if (typeof v === "string") {
      if (/\bunverified\b/i.test(v)) out.push({ field: path, text: v });
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
  };
  walk(profile, "");
  return out;
}
var isUnverified = (...texts) => texts.some((t) => typeof t === "string" && /\bunverified\b/i.test(t));
function listProjectTypes() {
  return Object.entries(PROJECT_TYPES).map(([id, t]) => ({ id, label: t.label, description: t.description, permit_count: t.permits.length }));
}
function resolveProjectType(id) {
  const key = String(id ?? "").toLowerCase().trim();
  if (!key) return null;
  if (Object.hasOwn(PROJECT_TYPES, key)) return { id: key, ...PROJECT_TYPES[key] };
  const norm = key.replace(/[\s-]+/g, "_");
  if (Object.hasOwn(PROJECT_TYPES, norm)) return { id: norm, ...PROJECT_TYPES[norm] };
  const byLabel = Object.entries(PROJECT_TYPES).find(([, t]) => t.label.toLowerCase() === key);
  return byLabel ? { id: byLabel[0], ...byLabel[1] } : null;
}
function suggestProjectTypes(id) {
  const q = String(id ?? "").toLowerCase().replace(/[\s_-]+/g, "");
  return Object.entries(PROJECT_TYPES).map(([k, t]) => ({ id: k, label: t.label })).filter(({ id: k, label }) => k.replace(/_/g, "").includes(q) || q.includes(k.split("_")[0]) || label.toLowerCase().replace(/[\s-]+/g, "").includes(q)).slice(0, 5);
}
function resolveState(code) {
  if (!code) return null;
  const key = String(code).toUpperCase().trim();
  return Object.hasOwn(STATE_ENV2, key) ? key : null;
}
function needType(projectType) {
  const pt = resolveProjectType(projectType);
  if (!pt) throw new PermitsInputError(`Unknown project_type "${String(projectType ?? "")}". Call list_project_types for valid ids.`, { did_you_mean: suggestProjectTypes(projectType) });
  return pt;
}
function needState(state) {
  const code = resolveState(state);
  if (!code) throw new PermitsInputError(`Unknown state "${String(state ?? "")}". Use a two-letter code (50 states and DC).`, { valid_states: STATES });
  return code;
}
function sortPermits(permits) {
  return [...permits].sort((a2, b) => (PRIORITY_RANK[a2.priority] ?? 9) - (PRIORITY_RANK[b.priority] ?? 9) || (LEVEL_RANK[a2.level] ?? 9) - (LEVEL_RANK[b.level] ?? 9) || a2.name.localeCompare(b.name));
}
var matrixSource = () => ({ kind: "permit_matrix", reference: `${CATALOG_NAME} permit matrix v${CATALOG_VERSION} (${MATRIX_AS_OF})`, urls: [] });
var stateSource = (code) => ({ kind: "state_environmental_profile", reference: `${CATALOG_NAME} state profile ${code} (${STATE_PROFILES_AS_OF})`, urls: STATE_ENV2[code]?.sources ?? [] });
function statePermits(code) {
  const env = STATE_ENV2[code];
  if (!env) return [];
  const out = [];
  const src = stateSource(code);
  if (env.stormwater) out.push({ id: "state_stormwater_cgp", name: env.stormwater.program, permit_number: env.stormwater.number ?? null, agency: env.stormwater.agency, level: "state", trigger: env.stormwater.threshold, priority: "required", portal: env.stormwater.portal ?? null, source: src, unverified: isUnverified(env.stormwater.program, env.stormwater.threshold, env.stormwater.number) });
  if (env.esc) out.push({ id: "state_esc", name: env.esc.program, agency: env.esc.agency, level: "state", trigger: env.esc.note, priority: "required", portal: env.esc.portal ?? null, source: src, unverified: isUnverified(env.esc.program, env.esc.note) });
  if (env.review) out.push({ id: "state_environmental_review", name: env.review.act, agency: env.review.agency, level: "state", trigger: env.review.trigger, priority: "conditional", portal: null, source: src, unverified: isUnverified(env.review.act, env.review.trigger) });
  for (const sp of env.stateSpecific ?? []) {
    out.push({
      id: `state_specific_${String(sp.name).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}`,
      name: sp.name,
      agency: sp.agency,
      level: "state",
      trigger: sp.when,
      priority: "conditional",
      portal: sp.portal ?? null,
      source: src,
      unverified: isUnverified(sp.name, sp.when)
    });
  }
  return out;
}
function permitsRequired(a2, now2) {
  const pt = needType(a2.project_type);
  const code = a2.state === void 0 || a2.state === null || a2.state === "" ? null : needState(a2.state);
  let permits = pt.permits.map((p) => ({ ...p, typical_timeline: p.typical_timeline ?? null, notes: p.notes ?? null, source: matrixSource(), unverified: isUnverified(p.trigger, p.notes) }));
  if (a2.include_unlikely !== true) permits = permits.filter((p) => p.priority !== "unlikely");
  if (code) permits = permits.concat(statePermits(code));
  const byLevel = { federal: [], state: [], local: [] };
  for (const p of sortPermits(permits)) (byLevel[p.level] ??= []).push(p);
  const env = code ? STATE_ENV2[code] : null;
  return {
    project_type: pt.id,
    label: pt.label,
    description: pt.description,
    state: code,
    state_profile_applied: Boolean(code),
    counts: {
      total: permits.length,
      required: permits.filter((p) => p.priority === "required").length,
      conditional: permits.filter((p) => p.priority === "conditional").length,
      unlikely: permits.filter((p) => p.priority === "unlikely").length,
      unverified: permits.filter((p) => p.unverified).length
    },
    permits_by_level: byLevel,
    state_unverified: env ? unverifiedFields(env) : [],
    sources: code ? stateSource(code).urls : [],
    catalog: catalogInfo(now2)
  };
}
function stateRequirements(a2, now2) {
  const code = needState(a2.state);
  const env = STATE_ENV2[code];
  const unverified = unverifiedFields(env);
  return {
    state: code,
    profile: env,
    has_state_review_act: Boolean(env.review),
    section_404_assumed: env.wetlands404?.assumed ?? false,
    unverified,
    unverified_count: unverified.length,
    sources: env.sources ?? [],
    catalog: catalogInfo(now2)
  };
}
function compareStates(a2, now2) {
  const pt = needType(a2.project_type);
  if (!Array.isArray(a2.states) || a2.states.length < 2 || a2.states.length > 12) throw new PermitsInputError("states must be a list of 2 to 12 two-letter codes.");
  const seen = /* @__PURE__ */ new Set();
  const unknown = [];
  const valid = [];
  for (const s of a2.states) {
    const c = resolveState(s);
    if (!c) unknown.push(String(s));
    else if (!seen.has(c)) {
      seen.add(c);
      valid.push(c);
    }
  }
  if (valid.length < 1) throw new PermitsInputError("No valid states supplied.", { unknown_states: unknown, valid_states: STATES });
  const rows = valid.map((code) => {
    const env = STATE_ENV2[code];
    const unverified = unverifiedFields(env);
    return {
      state: code,
      stormwater_program: env.stormwater?.program ?? null,
      stormwater_permit_number: env.stormwater?.number ?? null,
      stormwater_threshold: env.stormwater?.threshold ?? null,
      state_environmental_review: env.review ? { act: env.review.act, agency: env.review.agency, trigger: env.review.trigger } : null,
      // Not a "does the act apply" boolean: reach varies from any discretionary approval to state-funded only; read trigger.
      has_state_review_act: Boolean(env.review),
      section_404_assumed: env.wetlands404?.assumed ?? false,
      marquee_state_programs: (env.stateSpecific ?? []).map((s) => ({ name: s.name, agency: s.agency, when: s.when })),
      water_rights: env.waterRights?.agency ?? null,
      additional_state_permits: statePermits(code).length,
      summary: env.summary,
      unverified,
      sources: env.sources ?? []
    };
  });
  return {
    project_type: pt.id,
    label: pt.label,
    baseline_permit_count: pt.permits.filter((p) => p.priority !== "unlikely").length,
    unknown_states: unknown,
    states: rows,
    schedule_risk_flags: rows.filter((r) => r.has_state_review_act).map((r) => ({
      state: r.state,
      flag: "state_environmental_review_act_exists",
      act: r.state_environmental_review.act,
      applicability_trigger: r.state_environmental_review.trigger,
      note: "Confirm whether this act reaches the project in this state; scope varies widely."
    })),
    catalog: catalogInfo(now2)
  };
}
function searchPermits(a2, now2) {
  const q = String(a2.query ?? "").toLowerCase().trim();
  if (q.length < 2) throw new PermitsInputError("query must be at least 2 characters.");
  const level = a2.level === void 0 || a2.level === null || a2.level === "" ? null : String(a2.level);
  if (level && !["federal", "state", "local"].includes(level)) throw new PermitsInputError("level must be federal, state or local.");
  const limit = Math.min(Math.max(Math.floor(Number(a2.limit ?? 25)) || 25, 1), 100);
  const hits = [];
  for (const [ptId, pt] of Object.entries(PROJECT_TYPES)) {
    for (const p of pt.permits) {
      if (level && p.level !== level) continue;
      const hay = [p.name, p.agency, p.trigger, p.notes, p.category].filter(Boolean).join(" ").toLowerCase();
      if (hay.includes(q)) hits.push({
        permit_id: p.id,
        name: p.name,
        agency: p.agency,
        level: p.level,
        priority: p.priority,
        trigger: p.trigger,
        typical_timeline: p.typical_timeline ?? null,
        project_type: ptId,
        project_label: pt.label,
        source: matrixSource(),
        unverified: isUnverified(p.trigger, p.notes)
      });
    }
  }
  const sorted = sortPermits(hits);
  return { query: q, level: level ?? "all", total_matches: sorted.length, count: Math.min(sorted.length, limit), results: sorted.slice(0, limit), catalog: catalogInfo(now2) };
}
function projectTypes(now2) {
  return { project_types: listProjectTypes(), states: STATES, catalog: catalogInfo(now2) };
}

// entries/permits.ts
var a = process.argv.slice(2);
var opt = (k) => {
  const i = a.indexOf(k);
  if (i < 0) return void 0;
  const v = a[i + 1];
  a.splice(i, 2);
  return v;
};
var flag = (k) => {
  const i = a.indexOf(k);
  if (i < 0) return false;
  a.splice(i, 1);
  return true;
};
var now = /* @__PURE__ */ new Date();
var usage = "usage: permit-lookup.mjs types | required TYPE STATE [--include-unlikely] | state STATE | compare TYPE ST1,ST2 | search QUERY [--level L] [--limit N]";
try {
  const unlikely = flag("--include-unlikely"), level = opt("--level"), limit = opt("--limit");
  const [cmd, x, y] = a;
  let r;
  if (cmd === "types") r = projectTypes(now);
  else if (cmd === "required" && x && y) r = permitsRequired({ project_type: x, state: y, include_unlikely: unlikely }, now);
  else if (cmd === "state" && x) r = stateRequirements({ state: x }, now);
  else if (cmd === "compare" && x && y) r = compareStates({ project_type: x, states: y.split(",") }, now);
  else if (cmd === "search" && x) r = searchPermits({ query: a.slice(1).join(" "), ...level ? { level } : {}, ...limit ? { limit: Number(limit) } : {} }, now);
  else {
    console.error(usage);
    process.exit(2);
  }
  console.log(JSON.stringify(r, null, 2));
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(e instanceof PermitsInputError ? 2 : 1);
}
