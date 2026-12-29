export const BCM_CONTACT = {
  whatsappNumber: '260766198100',
  whatsappDisplay: '+260 766 198 100',
  email: 'sales@bcmzambia.com',
  addressLine1: 'Plot No. 2565A Miseshi Street Heavy Industrial Area,',
  addressLine2: 'P.O Box 20227 Kitwe, Copperbelt Zambia.',
  cityRegion: 'Kitwe, Copperbelt, Zambia',
  defaultWhatsAppMessage:
    'Hello BCM Zambia, I would like to enquire about an industrial engineering or component restoration service.',
} as const;

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const qs = params.toString();
  return qs ? `mailto:${BCM_CONTACT.email}?${qs}` : `mailto:${BCM_CONTACT.email}`;
}

export const BCM_SOCIALS = {
  linkedin: 'https://www.linkedin.com',
  facebook: 'https://www.facebook.com',
  instagram: 'https://www.instagram.com',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const digits = BCM_CONTACT.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message ?? BCM_CONTACT.defaultWhatsAppMessage);
  if (digits) {
    return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://api.whatsapp.com/send?text=${text}`;
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}

export const BCM_LOGOS = {
  navy: assetUrl('bcm-logo-navy.png'),
  transparent: assetUrl('bcm-logo-transparent.png'),
} as const;

export const BCM_IMAGES = {
  heroPoster: assetUrl('images/bcm-hero-poster.webp'),
  homeOverhaul: assetUrl('images/bcm-home-overhaul.webp'),
  serviceRebuild: assetUrl('images/bcm-component-rebuild.webp'),
  serviceRodRechroming: assetUrl('images/bcm-rod-rechroming.webp'),
  serviceBearingSpray: assetUrl('images/bcm-bearing-spray.webp'),
  serviceMachining: assetUrl('images/bcm-general-machining.webp'),
  serviceFabricationPoster: assetUrl('images/bcm-metal-fabrication-poster.webp'),
  serviceSandblasting: assetUrl('images/bcm-sandblasting.webp'),
  aboutEngine: assetUrl('images/bcm-about-engine.webp'),
  capabilitiesFabrication: assetUrl('images/bcm-fabrication.webp'),
  capabilitiesWorkshop: assetUrl('images/bcm-hero.webp'),
} as const;

export const BCM_VIDEOS = {
  hero: assetUrl('videos/bcm-hero.mp4'),
  serviceFabrication: assetUrl('videos/bcm-metal-fabrication.mp4'),
} as const;

export interface BcmService {
  number: string;
  slug: string;
  title: string;
  category: string;
  image?: string;
  video?: string;
  videoPoster?: string;
  imageAlt?: string;
  imagePosition?: string;
  shortDescription: string;
  detailedDescription: string;
  scopePoints: string[];
}

export interface RestorationStage {
  stage: string;
  title: string;
  summary: string;
  services: { number: string; title: string }[];
  outcomes: string[];
}

export interface AboutPillar {
  title: string;
  summary: string;
  body: string;
}

export interface OperationalSector {
  title: string;
  description: string;
}

