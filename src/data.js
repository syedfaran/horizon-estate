export const PROPERTIES = [
  // BUY (Exact 6 from Dribbble shot)
  {
    id: 'serenity-tower',
    category: 'buy',
    title: 'Serenity Tower',
    price: 340000,
    priceLabel: '$340,000',
    country: 'USA',
    location: 'USA/California/Los Angeles',
    type: 'New property',
    size: 300,
    floors: 1,
    beds: 6,
    baths: 2,
    image: './images/prop-serenity.jpg',
    description:
      'Minimalist concrete and glass residence perched above Los Angeles with seamless indoor-outdoor entertaining terraces, floor-to-ceiling glazing, and architectural privacy.',
    features: ['Heated Infinity Terrace', 'Smart Climate Control', 'Private Courtyard', 'EV Charging Garage']
  },
  {
    id: 'island-retreat',
    category: 'buy',
    title: 'Island Retreat',
    price: 220000,
    priceLabel: '$220,000',
    country: 'Caribbean',
    location: 'Caribbean/Bahamas/Exuma',
    type: 'Resale',
    size: 250,
    floors: 1,
    beds: 4,
    baths: 1,
    image: './images/prop-island.jpg',
    description:
      'Contemporary white beachfront sanctuary overlooking turquoise Exuma waters with a dark reflective infinity pool, shaded pergola lounge, and direct beach access.',
    features: ['Direct Beachfront', 'Reflective Pool', 'Solar Ready', 'Private Dock Access']
  },
  {
    id: 'mountain-lodge',
    category: 'buy',
    title: 'Mountain Lodge',
    price: 500000,
    priceLabel: '$500,000',
    country: 'USA',
    location: 'USA/Colorado/Aspen',
    type: 'New property',
    size: 400,
    floors: 3,
    beds: 6,
    baths: 3,
    image: './images/prop-mountain.jpg',
    description:
      'Three-story alpine architectural residence in Aspen combining crisp white stucco, natural stone, and panoramic mountain-facing glass balconies.',
    features: ['Ski-In Access', '3-Story Elevator', 'Radiant Floor Heating', 'Panoramic Roof Deck']
  },
  {
    id: 'comporta-beach-lux',
    category: 'buy',
    title: 'Comporta Beach Lux',
    price: 296000,
    priceLabel: '$296,000',
    country: 'Portugal',
    location: 'Portugal/Lisbon Coast/Comporta',
    type: 'New property',
    size: 230,
    floors: 1,
    beds: 6,
    baths: 3,
    image: './images/invest-azura.jpg',
    description:
      'Sun-drenched Portuguese coastal estate featuring pitched whitewashed volumes, tranquil courtyard pool, and natural pine-dune surroundings.',
    features: ['Saltwater Pool', 'Outdoor Kitchen', 'Guest Pavilion', 'Coastal Trail Access']
  },
  {
    id: 'tulum-eco-retreat',
    category: 'buy',
    title: 'Tulum Eco Retreat',
    price: 450000,
    priceLabel: '$450,000',
    country: 'Mexico',
    location: 'Mexico/Yucatan/Tulum',
    type: 'New property',
    size: 150,
    floors: 1,
    beds: 3,
    baths: 1,
    image: './images/prop-tulum.jpg',
    description:
      'Warm minimalist chukum-plaster and limestone sanctuary nestled in lush Yucatan jungle with twilight ambient lighting and bespoke timber joinery.',
    features: ['Rainwater Harvesting', 'Jungle Plunge Pool', 'Natural Limestone', 'Solar Microgrid']
  },
  {
    id: 'azura-villa',
    category: 'buy',
    title: 'Azura Villa',
    price: 470000,
    priceLabel: '$470,000',
    country: 'Greece',
    location: 'Greece/Cyclades/Mykonos',
    type: 'New property',
    size: 400,
    floors: 2,
    beds: 6,
    baths: 2,
    image: './images/prop-azura.jpg',
    description:
      'Iconic Cycladic stone-and-plaster villa in Mykonos with shaded timber pergola, wind-sheltered sea terrace, and sculptural infinity pool.',
    features: ['Aegean Sea View', 'Timber Pergola', 'Concierge Ready', 'Helipad Proximity']
  },

  // RENT
  {
    id: 'malibu-glass-pavilion',
    category: 'rent',
    title: 'Malibu Glass Pavilion',
    price: 4200,
    priceLabel: '$4,200/mo',
    country: 'USA',
    location: 'USA/California/Malibu',
    type: 'Furnished',
    size: 280,
    floors: 1,
    beds: 4,
    baths: 2,
    image: './images/prop-serenity.jpg',
    description:
      'Turnkey architectural lease steps from Carbon Beach with seamless glass walls, curated designer furnishings, and private courtyard dining.',
    features: ['Turnkey Furnished', 'Ocean Breeze Terrace', 'Weekly Maintenance', 'Flexible 6-12m Term']
  },
  {
    id: 'aegean-horizon-suite',
    category: 'rent',
    title: 'Aegean Horizon Suite',
    price: 3800,
    priceLabel: '$3,800/mo',
    country: 'Greece',
    location: 'Greece/Cyclades/Mykonos',
    type: 'Seasonal',
    size: 210,
    floors: 2,
    beds: 3,
    baths: 2,
    image: './images/invest-azura.jpg',
    description:
      'Cliffside Cycladic residence available for seasonal or annual lease with infinity pool, private chef kitchen, and panoramic sunset orientation.',
    features: ['Private Chef Kitchen', 'Infinity Pool', 'Concierge Service', 'Airport Transfer']
  },
  {
    id: 'tuscany-cypress-villa',
    category: 'rent',
    title: 'Tuscany Cypress Villa',
    price: 5100,
    priceLabel: '$5,100/mo',
    country: 'Italy',
    location: 'Italy/Tuscany/Siena',
    type: 'Furnished',
    size: 360,
    floors: 2,
    beds: 5,
    baths: 3,
    image: './images/invest-serenity.jpg',
    description:
      'Restored stone-and-glass estate amidst rolling Tuscan vineyards with heated pool, wine cellar, and high-speed fiber connectivity.',
    features: ['Wine Cellar', 'Vineyard Views', 'Heated Pool', 'Fiber Workspace']
  },

  // NEW DEVELOPMENTS
  {
    id: 'obsidian-cantilever',
    category: 'new-developments',
    title: 'Obsidian Cantilever',
    price: 495000,
    priceLabel: '$495,000',
    country: 'USA',
    location: 'USA/California/Beverly Hills',
    type: 'Pre-sale',
    size: 460,
    floors: 2,
    beds: 5,
    baths: 4,
    image: './images/hero-villa.jpg',
    description:
      'Flagship matte-black architectural development featuring cantilevered glass decks, bespoke timber soffits, and private collector motor court.',
    features: ['Q4 2026 Delivery', 'Collector Garage', 'Zero-Edge Pool', '10-Yr Structural Warranty']
  },
  {
    id: 'monolith-residences',
    category: 'new-developments',
    title: 'Monolith Residences',
    price: 390000,
    priceLabel: '$390,000',
    country: 'Spain',
    location: 'Spain/Andalusia/Malaga',
    type: 'New property',
    size: 310,
    floors: 2,
    beds: 4,
    baths: 3,
    image: './images/process-home.jpg',
    description:
      'Boutique collection of 8 geometric white-and-charcoal villas overlooking the Costa del Sol with private plunge pools and acoustic glazing.',
    features: ['Energy Class A+', 'Private Plunge Pool', 'Gated Enclave', 'Smart Home OS']
  },
  {
    id: 'costa-sol-pavilion',
    category: 'new-developments',
    title: 'Costa Sol Pavilion',
    price: 325000,
    priceLabel: '$325,000',
    country: 'Spain',
    location: 'Spain/Andalusia/Marbella',
    type: 'Pre-sale',
    size: 240,
    floors: 1,
    beds: 4,
    baths: 2,
    image: './images/prop-azura.jpg',
    description:
      'Single-level Mediterranean pavilion crafted in white lime plaster and travertine stone, minutes from Marbella marinas.',
    features: ['Travertine Finishes', 'Private Garden', 'Solar Heating', 'Turnkey Package']
  },

  // COMMERCIAL PROPERTIES
  {
    id: 'soho-atelier-hq',
    category: 'commercial',
    title: 'Atrium Design HQ',
    price: 480000,
    priceLabel: '$480,000',
    country: 'USA',
    location: 'USA/New York/Manhattan',
    type: 'Commercial',
    size: 520,
    floors: 3,
    beds: 8,
    baths: 4,
    image: './images/prop-mountain.jpg',
    description:
      'Architectural mixed-use flagship building suited for boutique family offices, private galleries, or luxury hospitality showrooms.',
    features: ['Triple-Height Lobby', 'Private Terrace', 'Freight Access', '8.2% Projected Cap']
  },
  {
    id: 'lisbon-boutique-hotel',
    category: 'commercial',
    title: 'Comporta Boutique Suites',
    price: 440000,
    priceLabel: '$440,000',
    country: 'Portugal',
    location: 'Portugal/Lisbon Coast/Comporta',
    type: 'Hospitality',
    size: 480,
    floors: 1,
    beds: 8,
    baths: 6,
    image: './images/invest-azura.jpg',
    description:
      'Turnkey 6-suite coastal hospitality asset with central courtyard pool, wellness pavilion, and strong year-round occupancy.',
    features: ['6 Guest Suites', 'Hospitality License', 'Wellness Deck', 'Turnkey Operator']
  },
  {
    id: 'exuma-marina-club',
    category: 'commercial',
    title: 'Exuma Marina Club',
    price: 375000,
    priceLabel: '$375,000',
    country: 'Caribbean',
    location: 'Caribbean/Bahamas/Exuma',
    type: 'Hospitality',
    size: 380,
    floors: 1,
    beds: 6,
    baths: 4,
    image: './images/prop-island.jpg',
    description:
      'Private waterfront hospitality retreat with mooring slips, sunset bar lounge, and proven luxury charter demand.',
    features: ['Deepwater Mooring', 'Sunset Lounge', 'Tax-Advantaged Zone', 'Charter Ready']
  }
];

