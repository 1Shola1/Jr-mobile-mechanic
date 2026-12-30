export const BUSINESS = {
  name: 'JR Mobile Mechanic Repair',
  shortName: 'JR Mobile Mechanic',
  phoneDisplay: '(424) 309-4289',
  phoneHref: 'tel:+14243094289',
  smsHref: 'sms:+14243094289',
  email: 'cota14332@gmail.com',
  emailHref: 'mailto:cota14332@gmail.com',
  address: '12209 Berendo Ave, Los Angeles, CA 90044',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=12209+Berendo+Ave,+Los+Angeles,+CA+90044',
  cityRegion: 'Los Angeles, California',
  hoursFallback: 'Call for current availability',
  pricingNote:
    'Estimates and indicative price ranges are provided once vehicle details and symptoms are reviewed.',
} as const;

export const LOGO_SRC = '/assets/aistudio/image_cd28f236.png';

export const MEDIA = {
  heroMechanic: '/src/assets/images/hero_mobile_mechanic.webp',
  mobileUnit: '/src/assets/images/mobile_unit_driveway.webp',
  workshopBay: '/src/assets/images/workshop_bay_service.webp',
  diagnostics: '/src/assets/images/service_diagnostics_obd.webp',
  brakes: '/src/assets/images/service_brake_caliper.webp',
  battery: '/src/assets/images/service_battery_check.webp',
} as const;