export const BCM_SERVICES: BcmService[] = [
  {
    number: '01',
    slug: 'components-rebuild-he',
    title: 'Components Rebuild for H.E.',
    category: 'Heavy Equipment Restoration',
    image: BCM_IMAGES.serviceRebuild,
    imageAlt:
      'Heavy-duty six-cylinder diesel engine block mounted on a workshop rebuild stand with freshly machined pistons and honed cylinder liners',
    imagePosition: 'object-[center_36%]',
    shortDescription: 'Heavy Equipment component rebuilding and restoration.',
    detailedDescription:
      'Complete strip-down, wear inspection, part refurbishment, and controlled reassembly of heavy equipment components to return critical assemblies to dependable service.',
    scopePoints: [
      'Disassembly and detailed component condition assessment',
      'Refurbishment and replacement of worn internal elements',
      'Dimensional verification during reassembly',
      'Prepared for demanding mining and industrial duty',
    ],
  },
  {
    number: '02',
    slug: 'rod-re-chroming',
    title: 'Rod Re-chroming',
    category: 'Surface Restoration',
    image: BCM_IMAGES.serviceRodRechroming,
    imageAlt: 'Array of mirror-polished hard-chromed industrial steel rods prepared in workshop',
    imagePosition: 'object-[center_44%]',
    shortDescription: 'Industrial rod surface restoration and re-chroming.',
    detailedDescription:
      'Industrial surface restoration and hard chrome plating for scored, corroded, or worn hydraulic and mechanical rods to restore hardness, corrosion protection, and sealing reliability.',
    scopePoints: [
      'Condition inspection and surface preparation of worn rods',
      'Industrial hard chrome application for wear resistance',
      'Smooth surface finish supporting effective seal life',
      'Practical restoration alternative to full rod replacement',
    ],
  },
  {
    number: '03',
    slug: 'bearing-seats-metal-spray',
    title: 'Bearing Seats Metal Spray',
    category: 'Dimensional Recovery',
    image: BCM_IMAGES.serviceBearingSpray,
    imageAlt: 'Macro study of a precision double-row industrial steel bearing assembly',
    imagePosition: 'object-[center_42%]',
    shortDescription: 'Metal spraying for bearing seat restoration and dimensional recovery.',
    detailedDescription:
      'Thermal metal spraying for worn shafts, journals, and bearing seats to recover lost material and restore mating tolerances on high-value industrial components.',
    scopePoints: [
      'Dimensional build-up on worn bearing seats and journals',
      'Controlled surface preparation prior to spraying',
      'Finish machining to match required bearing fits',
      'Extends the operating life of critical rotating parts',
    ],
  },
  {
    number: '04',
    slug: 'general-machining',
    title: 'General Machining',
    category: 'Precision Engineering',
    image: BCM_IMAGES.serviceMachining,
    imageAlt:
      'Precision industrial cutting head machining steel with focused glowing amber light',
    imagePosition: 'object-[center_34%]',
    shortDescription: 'General engineering machining and component machining services.',
    detailedDescription:
      'General engineering machining supporting component refurbishment, dimensional truing, and the production of industrial replacement parts for heavy machinery.',
    scopePoints: [
      'Turning, boring, and general engineering machining',
      'Component reclamation and dimensional correction',
      'Machining of industrial pins, bushes, shafts, and sleeves',
      'Post-spray and post-fabrication finish machining',
    ],
  },
  {
    number: '05',
    slug: 'metal-fabrication',
    title: 'Metal Fabrication',
    category: 'Structural Engineering',
    video: BCM_VIDEOS.serviceFabrication,
    videoPoster: BCM_IMAGES.serviceFabricationPoster,
    imageAlt: 'Industrial metal fabrication and structural steelwork in progress',
    imagePosition: 'object-center',
    shortDescription: 'Industrial metal fabrication and engineering work.',
    detailedDescription:
      'Industrial steel fabrication, structural repair, and engineered metalwork built for heavy mechanical loads across mining, plant, and fleet environments.',
    scopePoints: [
      'Heavy steel fabrication and custom industrial assemblies',
      'Structural repair and reinforcement of worn components',
      'Frames, guards, brackets, and workshop steelwork',
      'Coordinated with machining and surface preparation',
    ],
  },
  {
    number: '06',
    slug: 'sandblasting',
    title: 'Sandblasting',
    category: 'Surface Preparation',
    image: BCM_IMAGES.serviceSandblasting,
    imageAlt: 'Industrial abrasive blasting technician preparing heavy steelwork in protective blasting gear',
    imagePosition: 'object-[center_24%]',
    shortDescription: 'Industrial surface preparation and abrasive blasting.',
    detailedDescription:
      'Industrial abrasive blasting to remove rust, scale, old coatings, and operational build-up, leaving a clean, uniform steel profile ready for inspection or protective finishing.',
    scopePoints: [
      'Removal of rust, mill scale, and degraded coatings',
      'Thorough cleaning prior to crack or wear inspection',
      'Consistent surface preparation ahead of finishing',
      'Suitable for heavy assemblies and fabricated steelwork',
    ],
  },
];