export const PROCESS_STEPS = [
  {
    id: 'buying',
    label: 'Property Buying Services',
    title: 'Property Buying Services',
    description:
      'Assistance in finding, negotiating, and purchasing residential, commercial, or investment properties across Milton and the GTA, backed by thorough market research.',
    image: './images/process-home.jpg',
    floorplanLabel: '01 · RESIDENTIAL & COMMERCIAL ACQUISITION',
    floorplanCode: 'ROD-01 · BUYER ADVISORY'
  },
  {
    id: 'renovation',
    label: 'Home Renovation Consultation',
    title: 'Home Renovation Consultation',
    description:
      'Expert advice and guidance on property renovation projects, including realistic budget planning, architectural design recommendations, and vetted contractor selection.',
    image: './images/prop-serenity.jpg',
    floorplanLabel: '02 · VALUE-ADD & RENOVATION',
    floorplanCode: 'ROD-02 · DESIGN & BUDGET'
  },
  {
    id: 'investment',
    label: 'Real Estate Investment Analysis',
    title: 'Real Estate Investment Analysis',
    description:
      'Comprehensive analysis of high-potential resale and pre-construction opportunities, complete with financial projections, cashflow modeling, and risk assessments.',
    image: './images/invest-serenity.jpg',
    floorplanLabel: '03 · PORTFOLIO & IRR MODELING',
    floorplanCode: 'ROD-03 · INVESTOR BRIEF'
  },
  {
    id: 'management',
    label: 'Property Management',
    title: 'Property Management',
    description:
      'End-to-end oversight of daily rental operations, including rent collection, preventative maintenance, and tenant relations for hassle-free ownership.',
    image: './images/prop-azura.jpg',
    floorplanLabel: '04 · TURNKEY ASSET STEWARDSHIP',
    floorplanCode: 'ROD-04 · RENTAL OPERATIONS'
  },
  {
    id: 'mortgage',
    label: 'Mortgage & Financing Help',
    title: 'Mortgage & Financing Help',
    description:
      'Connecting buyers with trusted mortgage lenders, securing competitive financing terms, and advising on structuring options to make every purchase accessible.',
    image: './images/prop-mountain.jpg',
    floorplanLabel: '05 · LENDER & FINANCING STRATEGY',
    floorplanCode: 'ROD-05 · CAPITAL ADVISORY'
  }
];