export interface ServiceItem {
  slug: string;
  title: string;
  category:
    | 'Diagnostics'
    | 'Brakes'
    | 'Electrical'
    | 'Maintenance'
    | 'Steering & Suspension'
    | 'Cooling & AC'
    | 'Engine'
    | 'Drivetrain & Tires';
  availability: 'both' | 'mobile-primary' | 'workshop-recommended';
  availabilityLabel: string;
  summary: string;
  details: string;
  commonSigns: string[];
  pricingGuidance: string;
  image?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    category: 'Diagnostics',
    availability: 'both',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'Computer fault code scanning, check-engine light troubleshooting, and live sensor checks.',
    details:
      'Before recommending any part replacement, we read active and pending trouble codes, inspect accessible wiring and vacuum lines, and explain likely causes clearly.',
    commonSigns: [
      'Check-engine light illuminated or flashing',
      'Rough idle, hesitation, or stalling',
      'Sudden drop in fuel economy',
      'Vehicle cranks without starting',
    ],
    pricingGuidance: 'Indicative range confirmed after reviewing vehicle year, make, and symptoms.',
    image: MEDIA.diagnostics,
  },
  {
    slug: 'brake-repair',
    title: 'Brake Repair',
    category: 'Brakes',
    availability: 'both',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'Brake pad and rotor inspection, wear assessment, and caliper or hardware servicing.',
    details:
      'We inspect pad thickness, rotor surfaces, brake hoses, and fluid condition before quoting work. Straightforward pad and rotor jobs are frequently handled mobile; seized or hydraulic work may be scheduled at the workshop.',
    commonSigns: [
      'Squealing or grinding sound while stopping',
      'Vibration through the steering wheel or pedal',
      'Spongy or unusually low brake pedal',
      'Vehicle pulling to one side under braking',
    ],
    pricingGuidance: 'Indicative range provided based on axle, parts grade, and rotor condition.',
    image: MEDIA.brakes,
  },
  {
    slug: 'battery-service',
    title: 'Battery Service',
    category: 'Electrical',
    availability: 'mobile-primary',
    availabilityLabel: 'Mobile · Workshop',
    summary: '12V battery load testing, terminal cleaning, charging-system checks, and replacement.',
    details:
      'A dead battery can stem from age, corrosion, or an alternator problem. We test resting voltage, cold cranking health, and charging output so you do not pay for an unnecessary battery.',
    commonSigns: [
      'Slow engine cranking or clicking when turning the key',
      'Dim interior lights or flickering dashboard warnings',
      'Visible corrosion around battery terminals',
      'Repeated jump-starts needed',
    ],
    pricingGuidance: 'Indicative range confirmed after matching battery group size for your vehicle.',
    image: MEDIA.battery,
  },
  {
    slug: 'oil-changes',
    title: 'Oil Changes',
    category: 'Maintenance',
    availability: 'both',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'Scheduled engine oil and filter replacement with visual fluid and belt checks.',
    details:
      'We drain and replace oil according to manufacturer specification along with the correct filter, then inspect visible coolant, brake fluid, and accessory belt condition.',
    commonSigns: [
      'Maintenance reminder light or overdue mileage interval',
      'Dark, gritty oil on the dipstick',
      'Increased engine noise on cold start',
      'Preparing for a long road trip',
    ],
    pricingGuidance: 'Indicative range depends on engine capacity and conventional or synthetic oil.',
  },
  {
    slug: 'air-cabin-filters',
    title: 'Air & Cabin Filter Replacement',
    category: 'Maintenance',
    availability: 'mobile-primary',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'Engine intake air filter and interior cabin pollen filter inspection and replacement.',
    details:
      'Clean intake filters protect engine airflow and fuel metering, while cabin filters keep dust and urban exhaust particles out of the HVAC system.',
    commonSigns: [
      'Weak airflow from cabin vents',
      'Musty odor when running air conditioning or heat',
      'Dusty buildup inside vents',
      'No filter replacement record in recent services',
    ],
    pricingGuidance: 'Indicative range shared once vehicle make, model, and filter count are confirmed.',
  },
  {
    slug: 'steering-suspension',
    title: 'Steering & Suspension Repair',
    category: 'Steering & Suspension',
    availability: 'workshop-recommended',
    availabilityLabel: 'Workshop · Select Mobile',
    summary: 'Inspection and repair of struts, shocks, control arms, tie rods, and steering components.',
    details:
      'On-site inspection can pinpoint many worn bushings or leaking struts. Major suspension teardown and lift-based alignment work are best handled at our Los Angeles workshop bay.',
    commonSigns: [
      'Clunking or knocking over bumps',
      'Steering wheel feels loose or drifts on straight roads',
      'Uneven tire wear across inner or outer edges',
      'Excessive bouncing after hitting a dip',
    ],
    pricingGuidance: 'Indicative range issued after physical inspection of affected components.',
    image: MEDIA.workshopBay,
  },
  {
    slug: 'air-conditioning',
    title: 'Air Conditioning',
    category: 'Cooling & AC',
    availability: 'both',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'AC performance diagnosis, leak inspection, refrigerant service, and component checks.',
    details:
      'When cabin air turns warm, we inspect compressor engagement, cooling fans, pressure readings, and visible line leaks before quoting service.',
    commonSigns: [
      'AC blows warm or inconsistent air in traffic',
      'Clicking noise from the front of the engine',
      'Unusual odor or moisture inside the cabin',
      'Cooling improves only at highway speeds',
    ],
    pricingGuidance: 'Indicative range provided after confirming refrigerant type and diagnosis.',
  },
  {
    slug: 'engine-water-pump',
    title: 'Engine & Water Pump Repair',
    category: 'Engine',
    availability: 'workshop-recommended',
    availabilityLabel: 'Workshop · Select Mobile',
    summary: 'Cooling system troubleshooting, coolant leak inspection, water pump, and engine repairs.',
    details:
      'Overheating demands prompt diagnosis to prevent head gasket or block damage. Minor external components can sometimes be addressed mobile, while deeper engine and timing-driven water pump repairs are handled at the workshop.',
    commonSigns: [
      'Temperature gauge climbing above normal',
      'Sweet smell or puddles under the front of the car',
      'Steam from under the hood',
      'Whining sound from the belt-driven front cover',
    ],
    pricingGuidance: 'Indicative range confirmed after inspecting accessibility and engine layout.',
  },
  {
    slug: 'transmission',
    title: 'Transmission Service',
    category: 'Drivetrain & Tires',
    availability: 'workshop-recommended',
    availabilityLabel: 'Workshop Recommended',
    summary: 'Transmission fluid checks, shift-issue diagnostics, and mechanical consultation.',
    details:
      'We evaluate shift hesitation, slipping symptoms, and fluid condition using diagnostic tools and road-test feedback, then confirm whether the work can be performed at the workshop bay.',
    commonSigns: [
      'Delayed engagement when shifting into Drive or Reverse',
      'Hard, jerky, or slipping gear changes',
      'Transmission warning message on the dash',
      'Dark or burnt-smelling fluid underneath',
    ],
    pricingGuidance: 'Indicative range depends on diagnosis results and transmission type.',
  },
  {
    slug: 'tire-services',
    title: 'Tire Services',
    category: 'Drivetrain & Tires',
    availability: 'both',
    availabilityLabel: 'Mobile · Workshop',
    summary: 'Flat checks, tire condition assessments, spare mounting, and rotation inquiries.',
    details:
      'Call ahead with your tire size and location so we can confirm whether on-site assistance or a workshop visit is the quickest fit for your vehicle.',
    commonSigns: [
      'Low tire pressure warning light remaining on',
      'Visible puncture, sidewall damage, or low tread',
      'Noticeable vibration at speed',
      'Uneven wear needing inspection',
    ],
    pricingGuidance: 'Indicative range confirmed by phone or after reviewing your service request.',
  },
];

