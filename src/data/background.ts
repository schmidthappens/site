// Source: Martin's 2025 CV and his own note (2026-12-03).
export const education = 'Master of Science, Computer Science and Media, Beuth University of Applied Sciences Berlin, 2011';

export const certifications = [
  'iSAQB Certified Professional for Software Architecture, Advanced Level',
  'Technical Leadership Masterclass with Patrick Kua',
];

export const languages = ['German (native)', 'English (fluent)'];

/** The personal note. Plain facts only; Martin's words. */
export const outside = {
  short: 'Swimming, bouldering, bikepacking, and as much time outdoors with my kids as I can get.',
  long: 'I swim, boulder and go bikepacking. And whenever I can, I am outdoors with my kids.',
};

/** Research papers, as listed on LinkedIn. Add venue, year or link only where known. */
export const publications: { title: string; venue?: string; year?: number; href?: string }[] = [
  {
    title: 'Potential Errors and Test Assessment in Software Product Line Engineering',
    venue: 'arXiv preprint 1504.02443',
    year: 2015,
    href: 'https://arxiv.org/abs/1504.02443',
  },
  {
    title: 'Towards the assessment of software product line tests: a mutation system for variable systems',
    venue: '18th International Software Product Line Conference (SPLC), Companion Volume',
    year: 2014,
    href: 'https://www.researchgate.net/publication/263751203_Towards_the_Assessment_of_Software_Product_Line_Tests_A_Mutation_System_for_Variable_Systems',
  },
  { title: 'Refactorings in Language Development with Asymmetric Bidirectional Model Transformations' },
  { title: 'A Model-Driven Workbench for Simulation-Based Development of Optical Nanostructures', year: 2011 },
];