export const AGENTS = [
  {
    id: 'syed-kamran',
    name: 'Syed Kamran',
    role: 'Realtor · 15+ Years Experience',
    rating: '5.0',
    reviews: 150,
    phoneDisplay: '(647) 403-7979',
    phoneFull: '(647) 403-7979',
    email: 'syed.kamran@century21.ca',
    image: './images/syed-kamran.png'
  },
  {
    id: 'asif-shahzad',
    name: 'Asif Shahzad',
    role: 'Realtor · Century 21 Green Realty',
    rating: '5.0',
    reviews: 138,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'asif.shahzad@c21.ca',
    image: './images/agent-asif.png'
  },
  {
    id: 'inam-sherwani',
    name: 'Inam Sherwani',
    role: 'Realtor · Century 21 Green Realty',
    rating: '4.9',
    reviews: 112,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'inam90@gmail.com',
    image: './images/agent-inam.png'
  },
  {
    id: 'shahzad-anjum',
    name: 'Shahzad Anjum',
    role: 'Realtor · Milton Luxury Homes',
    rating: '4.9',
    reviews: 98,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'shahzad.anjum@century21.ca',
    image: './images/agent-shahzad.png'
  },
  {
    id: 'muhammad-khurram',
    name: 'Muhammad Khurram',
    role: 'Realtor · Century 21 Green Realty',
    rating: '4.9',
    reviews: 94,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'muhammad.khurram@century21.ca',
    image: './images/agent-khurram.png'
  },
  {
    id: 'haris-naz',
    name: 'Haris Naz',
    role: 'Realtor · Century 21 Green Realty',
    rating: '4.8',
    reviews: 86,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'haris.naz@century21.ca',
    image: './images/agent-haris.png'
  },
  {
    id: 'abdul-jabar-anjum',
    name: 'Abdul Jabar Anjum',
    role: 'Realtor · Century 21 Green Realty',
    rating: '4.8',
    reviews: 79,
    phoneDisplay: '(647) 848-5555',
    phoneFull: '(647) 848-5555',
    email: 'abduljabbar.anjum@century21.ca',
    image: './images/agent-jabbar.png'
  }
];

