// Central content for the site. Edit text here rather than inside page files.

export const site = {
  name: 'Aasim',
  url: import.meta.env.SITE,
  tagline: 'Freelance structural design, drawings & BIM',
  description:
    'Portfolio of Aasim — freelance structural design, architectural drawings, MEP and BIM projects, with the drawings, 3D models and calculations behind each one.',
};

export const nav = [
  { label: 'Projects', href: '/projects/' },
  { label: 'What I do', href: '/services/' },
  { label: 'About', href: '/about/' },
];

export type Service = {
  id: string;
  code: string;
  name: string;
  icon: string;
  summary: string;
  deliverables: string[];
  tools: string[];
};

export type ServiceGroup = {
  id: string;
  title: string;
  intro: string;
  services: Service[];
};

// Only disciplines with published project work behind them.
export const serviceGroups: ServiceGroup[] = [
  {
    id: 'design',
    title: 'Design & Drawings',
    intro: 'Calculations and drawing sets, from foundations to permit.',
    services: [
      {
        id: 'structural-engineering',
        code: '01',
        name: 'Structural Design',
        icon: 'Building2',
        summary: 'Wood, steel and concrete structures for residential and commercial buildings — analysis, calculations and structural drawings.',
        deliverables: ['Structural analysis & design', 'Foundation & framing plans', 'Connection details', 'Calculation packages'],
        tools: ['RISA-3D', 'IDEA StatiCa', 'TEDDS', 'ForteWEB', 'AutoCAD', 'Revit'],
      },
      {
        id: 'architecture',
        code: '02',
        name: 'Architectural Drawings',
        icon: 'DraftingCompass',
        summary: 'Plans, elevations and sections for homes and small commercial buildings, drawn to work with the structure.',
        deliverables: ['Floor & roof plans', 'Elevations & sections', 'Site & space planning', 'Presentation plans'],
        tools: ['Revit', 'AutoCAD'],
      },
      {
        id: 'mep-engineering',
        code: '03',
        name: 'MEP Layouts',
        icon: 'Zap',
        summary: 'HVAC, piping, power, lighting and plumbing layouts and models, coordinated with the building around them.',
        deliverables: ['HVAC & piping models', 'Lighting & power layouts', 'Water supply & drainage', 'Equipment schedules'],
        tools: ['Revit', 'AutoCAD', 'DIALux'],
      },
    ],
  },
  {
    id: 'digital',
    title: 'Models & Visuals',
    intro: 'Models and images that let everyone see a design before it is built.',
    services: [
      {
        id: 'bim-services',
        code: '04',
        name: 'BIM Modelling',
        icon: 'Boxes',
        summary: 'Coordinated Revit models with schedules and quantities taken straight from the model.',
        deliverables: ['Revit models', 'Multi-discipline coordination', 'Model-based schedules', 'Quantity take-offs'],
        tools: ['Revit', 'AutoCAD'],
      },
      {
        id: '3d-rendering-animation',
        code: '05',
        name: '3D Rendering & Animation',
        icon: 'Clapperboard',
        summary: 'Rendered stills and walkthroughs for design reviews and presentations.',
        deliverables: ['Exterior renders', '3D floor plan views', 'Walkthrough animations'],
        tools: ['Lumion', 'Revit'],
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) => g.services);

export const processSteps = [
  { title: 'Brief', text: 'You share the drawings, codes and deadlines. I confirm the scope before starting.' },
  { title: 'Plan', text: 'We agree the deliverables, review points and dates.' },
  { title: 'Design', text: 'I run the calculations and produce the drawings or model, checking them against each other.' },
  { title: 'Deliver', text: 'You receive the finished drawings, models and calculations, and I respond to review comments.' },
];

export const quoteServiceOptions = [...allServices.map((s) => s.name), 'Several of these / not sure yet'];
