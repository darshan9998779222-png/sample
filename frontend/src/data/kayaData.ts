export interface SpecRow {
  parameter: string;
  unit: string;
  method: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface CommercialDetail {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export const COMPANY_FACTS: CommercialDetail[] = [
  {
    label: 'Primary Feedstock',
    value: 'End-of-life tyres (ELTs)',
    isPlaceholder: false,
  },
  {
    label: 'Core Outputs',
    value: 'Tyre pyrolysis oil (TPO) & recovered carbon black (rCB)',
    isPlaceholder: false,
  },
  {
    label: 'Facility Location',
    value: '[Placeholder: City, State / Country — To be confirmed by Kaya]',
    isPlaceholder: true,
  },
  {
    label: 'Annual Capacity',
    value: '[Placeholder: Tonnes/year feedstock & output — To be confirmed]',
    isPlaceholder: true,
  },
];

export const TPO_SPECS: SpecRow[] = [
  {
    parameter: 'Density at 15 °C',
    unit: 'kg/m³',
    method: '[Test method TBD — e.g. ASTM D4052]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Kinematic Viscosity at 40 °C',
    unit: 'cSt (mm²/s)',
    method: '[Test method TBD — e.g. ASTM D445]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Flash Point',
    unit: '°C',
    method: '[Test method TBD — e.g. ASTM D93]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Sulfur Content',
    unit: '% wt',
    method: '[Test method TBD — e.g. ASTM D4294]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Water Content',
    unit: '% vol or ppm',
    method: '[Test method TBD — e.g. ASTM D95]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Ash Content',
    unit: '% wt',
    method: '[Test method TBD — e.g. ASTM D482]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Gross Calorific Value',
    unit: 'MJ/kg',
    method: '[Test method TBD — e.g. ASTM D240]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
];

export const TPO_LOGISTICS: CommercialDetail[] = [
  {
    label: 'Packaging Formats',
    value: '[Placeholder: IBC totes / Steel drums / Bulk road tanker / ISO tank — Confirm available formats]',
    isPlaceholder: true,
  },
  {
    label: 'Minimum Order Quantity (MOQ)',
    value: '[Placeholder: Confirmed MOQ per dispatch — To be provided by Kaya]',
    isPlaceholder: true,
  },
  {
    label: 'Delivery Regions',
    value: '[Placeholder: Domestic / Regional / Export Incoterms — To be confirmed]',
    isPlaceholder: true,
  },
  {
    label: 'Evaluation Samples',
    value: '[Placeholder: Sample volume, container type & dispatch lead time — To be confirmed]',
    isPlaceholder: true,
  },
  {
    label: 'Documentation',
    value: '[Placeholder: Safety Data Sheet (SDS) & batch Certificate of Analysis (CoA) template — Pending upload]',
    isPlaceholder: true,
  },
];

export const RCB_SPECS: SpecRow[] = [
  {
    parameter: 'Ash Content',
    unit: '% wt',
    method: '[Test method TBD — e.g. ASTM D1506]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Volatile Matter / Heating Loss',
    unit: '% wt',
    method: '[Test method TBD — e.g. ASTM D1509]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Sieve Residue (325 mesh / 45 µm)',
    unit: '% wt or ppm',
    method: '[Test method TBD — e.g. ASTM D1514]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Surface Area / Iodine Adsorption',
    unit: 'm²/g or g/kg',
    method: '[Test method TBD — e.g. ASTM D6556 / D1510]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Physical Form & Particle Size',
    unit: 'µm / mm',
    method: '[Milled powder or pelletized — To be confirmed]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
  {
    parameter: 'Residual Hydrocarbons (Toluene Extract)',
    unit: '% wt',
    method: '[Test method TBD — e.g. ASTM D1618]',
    value: '[Kaya spec pending]',
    isPlaceholder: true,
  },
];

export const RCB_LOGISTICS: CommercialDetail[] = [
  {
    label: 'Packaging Formats',
    value: '[Placeholder: FIBC bulk bags / Multi-wall paper bags / Valve bags — Confirm available formats]',
    isPlaceholder: true,
  },
  {
    label: 'Minimum Order Quantity (MOQ)',
    value: '[Placeholder: Confirmed MOQ per dispatch — To be provided by Kaya]',
    isPlaceholder: true,
  },
  {
    label: 'Delivery Regions',
    value: '[Placeholder: Domestic / Regional / Export Incoterms — To be confirmed]',
    isPlaceholder: true,
  },
  {
    label: 'Evaluation Samples',
    value: '[Placeholder: Sample weight & lab trial dispatch lead time — To be confirmed]',
    isPlaceholder: true,
  },
  {
    label: 'Documentation',
    value: '[Placeholder: Safety Data Sheet (SDS), Technical Data Sheet & batch CoA — Pending upload]',
    isPlaceholder: true,
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  details: string;
  placeholder: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Tyre Reception & Preparation',
    summary:
      'End-of-life tyres are received, inspected, and prepared into consistent feedstock prior to thermal conversion.',
    details:
      'Incoming tyres undergo sorting and mechanical size reduction. Steel bead and textile fractions are separated where applicable to prepare uniform rubber feedstock.',
    placeholder: '[Placeholder: Kaya feedstock acceptance criteria, shredding size & pre-treatment steps — To be confirmed]',
  },
  {
    step: '02',
    title: 'Thermal Processing (Oxygen-Limited)',
    summary:
      'Prepared tyre rubber is heated in a sealed, oxygen-limited reactor environment so polymers break down without combustion.',
    details:
      'In the absence of free oxygen, long-chain elastomers thermally decompose into condensable hydrocarbon vapours, non-condensable process gas, and solid carbonaceous char.',
    placeholder: '[Placeholder: Kaya reactor configuration & batch/continuous operating mode — To be confirmed]',
  },
  {
    step: '03',
    title: 'Separation & Material Recovery',
    summary:
      'Vapour streams and solid residue are separated into tyre pyrolysis oil and raw carbonaceous char for further conditioning.',
    details:
      'Condensable vapours are cooled and collected as liquid tyre pyrolysis oil. The solid char fraction undergoes post-processing—such as de-steeling, milling, or pelletizing—to produce recovered carbon black.',
    placeholder: '[Placeholder: Kaya condensation, filtration & rCB milling/pelletizing steps — To be confirmed]',
  },
  {
    step: '04',
    title: 'Handling, Testing & Dispatch',
    summary:
      'Recovered outputs are stored in dedicated containment, sampled against agreed parameters, and prepared for commercial dispatch.',
    details:
      'Each production lot is held for quality verification, packaged according to buyer logistics requirements, and accompanied by relevant safety and shipping documentation.',
    placeholder: '[Placeholder: Kaya lot sampling frequency, storage capacity & dispatch protocols — To be confirmed]',
  },
];

export const CONTACT_PLACEHOLDERS = {
  email: 'kayamanufacturers@gmail.com',
  phone: '[+00 000 000 0000 — Replace with Kaya phone]',
  address: '[Facility & Office Address — To be provided by Kaya]',
  hours: '[Business Hours & Time Zone — To be provided by Kaya]',
};

