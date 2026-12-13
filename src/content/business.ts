export type ServiceCategory = 'all' | 'diagnostics' | 'brakes' | 'electrical-maintenance';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  priceLabel: string;
  summary: string;
  problemLead: string;
  benefitLead: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  symptoms: string[];
  included: string[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  area: string;
  isColorAccent?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://abcmobilemechanicsavannah.com';

export const BUSINESS = {
  name: 'ABC Mobile Mechanic',
  tagline: 'Mobile auto repair across Savannah, Georgia.',
  city: 'Savannah',
  state: 'GA',
  country: 'United States',
  cityState: 'Savannah, GA',
  phoneDisplay: '[PHONE PLACEHOLDER: (912) 555-0148]',
  phoneHref: 'tel:+19125550148',
  whatsappDisplay: '[WHATSAPP PLACEHOLDER: +1 (912) 555-0148]',
  whatsappHref: 'https://wa.me/19125550148',
  emailDisplay: '[EMAIL PLACEHOLDER: service@abcmobilemechanicsavannah.com]',
  emailHref: 'mailto:service@abcmobilemechanicsavannah.com',
  hoursDisplay: '[HOURS PLACEHOLDER — View hours on Google Business Profile]',
  googleProfileUrl: 'https://share.google/d3j9imLVG9ReqgCng',
  bookingUrlPlaceholder: '[BOOKING LINK PLACEHOLDER]',
  licensesPlaceholder: '[LICENSE & INSURANCE DETAILS PLACEHOLDER]',
  experiencePlaceholder: '[YEARS OF EXPERIENCE PLACEHOLDER]',
  pricingPlaceholderNote: '[PRICING PLACEHOLDER — Quotes are confirmed by phone before work starts.]',
  serviceAreas: [
    'Savannah Historic District',
    'Midtown Savannah',
    'Ardsley Park',
    'Pooler',
    'Garden City',
    'Thunderbolt',
    'Isle of Hope',
    'Tybee Island',
    'Port Wentworth',
    'Richmond Hill',
    'Rincon',
  ],
  hero: {
    headline: 'Mobile Mechanic Service in Savannah, Georgia',
    subheadline:
      'Car trouble at home or work? We bring tools to your driveway and share a clear quote before we start.',
    primaryCtaLabel: 'Call for a Quote',
    secondaryCtaLabel: 'Request a Quote',
    trustNote: 'Hours & customer reviews listed on our Google Business Profile',
    frames: [
      {
        src: '/images/diagnostics-savannah.webp',
        alt: 'Mobile mechanic holding a wireless diagnostic tablet beside a modern sedan in a sunny Savannah driveway',
        label: 'Diagnostics',
      },
      {
        src: '/images/brake-service.webp',
        alt: 'Mechanic installing new ceramic brake pads on a modern vented disc brake rotor',
        label: 'Brakes',
      },
      {
        src: '/images/savannah-van-street.webp',
        alt: 'White mobile mechanic service van parked beside a modern SUV on a sunny Savannah street with live oak trees',
        label: 'Savannah On-Site',
        isAccent: true,
      },
      {
        src: '/images/battery-testing.webp',
        alt: 'Mechanic testing a modern car battery using a digital tester with red clamps',
        label: 'Battery & Starting',
      },
      {
        src: '/images/engine-maintenance.webp',
        alt: 'Mechanic servicing a modern aluminum engine bay with a torque wrench in a driveway',
        label: 'Engine & Belts',
      },
    ],
  },
  servicesSection: {
    index: '01 — Services',
    headline: 'Repairs Done at Your Driveway',
    intro:
      'Skip the tow truck and waiting room. Call us for a straight quote based on your car and problem.',
    featuredImage: '/images/diagnostics-savannah.webp',
    featuredImageAlt: 'Mobile mechanic running an on-site check engine diagnostic scan in Savannah',
    categories: [
      { id: 'all' as ServiceCategory, label: 'All Services' },
      { id: 'diagnostics' as ServiceCategory, label: 'Diagnostics & Inspection' },
      { id: 'brakes' as ServiceCategory, label: 'Brakes & Maintenance' },
      { id: 'electrical-maintenance' as ServiceCategory, label: 'Starting & Cooling' },
    ],
  },
  services: [
    {
      slug: 'battery-and-starting',
      title: 'Battery, Alternator & Starter Repair',
      shortTitle: 'Battery & Starting',
      category: 'electrical-maintenance',
      categoryLabel: 'Starting & Charging',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Testing, battery replacement, starter swaps, and alternator work where you are parked.',
      problemLead: 'Car clicks or stays silent when you turn the key?',
      benefitLead: 'We test your battery, starter, and alternator on site so you do not buy parts you do not need.',
      seoTitle: 'Mobile Battery, Starter & Alternator Repair in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Car will not start in Savannah, GA? ABC Mobile Mechanic tests and replaces batteries, starters, and alternators at your home, office, or parking lot.',
      image: '/images/battery-testing.webp',
      imageAlt: 'Mechanic testing a modern car battery with a digital analyzer in Savannah',
      symptoms: [
        'Rapid clicking noise when turning the key',
        'Dashboard lights flicker or stay dim',
        'Battery dies again right after a jump start',
        'Battery warning light stays on while driving',
      ],
      included: [
        'Battery load and voltage check',
        'Alternator charging output test',
        'Terminal cleaning and cable inspection',
        'On-site battery, starter, or alternator replacement',
      ],
      faq: [
        {
          question: 'Can you test if it is the battery or the alternator before replacing parts?',
          answer: 'Yes. We test the battery, starter draw, and alternator output first.',
        },
        {
          question: 'Do I need a tow if my car will not start at work?',
          answer: 'Usually no. Most starting and battery jobs finish right in your parking spot.',
        },
      ],
    },
    {
      slug: 'brake-service',
      title: 'Mobile Brake Pad & Rotor Replacement',
      shortTitle: 'Brakes & Rotors',
      category: 'brakes',
      categoryLabel: 'Brakes',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Front and rear brake pad replacement, rotor changes, and caliper checks in your driveway.',
      problemLead: 'Hearing squealing, grinding, or feeling vibration when you stop?',
      benefitLead: 'We replace worn pads and rotors safely at your home before rotor damage gets worse.',
      seoTitle: 'Mobile Brake Repair & Rotor Replacement in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Squeaking or grinding brakes in Savannah, GA? Get mobile brake pad and rotor replacement done at your driveway by ABC Mobile Mechanic.',
      image: '/images/brake-service.webp',
      imageAlt: 'Mechanic installing brake pads on a modern vented disc rotor and caliper',
      symptoms: [
        'High-pitched squeal when pressing the brake pedal',
        'Grinding sound or rough metal feel at low speeds',
        'Steering wheel shakes while braking',
        'Vehicle pulls to one side when stopping',
      ],
      included: [
        'Pad thickness and rotor wear measurement',
        'Front or rear brake pad replacement',
        'Rotor replacement when worn or warped',
        'Caliper slide pin cleaning and lubrication',
      ],
      faq: [
        {
          question: 'Can brakes really be changed in a driveway?',
          answer: 'Yes. We carry heavy-duty jacks, jack stands, and torque tools on our van.',
        },
        {
          question: 'How do I know if I need rotors too?',
          answer: 'We measure rotor thickness and inspect grooves on site, then share your options.',
        },
      ],
    },
    {
      slug: 'engine-diagnostics',
      title: 'Check Engine Light & On-Site Diagnostics',
      shortTitle: 'Engine Diagnostics',
      category: 'diagnostics',
      categoryLabel: 'Diagnostics',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Full scan tool testing and hands-on troubleshooting for warning lights and rough running.',
      problemLead: 'Check engine light on or engine running rough?',
      benefitLead: 'We go beyond free code reads to test the actual cause at your location.',
      seoTitle: 'Mobile Check Engine Light Diagnostics in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Need check engine light diagnostics in Savannah, GA? ABC Mobile Mechanic runs full scan tool and hands-on testing at your location.',
      image: '/images/diagnostics-savannah.webp',
      imageAlt: 'Mobile mechanic using a wireless diagnostic tablet on a modern sedan in Savannah',
      symptoms: [
        'Steady or flashing check engine light',
        'Engine misfires, shakes, or stalls at red lights',
        'Sudden drop in fuel mileage',
        'Hard starts on warm or cool mornings',
      ],
      included: [
        'Full system OBD-II fault code and live data scan',
        'Visual check of wiring, vacuum lines, and sensors',
        'Clear plain-English explanation of what failed',
        'Written or verbal repair quote before any fix',
      ],
      faq: [
        {
          question: 'How is this different from a parts store code scan?',
          answer: 'A parts store reads a code. We test sensors, wiring, and parts to find the real fault.',
        },
        {
          question: 'Can you come to Pooler or Richmond Hill for diagnostics?',
          answer: 'Yes. We cover Savannah and nearby towns including Pooler and Richmond Hill.',
        },
      ],
    },
    {
      slug: 'oil-and-maintenance',
      title: 'Oil Change & Scheduled Maintenance',
      shortTitle: 'Oil & Maintenance',
      category: 'brakes',
      categoryLabel: 'Maintenance',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Clean driveway oil and filter changes, wiper blades, air filters, and fluid top-offs.',
      problemLead: 'Too busy to sit at an oil change shop on your day off?',
      benefitLead: 'Keep working or stay home while we service your oil, filters, and vital fluids.',
      seoTitle: 'Mobile Oil Change & Maintenance in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Schedule a driveway oil change and fluid check in Savannah, GA. Clean service with no waiting room through ABC Mobile Mechanic.',
      image: '/images/savannah-van-wide.webp',
      imageAlt: 'Modern mobile mechanic service van parked on a sunny Savannah street ready for maintenance',
      symptoms: [
        'Dashboard oil reminder light or overdue sticker',
        'Dark, low, or gritty engine oil on the dipstick',
        'Sluggish acceleration from a clogged air filter',
        'Streaking wiper blades in Savannah rainstorms',
      ],
      included: [
        'Engine oil drain and fresh filter installation',
        'Oil drip mats so your driveway stays spotless',
        'Under-hood fluid level and belt check',
        'Engine air and cabin filter check',
      ],
      faq: [
        {
          question: 'Will oil spill on my driveway?',
          answer: 'No. We use heavy catch pans and spill mats and take all used oil with us.',
        },
        {
          question: 'Can you service two family cars in one visit?',
          answer: 'Yes. Let us know both vehicles when you call for your quote.',
        },
      ],
    },
    {
      slug: 'pre-purchase-inspection',
      title: 'Mobile Pre-Purchase Vehicle Inspection',
      shortTitle: 'Pre-Purchase Inspection',
      category: 'diagnostics',
      categoryLabel: 'Inspection',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Independent on-site inspection before you buy a used car from a seller or lot in Savannah.',
      problemLead: 'Looking at a used car and worried about hidden repairs?',
      benefitLead: 'We meet you at the car, check engine, frame, and codes, and tell you what it really needs.',
      seoTitle: 'Mobile Pre-Purchase Car Inspection in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Buying a used car in Savannah, GA? Book an on-site mobile pre-purchase inspection with ABC Mobile Mechanic before you pay.',
      image: '/images/savannah-van-street.webp',
      imageAlt: 'Mobile mechanic inspecting a modern SUV engine bay beside a service van in Savannah',
      symptoms: [
        'Seller will not let you take the car to a shop',
        'Freshly washed engine bay hiding possible leaks',
        'Recently cleared check engine codes',
        'Unsure if brakes, tires, or suspension need work',
      ],
      included: [
        'Computer scan for stored or recently cleared codes',
        'Under-hood leak, belt, fluid, and battery check',
        'Brake, tire, and visible rust or frame inspection',
        'Honest walk-through of urgent vs. minor items',
      ],
      faq: [
        {
          question: 'Can you meet me at a private seller or small dealership?',
          answer: 'Yes, anywhere in Savannah and nearby areas as long as the seller agrees.',
        },
        {
          question: 'Do you tell me if I should walk away?',
          answer: 'Yes. We give you straight facts so you can decide or negotiate.',
        },
      ],
    },
    {
      slug: 'belts-hoses-cooling',
      title: 'Belts, Hoses & Cooling System Repair',
      shortTitle: 'Belts & Cooling',
      category: 'electrical-maintenance',
      categoryLabel: 'Engine & Cooling',
      priceLabel: '[PRICE PLACEHOLDER — Call for quote]',
      summary: 'Serpentine belt, radiator hose, thermostat, and coolant leak repairs at your location.',
      problemLead: 'Engine temperature climbing or belt squealing under the hood?',
      benefitLead: 'Fix coolant leaks and worn belts at your driveway before overheating damages your engine.',
      seoTitle: 'Mobile Belts, Hoses & Cooling System Repair in Savannah, GA | ABC Mobile Mechanic',
      seoDescription:
        'Overheating engine or squealing belt in Savannah, GA? ABC Mobile Mechanic fixes serpentine belts, radiator hoses, and coolant leaks on site.',
      image: '/images/engine-maintenance.webp',
      imageAlt: 'Mechanic servicing a modern engine bay with a torque wrench in a residential driveway',
      symptoms: [
        'Temperature gauge rising in Savannah traffic',
        'Sweet smell or green/orange puddle under the car',
        'Loud squeal from the front of the engine at startup',
        'Cracked, glazed, or frayed rubber drive belt',
      ],
      included: [
        'Cooling system pressure and hose leak check',
        'Serpentine belt and tensioner inspection',
        'On-site belt, radiator hose, or thermostat replacement',
        'Coolant refill and air bleed check',
      ],
      faq: [
        {
          question: 'Should I drive if my car is overheating?',
          answer: 'No. Pull over safely and let the engine cool, then call us for a quote.',
        },
        {
          question: 'How fast can a broken serpentine belt be replaced?',
          answer: 'Once we confirm your vehicle belt size, most replacements finish in one visit.',
        },
      ],
    },
  ] as ServiceItem[],
  reviewsSection: {
    index: '02 — Reviews',
    headline: 'Verified Customer Feedback',
    summary:
      'We do not post fake reviews. Check our live Savannah customer reviews directly on Google Business Profile.',
    placeholderNotice:
      '[REVIEWS PLACEHOLDER — Replace with copied real customer quotes once verified, or keep the direct Google Business Profile link below.]',
    cards: [
      {
        id: 'review-1',
        author: '[CUSTOMER NAME PLACEHOLDER]',
        area: 'Savannah, GA',
        service: 'Diagnostic & Repair',
        quote:
          '[REVIEW PLACEHOLDER — Add a real customer review from your Google Business Profile here.]',
      },
      {
        id: 'review-2',
        author: '[CUSTOMER NAME PLACEHOLDER]',
        area: 'Pooler / Garden City',
        service: 'Brake or Battery Service',
        quote:
          '[REVIEW PLACEHOLDER — Add a second real customer review from your Google Business Profile here.]',
      },
      {
        id: 'review-3',
        author: '[CUSTOMER NAME PLACEHOLDER]',
        area: 'Midtown Savannah',
        service: 'On-Site Maintenance',
        quote:
          '[REVIEW PLACEHOLDER — Add a third real customer review from your Google Business Profile here.]',
      },
    ],
  },
  whyUsSection: {
    index: '03 — Why Us & Areas',
    headline: 'One Service Van. Right to Your Curb.',
    subheadline:
      'No waiting rooms, no tow bills, and no surprise shop add-ons. You talk directly to the mechanic working on your car.',
    wideImage: '/images/savannah-van-wide.webp',
    wideImageAlt: 'Modern white mobile mechanic service van loaded with organized tools on a sunny Savannah street',
    pillars: [
      {
        number: '01',
        title: 'You Stay Where You Are',
        text: 'We work in your driveway, apartment lot, or office parking space across Savannah.',
      },
      {
        number: '02',
        title: 'Quote Before Any Work',
        text: 'You hear what failed and agree to the price before we turn a wrench.',
      },
      {
        number: '03',
        title: 'Skip the Tow Truck',
        text: 'Save towing fees on dead batteries, bad starters, snapped belts, and brake jobs.',
      },
      {
        number: '04',
        title: 'Local Coastal Coverage',
        text: 'Serving Savannah neighborhoods plus Pooler, Tybee Island, Thunderbolt, and Richmond Hill.',
      },
    ],
  },
  aboutSection: {
    index: 'About ABC Mobile Mechanic',
    headline: 'Built for Savannah Drivers Who Need Straight Answers',
    story: [
      'Car trouble rarely happens near a repair shop. Sitting at a shop all day or paying for a tow makes a bad morning worse.',
      'ABC Mobile Mechanic brings commercial diagnostic tools, jacks, and hand tools straight to your driveway or workplace in Savannah, Georgia.',
      'Before replacing any part, we inspect the symptom, explain the fix in plain English, and confirm your quote.',
    ],
    credentials: [
      { label: 'Service Area', value: 'Savannah, GA & surrounding Chatham / Effingham / Bryan towns' },
      { label: 'Experience', value: '[YEARS OF EXPERIENCE PLACEHOLDER]' },
      { label: 'Credentials', value: '[LICENSE & INSURANCE DETAILS PLACEHOLDER]' },
      { label: 'Google Profile', value: 'Listed on Google Business Profile' },
    ],
  },
  gallery: [
    {
      id: 'g-1',
      src: '/images/savannah-van-street.webp',
      alt: 'Mobile mechanic service van parked next to a modern SUV under Savannah live oaks',
      caption: 'On-site SUV inspection under Savannah live oaks',
      area: 'Historic District, Savannah',
      isColorAccent: true,
    },
    {
      id: 'g-2',
      src: '/images/diagnostics-savannah.webp',
      alt: 'Mobile mechanic running wireless engine diagnostics in a sunny driveway',
      caption: 'Check engine scan and live sensor testing',
      area: 'Midtown Savannah',
    },
    {
      id: 'g-3',
      src: '/images/brake-service.webp',
      alt: 'Technician fitting new ceramic brake pads on a modern rotor',
      caption: 'Brake pad, rotor, and caliper service',
      area: 'Ardsley Park, Savannah',
    },
    {
      id: 'g-4',
      src: '/images/battery-testing.webp',
      alt: 'Digital battery and alternator load test on a late-model SUV',
      caption: 'Battery and charging system testing',
      area: 'Pooler, GA',
    },
    {
      id: 'g-5',
      src: '/images/engine-maintenance.webp',
      alt: 'Mechanic torquing engine hardware in a residential driveway',
      caption: 'Engine maintenance, belts, and cooling checks',
      area: 'Garden City, GA',
    },
    {
      id: 'g-6',
      src: '/images/savannah-van-wide.webp',
      alt: 'Mobile mechanic service van with open doors showing modular tool drawers in Savannah',
      caption: 'Service van stocked for driveway and roadside repairs',
      area: 'Thunderbolt & Isle of Hope',
    },
  ] as GalleryPhoto[],
  faqs: [
    {
      question: 'What areas around Savannah do you cover?',
      answer:
        'We serve Savannah, Historic District, Midtown, Ardsley Park, Pooler, Garden City, Thunderbolt, Isle of Hope, Tybee Island, Port Wentworth, Richmond Hill, and Rincon.',
    },
    {
      question: 'How do your prices and quotes work?',
      answer:
        'Every repair depends on your car year, make, model, and parts. Call or send the quote form for a clear estimate before work starts. [PRICE PLACEHOLDER]',
    },
    {
      question: 'What are your opening hours?',
      answer:
        '[HOURS PLACEHOLDER] Current hours are listed on our Google Business Profile link. Call anytime to check same-day or next-day availability.',
    },
    {
      question: 'Can you work at my apartment complex or workplace parking lot?',
      answer:
        'Yes, as long as your property or employer allows a service van to park beside your car safely.',
    },
    {
      question: 'What repairs cannot be done in a driveway?',
      answer:
        'Major jobs requiring a full shop lift, transmission rebuilds, or alignments need a stationary shop. We will tell you upfront if a shop lift is required.',
    },
    {
      question: 'Do I pay before you look at my car?',
      answer:
        'Call us first to discuss the symptom and diagnostic visit fee. You always approve repair costs before parts are installed.',
    },
  ] as FaqItem[],
  contactSection: {
    index: '05 — Contact & Quote',
    headline: 'Call or Request a Quote',
    intro: 'Tell us your car, where it is parked in Savannah, and what is happening.',
  },
  privacyPolicy: {
    lastUpdated: 'December 2026',
    sections: [
      {
        title: 'What Information You Share',
        body: 'When you fill out the quote form, you share your name, phone number or email, vehicle details, and Savannah neighborhood so we can give you an accurate repair quote.',
      },
      {
        title: 'How We Use Your Details',
        body: 'We use your contact details only to answer your repair request, confirm appointment timing, and send your quote. We never sell or rent your phone number or email.',
      },
      {
        title: 'Google Business Profile & Maps',
        body: 'Opening our Google Business Profile link or loading the optional Savannah service map connects to Google services under their own privacy policies. Maps only load if you click to view them.',
      },
      {
        title: 'Questions or Removal Requests',
        body: 'Want your message removed? Call or email us using the contact details on our Contact page.',
      },
    ],
  },
};