export interface SymptomMapping {
  symptom: string;
  likelyCheck: string;
  serviceSlug: string;
  modeNote: string;
}

export const SYMPTOMS: SymptomMapping[] = [
  {
    symptom: 'Car will not start',
    likelyCheck: 'Battery load test, terminals & starting system check',
    serviceSlug: 'battery-service',
    modeNote: 'Usually starts mobile',
  },
  {
    symptom: 'Check-engine light is on',
    likelyCheck: 'OBD-II scan & fault-code inspection',
    serviceSlug: 'engine-diagnostics',
    modeNote: 'Mobile or workshop',
  },
  {
    symptom: 'Grinding or squealing when braking',
    likelyCheck: 'Brake pad, rotor & caliper inspection',
    serviceSlug: 'brake-repair',
    modeNote: 'Mobile or workshop',
  },
  {
    symptom: 'Engine running hot or leaking coolant',
    likelyCheck: 'Cooling system & water pump inspection',
    serviceSlug: 'engine-water-pump',
    modeNote: 'Workshop often recommended',
  },
  {
    symptom: 'Clunking over bumps or loose steering',
    likelyCheck: 'Steering & suspension inspection',
    serviceSlug: 'steering-suspension',
    modeNote: 'Workshop lift preferred',
  },
  {
    symptom: 'AC blowing warm air',
    likelyCheck: 'Air conditioning pressure & fan check',
    serviceSlug: 'air-conditioning',
    modeNote: 'Mobile or workshop',
  },
];

