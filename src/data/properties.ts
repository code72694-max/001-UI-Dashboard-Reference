export interface PropertyMetrics {
  id: string;
  name: string;
  location: string;
  image: string;
  rentalIndex: {
    index: number;
    momChange: number;
    yoyChange: number;
    gaugeRatio: number; // 0 to 1
  };
  revenue: {
    totalLabel: string;
    totalNumeric: number;
    changePct: number;
    arcProgress: number; // 0 to 1
  };
  spaces: {
    tenants: number;
    commercialOccupied: number;
    commercialTotal: number;
    residentialOccupied: number;
    residentialTotal: number;
    commercialPct: number;
    commercialDelta: number;
    residentialPct: number;
    residentialDelta: number;
  };
  sqft: string;
  occupancyPct: number;
  leasedPct: number;
}

export interface SimilarProperty {
  id: string;
  name: string;
  sqft: string;
  oocPct: number;
  leasedPct: number;
  commercialSpaces: {
    count: number;
    trend: 'down' | 'up';
    momChange: number;
    fillRatio: number;
  };
  residentialUnits: {
    count: number;
    trend: 'up' | 'down';
    momChange: number;
    bars: { height: number; highlight?: boolean }[];
  };
}

export interface InvestorRecord {
  id: string;
  name: string;
  firm: string;
  stakePct: number;
  committedCapital: string;
  irr: string;
  distributionStatus: 'Distributed' | 'Scheduled' | 'Reinvested';
}

export const PORTFOLIO_PROPERTIES: PropertyMetrics[] = [
  {
    id: 'clayton-plaza',
    name: 'Clayton Plaza',
    location: 'Downtown Financial District',
    image: '/assets/extracted/clayton_plaza.jpg',
    rentalIndex: {
      index: 132,
      momChange: -0.9,
      yoyChange: 2.8,
      gaugeRatio: 0.5,
    },
    revenue: {
      totalLabel: '4.2m',
      totalNumeric: 4.2,
      changePct: 7.9,
      arcProgress: 0.34,
    },
    spaces: {
      tenants: 240,
      commercialOccupied: 84,
      commercialTotal: 100,
      residentialOccupied: 21,
      residentialTotal: 25,
      commercialPct: 63,
      commercialDelta: 1.7,
      residentialPct: 37,
      residentialDelta: -1.3,
    },
    sqft: '642K SF',
    occupancyPct: 92,
    leasedPct: 94,
  },
  {
    id: 'harborview-commons',
    name: 'Harborview Commons',
    location: 'Waterfront Innovation Corridor',
    image: '/assets/extracted/clayton_plaza.jpg',
    rentalIndex: {
      index: 146,
      momChange: 1.2,
      yoyChange: 4.4,
      gaugeRatio: 0.68,
    },
    revenue: {
      totalLabel: '5.8m',
      totalNumeric: 5.8,
      changePct: 9.4,
      arcProgress: 0.48,
    },
    spaces: {
      tenants: 312,
      commercialOccupied: 92,
      commercialTotal: 105,
      residentialOccupied: 38,
      residentialTotal: 42,
      commercialPct: 68,
      commercialDelta: 2.4,
      residentialPct: 32,
      residentialDelta: 0.8,
    },
    sqft: '785K SF',
    occupancyPct: 94,
    leasedPct: 96,
  },
  {
    id: 'oakridge-tower',
    name: 'Oakridge Tower',
    location: 'Midtown Tech Hub',
    image: '/assets/extracted/clayton_plaza.jpg',
    rentalIndex: {
      index: 124,
      momChange: -0.4,
      yoyChange: 1.9,
      gaugeRatio: 0.42,
    },
    revenue: {
      totalLabel: '3.6m',
      totalNumeric: 3.6,
      changePct: 5.1,
      arcProgress: 0.27,
    },
    spaces: {
      tenants: 196,
      commercialOccupied: 71,
      commercialTotal: 90,
      residentialOccupied: 29,
      residentialTotal: 35,
      commercialPct: 58,
      commercialDelta: 0.9,
      residentialPct: 42,
      residentialDelta: -0.6,
    },
    sqft: '490K SF',
    occupancyPct: 88,
    leasedPct: 90,
  },
];