export const KPI_CHARTS = [
  {
    id: 'total-return',
    label: 'Total return',
    value: '19%',
    bars: [
      { period: '2017', height: 48, display: '15.2%' },
      { period: '2018', height: 56, display: '16.8%' },
      { period: '2019', height: 64, display: '18.1%' },
      { period: '2020', height: 46, display: '14.9%' },
      { period: '2021', height: 60, display: '17.4%' },
      { period: '2022', height: 68, display: '19.3%' },
      { period: '2023', height: 54, display: '16.5%' },
      { period: '2024', height: 70, display: '19.8%' },
      { period: '2025', height: 64, display: '18.9%' },
      { period: '2026', height: 50, display: '19.0%' }
    ]
  },
  {
    id: 'net-cashflow',
    label: 'Cumulative net cashflow',
    value: '$820,000',
    bars: [
      { period: 'Y1', height: 14, display: '$64,000' },
      { period: 'Y2', height: 22, display: '$128,000' },
      { period: 'Y3', height: 20, display: '$194,000' },
      { period: 'Y4', height: 28, display: '$275,000' },
      { period: 'Y5', height: 34, display: '$368,000' },
      { period: 'Y6', height: 40, display: '$460,000' },
      { period: 'Y7', height: 46, display: '$554,000' },
      { period: 'Y8', height: 58, display: '$645,000' },
      { period: 'Y9', height: 68, display: '$738,000' },
      { period: 'Y10', height: 76, display: '$820,000' }
    ]
  },
  {
    id: 'average-irr',
    label: 'Average IRR',
    value: '14%',
    bars: [
      { period: 'Q1', height: 16, display: '10.4%' },
      { period: 'Q2', height: 48, display: '14.2%' },
      { period: 'Q3', height: 28, display: '12.0%' },
      { period: 'Q4', height: 38, display: '13.1%' },
      { period: 'Q5', height: 26, display: '11.8%' },
      { period: 'Q6', height: 66, display: '16.5%' },
      { period: 'Q7', height: 46, display: '14.0%' },
      { period: 'Q8', height: 24, display: '11.5%' },
      { period: 'Q9', height: 42, display: '13.8%' },
      { period: 'Q10', height: 56, display: '15.2%' }
    ]
  }
];

export const INVESTMENT_OFFERS = [
  {
    id: 'invest-azura',
    title: 'Azura Villa',
    location: 'Greece/Cyclades/Mykonos',
    size: 650,
    floors: 2,
    beds: 8,
    baths: 2,
    description:
      'More than a residence — a curated living concept. Enjoy private concierge, peaceful courtyards, and custom interiors for daily life.',
    investLabel: 'Invest',
    investAmount: '$7,000',
    irr: '10%',
    returnAmount: '$11,275',
    image: './images/invest-azura.jpg'
  },
  {
    id: 'invest-serenity',
    title: 'Serenity Harbor',
    location: 'Italy/Tuscany/Siena',
    size: 550,
    floors: 3,
    beds: 8,
    baths: 3,
    description:
      'A tranquil retreat set amidst rolling hills, with lush gardens, a pool, and stunning countryside views, ideal for relaxation and events.',
    investLabel: 'Acquire',
    investAmount: '$9,500',
    irr: '12%',
    returnAmount: '$14,500',
    image: './images/invest-serenity.jpg'
  },
  {
    id: 'invest-ocean',
    title: 'Ocean Breeze Retreat',
    location: 'Spain/Andalusia/Malaga',
    size: 150,
    floors: 1,
    beds: 4,
    baths: 1,
    description:
      'A chic coastal villa offering beach access, amenities, and breathtaking ocean views, designed for an ideal seaside retreat.',
    investLabel: 'Invest',
    investAmount: '$15,000',
    irr: '15%',
    returnAmount: '$22,000',
    image: './images/prop-azura.jpg'
  }
];