export interface ServiceArea {
  slug: string;
  name: string;
  region: string;
  distanceNote: string;
  x: number; // schematic map x (0–100)
  y: number; // schematic map y (0–100)
  description: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    region: 'Workshop Base',
    distanceNote: '12209 Berendo Ave, CA 90044',
    x: 42,
    y: 66,
    description:
      'Home base for our physical workshop and central dispatch point for mobile mechanic calls across the basin.',
  },
  {
    slug: 'burbank',
    name: 'Burbank',
    region: 'San Fernando Valley',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 36,
    y: 18,
    description:
      'On-site diagnostics, battery service, oil changes, and straightforward brake repairs at Burbank residences and workplaces.',
  },
  {
    slug: 'glendale',
    name: 'Glendale',
    region: 'Verdugo / Northeast LA',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 48,
    y: 24,
    description:
      'Scheduled mobile service across Glendale neighborhoods, with our Los Angeles workshop available for lift-required repairs.',
  },
  {
    slug: 'universal-city',
    name: 'Universal City',
    region: 'Hollywood Hills Corridor',
    distanceNote: 'Mobile calls · Subject to parking access',
    x: 31,
    y: 30,
    description:
      'Convenient mobile diagnostics and no-start troubleshooting where safe, level parking access is available.',
  },
  {
    slug: 'west-hollywood',
    name: 'West Hollywood',
    region: 'Westside / Central LA',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 24,
    y: 44,
    description:
      'Residential driveway and office-lot mechanic visits for West Hollywood drivers who want to skip the tow truck.',
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    region: 'San Gabriel Valley',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 64,
    y: 23,
    description:
      'Mobile diagnostics, maintenance, and brake servicing across Pasadena with direct scheduling by phone or online request.',
  },
  {
    slug: 'alhambra',
    name: 'Alhambra',
    region: 'San Gabriel Valley',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 66,
    y: 41,
    description:
      'Regular service-area coverage for Alhambra driveways, workplace lots, and scheduled workshop repairs in South LA.',
  },
  {
    slug: 'monterey-park',
    name: 'Monterey Park',
    region: 'San Gabriel Valley',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 67,
    y: 52,
    description:
      'Diagnostics, fluid maintenance, battery testing, and brake inspections delivered to Monterey Park locations.',
  },
  {
    slug: 'montebello',
    name: 'Montebello',
    region: 'Gateway / SGV Border',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 72,
    y: 62,
    description:
      'Mobile auto repair and pre-quote inspections across Montebello, backed by our Los Angeles workshop bay.',
  },
  {
    slug: 'baldwin-park',
    name: 'Baldwin Park',
    region: 'East San Gabriel Valley',
    distanceNote: 'Mobile calls · Confirm slot by phone',
    x: 88,
    y: 38,
    description:
      'Service coverage for Baldwin Park vehicle owners—call or request a date online to confirm travel availability.',
  },
  {
    slug: 'florence-graham',
    name: 'Florence-Graham',
    region: 'South Los Angeles',
    distanceNote: 'Close to workshop base',
    x: 49,
    y: 74,
    description:
      'Fast access to both mobile visits and our nearby workshop bay on Berendo Ave for deeper mechanical work.',
  },
  {
    slug: 'downey',
    name: 'Downey',
    region: 'Gateway Cities',
    distanceNote: 'Mobile calls · Workshop drop-off welcome',
    x: 69,
    y: 78,
    description:
      'On-site battery, diagnostic, maintenance, and brake services across Downey residential and business locations.',
  },
  {
    slug: 'norwalk',
    name: 'Norwalk',
    region: 'Gateway Cities',
    distanceNote: 'Mobile calls · Confirm slot by phone',
    x: 83,
    y: 84,
    description:
      'Serving Norwalk drivers with clear repair guidance and pending-confirmation booking requests online.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Call or send a request',
    description: 'Describe what the vehicle is doing by phone or through the online request form.',
  },
  {
    number: '02',
    title: 'Share vehicle & location',
    description: 'Provide year, make, model, and whether you prefer mobile service or workshop drop-off.',
  },
  {
    number: '03',
    title: 'Review indicative estimate',
    description: 'Before work begins, we review the likely scope and share an indicative price range.',
  },
  {
    number: '04',
    title: 'Confirm the appointment',
    description: 'Online requests stay pending confirmation until our team accepts the date and time window.',
  },
  {
    number: '05',
    title: 'Complete the repair',
    description: 'Service is performed at your agreed location—or scheduled at our Los Angeles workshop if a lift is needed.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Service Model' | 'Booking' | 'Pricing' | 'Areas & Hours';
}