const DEFAULT_MINI_BARS: { height: number; highlight?: boolean }[] = [
  { height: 22, highlight: true },
  { height: 48, highlight: false },
  { height: 18, highlight: false },
  { height: 42, highlight: true },
  { height: 26, highlight: true },
  { height: 64, highlight: false },
  { height: 34, highlight: true },
  { height: 54, highlight: true },
  { height: 92, highlight: true },
  { height: 78, highlight: false },
  { height: 74, highlight: true },
  { height: 32, highlight: false },
  { height: 62, highlight: true },
  { height: 46, highlight: false },
  { height: 52, highlight: true },
];

export const SIMILAR_PROPERTIES: SimilarProperty[] = [
  {
    id: 'forest-lake-centre',
    name: 'Forest Lake Centre',
    sqft: '567K SF',
    oocPct: 89,
    leasedPct: 91,
    commercialSpaces: {
      count: 148,
      trend: 'down',
      momChange: -2.5,
      fillRatio: 0.53,
    },
    residentialUnits: {
      count: 159,
      trend: 'up',
      momChange: 3.2,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'meridian-point',
    name: 'Meridian Point',
    sqft: '612K SF',
    oocPct: 91,
    leasedPct: 93,
    commercialSpaces: {
      count: 164,
      trend: 'up',
      momChange: 1.4,
      fillRatio: 0.64,
    },
    residentialUnits: {
      count: 142,
      trend: 'up',
      momChange: 2.1,
      bars: [
        { height: 30, highlight: true },
        { height: 52, highlight: false },
        { height: 44, highlight: true },
        { height: 68, highlight: true },
        { height: 36, highlight: false },
        { height: 74, highlight: true },
        { height: 58, highlight: false },
        { height: 86, highlight: true },
        { height: 72, highlight: true },
        { height: 48, highlight: false },
        { height: 66, highlight: true },
        { height: 40, highlight: false },
        { height: 78, highlight: true },
        { height: 62, highlight: false },
        { height: 70, highlight: true },
      ],
    },
  },
  {
    id: 'crestview-galleria',
    name: 'Crestview Galleria',
    sqft: '498K SF',
    oocPct: 87,
    leasedPct: 89,
    commercialSpaces: {
      count: 131,
      trend: 'down',
      momChange: -1.1,
      fillRatio: 0.46,
    },
    residentialUnits: {
      count: 174,
      trend: 'up',
      momChange: 4.1,
      bars: [
        { height: 28, highlight: false },
        { height: 36, highlight: true },
        { height: 50, highlight: true },
        { height: 44, highlight: false },
        { height: 60, highlight: true },
        { height: 70, highlight: false },
        { height: 82, highlight: true },
        { height: 64, highlight: true },
        { height: 90, highlight: true },
        { height: 76, highlight: false },
        { height: 68, highlight: true },
        { height: 52, highlight: false },
        { height: 74, highlight: true },
        { height: 60, highlight: false },
        { height: 84, highlight: true },
      ],
    },
  },
  {
    id: 'summit-square',
    name: 'Summit Square',
    sqft: '530K SF',
    oocPct: 90,
    leasedPct: 92,
    commercialSpaces: {
      count: 155,
      trend: 'up',
      momChange: 0.8,
      fillRatio: 0.58,
    },
    residentialUnits: {
      count: 168,
      trend: 'up',
      momChange: 2.7,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'cascade-plaza',
    name: 'Cascade Plaza',
    sqft: '605K SF',
    oocPct: 88,
    leasedPct: 90,
    commercialSpaces: {
      count: 172,
      trend: 'down',
      momChange: -1.8,
      fillRatio: 0.61,
    },
    residentialUnits: {
      count: 149,
      trend: 'up',
      momChange: 1.9,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'lakeside-exchange',
    name: 'Lakeside Exchange',
    sqft: '482K SF',
    oocPct: 86,
    leasedPct: 88,
    commercialSpaces: {
      count: 122,
      trend: 'down',
      momChange: -2.1,
      fillRatio: 0.44,
    },
    residentialUnits: {
      count: 163,
      trend: 'up',
      momChange: 3.5,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'veranda-heights',
    name: 'Veranda Heights',
    sqft: '589K SF',
    oocPct: 92,
    leasedPct: 94,
    commercialSpaces: {
      count: 160,
      trend: 'up',
      momChange: 1.9,
      fillRatio: 0.67,
    },
    residentialUnits: {
      count: 181,
      trend: 'up',
      momChange: 4.6,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'northgate-atrium',
    name: 'Northgate Atrium',
    sqft: '515K SF',
    oocPct: 85,
    leasedPct: 87,
    commercialSpaces: {
      count: 138,
      trend: 'down',
      momChange: -3.0,
      fillRatio: 0.49,
    },
    residentialUnits: {
      count: 152,
      trend: 'up',
      momChange: 2.2,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'parkside-terrace',
    name: 'Parkside Terrace',
    sqft: '640K SF',
    oocPct: 93,
    leasedPct: 95,
    commercialSpaces: {
      count: 180,
      trend: 'up',
      momChange: 2.3,
      fillRatio: 0.72,
    },
    residentialUnits: {
      count: 190,
      trend: 'up',
      momChange: 3.8,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'bayside-quarter',
    name: 'Bayside Quarter',
    sqft: '545K SF',
    oocPct: 89,
    leasedPct: 91,
    commercialSpaces: {
      count: 144,
      trend: 'down',
      momChange: -1.4,
      fillRatio: 0.51,
    },
    residentialUnits: {
      count: 156,
      trend: 'up',
      momChange: 2.9,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'ashford-court',
    name: 'Ashford Court',
    sqft: '470K SF',
    oocPct: 84,
    leasedPct: 87,
    commercialSpaces: {
      count: 118,
      trend: 'down',
      momChange: -2.8,
      fillRatio: 0.41,
    },
    residentialUnits: {
      count: 139,
      trend: 'up',
      momChange: 1.5,
      bars: DEFAULT_MINI_BARS,
    },
  },
  {
    id: 'grandview-commons',
    name: 'Grandview Commons',
    sqft: '625K SF',
    oocPct: 91,
    leasedPct: 93,
    commercialSpaces: {
      count: 169,
      trend: 'up',
      momChange: 1.6,
      fillRatio: 0.65,
    },
    residentialUnits: {
      count: 175,
      trend: 'up',
      momChange: 3.4,
      bars: DEFAULT_MINI_BARS,
    },
  },
];

export const INVESTOR_RECORDS: InvestorRecord[] = [
  {
    id: 'inv-1',
    name: 'Eleanor Vance',
    firm: 'Northbridge Capital Partners',
    stakePct: 28.4,
    committedCapital: '$18.5M',
    irr: '14.8%',
    distributionStatus: 'Distributed',
  },
  {
    id: 'inv-2',
    name: 'Marcus Sterling',
    firm: 'Alder Real Estate Fund IV',
    stakePct: 22.0,
    committedCapital: '$14.3M',
    irr: '13.9%',
    distributionStatus: 'Distributed',
  },
  {
    id: 'inv-3',
    name: 'Claire Takahashi',
    firm: 'Pacific Horizon Institutional',
    stakePct: 19.5,
    committedCapital: '$12.7M',
    irr: '15.2%',
    distributionStatus: 'Scheduled',
  },
  {
    id: 'inv-4',
    name: 'David Lindqvist',
    firm: 'Kestrel Urban Holdings',
    stakePct: 16.1,
    committedCapital: '$10.5M',
    irr: '12.6%',
    distributionStatus: 'Reinvested',
  },
  {
    id: 'inv-5',
    name: 'Sophia Al-Mansoor',
    firm: 'Crestline Endowment',
    stakePct: 14.0,
    committedCapital: '$9.1M',
    irr: '14.1%',
    distributionStatus: 'Scheduled',
  },
];