export const RESTORATION_STAGES: RestorationStage[] = [
  {
    stage: 'Stage 01',
    title: 'Surface Preparation',
    summary:
      'Heavy equipment assemblies enter the workshop covered in scale, corrosion, and old coatings. Abrasive blasting clears the metal substrate so wear, cracking, and structural geometry can be assessed accurately.',
    services: [{ number: '06', title: 'Sandblasting' }],
    outcomes: [
      'Clean base metal for accurate technical inspection',
      'Uniform surface profile ready for repair or coating',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'Dimensional & Surface Recovery',
    summary:
      'Rather than scrapping high-value shafts, housings, or hydraulic rods due to localised wear, metallic restoration rebuilds worn surfaces to serviceable thickness and hardness.',
    services: [
      { number: '03', title: 'Bearing Seats Metal Spray' },
      { number: '02', title: 'Rod Re-chroming' },
    ],
    outcomes: [
      'Recovered bearing seat and journal geometry',
      'Hard, corrosion-resistant hydraulic rod finishes',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Machining & Structural Fabrication',
    summary:
      'Recovered surfaces are finish-machined to working tolerances while supporting pins, sleeves, bushes, and structural steel elements are machined or fabricated to complete the repair scope.',
    services: [
      { number: '04', title: 'General Machining' },
      { number: '05', title: 'Metal Fabrication' },
    ],
    outcomes: [
      'Accurate fit between mating shafts, bores, and bearings',
      'Reinforced or newly fabricated structural assemblies',
    ],
  },
  {
    stage: 'Stage 04',
    title: 'Component Rebuilding & Handover',
    summary:
      'All restored, machined, and fabricated elements come together for controlled reassembly and verification, preparing heavy equipment components for return to demanding field service.',
    services: [{ number: '01', title: 'Components Rebuild for H.E.' }],
    outcomes: [
      'Cohesive component refurbishment managed end to end',
      'Ready for installation across mining and industrial fleets',
    ],
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: 'Business Focus',
    summary: 'Heavy equipment component restoration and industrial engineering.',
    body: 'BCM Zambia focuses on practical workshop refurbishment—rebuilding heavy equipment components, restoring worn rods and bearing seats, machining replacement parts, fabricating structural steelwork, and preparing industrial surfaces.',
  },
  {
    title: 'Engineering Approach',
    summary: 'Precision in detail from inspection through final fit.',
    body: 'Every component is evaluated for the actual cause of wear before work begins. By coordinating blasting, metallic recovery, machining, fabrication, and reassembly together, we maintain dimensional continuity across every step.',
  },
  {
    title: 'Workshop Operations',
    summary: 'Methodical handling for heavy industrial assemblies.',
    body: 'Workshop processes are organised around the scale and turnaround realities of mining and industrial equipment—moving components cleanly from initial cleaning and strip-down through restoration and final preparation.',
  },
  {
    title: 'Quality & Workmanship',
    summary: 'Durable mechanical results with clear communication.',
    body: 'We prioritise careful dimensional verification, sound mechanical practice, and straightforward scope reporting so engineering managers and procurement teams know exactly what work is being performed.',
  },
];

export const OPERATIONAL_SECTORS: OperationalSector[] = [
  {
    title: 'Mining Operations',
    description:
      'Supporting heavy earthmoving fleets, haul equipment, and site maintenance schedules across demanding operating environments.',
  },
  {
    title: 'Industrial Facilities',
    description:
      'Machining, metal spraying, fabrication, and abrasive blasting for heavy plant machinery and rotating equipment.',
  },
  {
    title: 'Engineering & Maintenance Teams',
    description:
      'Practical restoration options that extend the service life of critical shafts, hydraulic rods, housings, and heavy assemblies.',
  },
  {
    title: 'Procurement Departments',
    description:
      'Clear technical scoping and structured quotation responses for scheduled rebuilds, component repairs, and workshop orders.',
  },
];