export const FAQS: FaqItem[] = [
  {
    category: 'Service Model',
    question: 'Do you come to my location, or do you have a physical workshop?',
    answer:
      'Both. JR Mobile Mechanic Repair operates a mobile service unit for on-site diagnostics, batteries, oil changes, filters, and eligible brake repairs, alongside a physical workshop at 12209 Berendo Ave, Los Angeles, CA 90044 for repairs that need a lift or extended teardown.',
  },
  {
    category: 'Booking',
    question: 'Is my online booking request immediately confirmed?',
    answer:
      'No. When you submit the online booking form, your preferred date and time window are logged as Pending Confirmation. The appointment is only confirmed after JR Mobile Mechanic Repair reviews the job and accepts it directly with you.',
  },
  {
    category: 'Pricing',
    question: 'Why are exact dollar prices not listed on the website?',
    answer:
      'Repair costs vary significantly by vehicle year, make, model, engine layout, and parts availability. Rather than publishing invented fixed prices, we review your request and share an indicative price range directly before any work begins.',
  },
  {
    category: 'Areas & Hours',
    question: 'What are your operating hours?',
    answer:
      'Operating hours are not published until finalized by the business owner. Please call (424) 309-4289 to check current availability, or submit a request online and we will follow up to confirm.',
  },
  {
    category: 'Areas & Hours',
    question: 'Which cities do you currently serve?',
    answer:
      'Our listed coverage includes Los Angeles (workshop base), Burbank, Alhambra, Glendale, Universal City, West Hollywood, Florence-Graham, Baldwin Park, Norwalk, Pasadena, Monterey Park, Montebello, and Downey.',
  },
  {
    category: 'Service Model',
    question: 'What happens if a mobile repair turns out to need a shop lift?',
    answer:
      'If an inspection shows the job requires hydraulic lift access, specialized press equipment, or extended workshop teardown, we will explain the options clearly and coordinate a scheduled drop-off at our Los Angeles workshop.',
  },
  {
    category: 'Service Model',
    question: 'Can you diagnose a check-engine light on-site?',
    answer:
      'Yes. We can bring diagnostic scanning equipment to your driveway or workplace to read trouble codes, inspect accessible engine-bay components, and outline recommended next steps.',
  },
  {
    category: 'Booking',
    question: 'Should I call or use the online form for an urgent no-start?',
    answer:
      'If your vehicle will not start or you need time-sensitive help, calling (424) 309-4289 is the fastest way to reach us. For planned maintenance or non-urgent issues, the online request form lets you send your vehicle details right away.',
  },
];

export const REPAIR_HIGHLIGHTS = [
  {
    id: 'rh-diag',
    title: 'Check-engine diagnostics on-site',
    mode: 'Mobile or Workshop',
    description:
      'Scanning trouble codes, inspecting sensor wiring, and narrowing down misfires or emissions faults before ordering parts.',
    image: MEDIA.diagnostics,
    alt: 'Mechanic using a diagnostic scanner tablet connected to an open engine bay',
  },
  {
    id: 'rh-brakes',
    title: 'Pad, rotor & caliper servicing',
    mode: 'Mobile or Workshop',
    description:
      'Clean brake assembly inspections, rotor surface checks, and torque-verified installation for daily drivers across Los Angeles.',
    image: MEDIA.brakes,
    alt: 'Serviced disc brake rotor and caliper assembly with mechanic wrench',
  },
  {
    id: 'rh-battery',
    title: '12V battery & charging verification',
    mode: 'Mobile Primary',
    description:
      'Resting voltage, cranking health, and terminal corrosion checks at your home driveway or workplace parking lot.',
    image: MEDIA.battery,
    alt: 'Mechanic testing a 12-volt vehicle battery with digital multimeter probes',
  },
  {
    id: 'rh-workshop',
    title: 'Lift-equipped workshop bay',
    mode: 'Los Angeles Workshop',
    description:
      'Suspension, water pump, and deeper mechanical repairs handled inside our dedicated physical bay when driveway work is impractical.',
    image: MEDIA.workshopBay,
    alt: 'Independent automotive workshop bay with hydraulic lift holding a commuter sedan',
  },
];
