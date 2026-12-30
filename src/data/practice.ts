// Every fact the site repeats lives here. Change it once and every page updates.
const zip = '60654';
export const practice = {
  name: 'Effective Lifestyle Solutions, PLLC',
  short: 'Effective Lifestyle Solutions',
  clinician: 'Dr. LaTashia Raymond',
  phone: '(630) 866-3836',
  email: 'Info@EffectiveLifestyleSolutions.com',
  tel: '+16308663836',
  street: '101 W Grand Ave',
  suite: 'Suite\u00a0217',
  zip,
  cityline: `Chicago, IL ${zip}`,
  hours: 'Monday through Thursday, 10:00 AM to 8:00 PM',
  consult: '20 minutes',
  session: 200,
  discount: 25,
  intake: 250,
  maps: `https://www.google.com/maps/dir/?api=1&destination=101+W+Grand+Ave+Chicago+IL+${zip}`,
};

// SimplePractice. These are the public widget IDs her current site already uses.
const sp = 'https://effectivelifestylesolutions.clientsecure.me';
export const simplePractice = {
  home: sp,
  portal: `${sp}/sign-in`,
  privacy: `${sp}/client-portal-api/practice-website-uploads/499507`,
  scopeUri: 'effectivelifestylesolutions',
  scopeId: '3384b4d0-9b67-40aa-8919-3e8d5beceabd',
  applicationId: '7c72cb9f9a9b913654bb89d6c7b4e71a77911b30192051da35384b4d0c6d505b',
};

export const nav = [
  ['/', 'Home'],
  ['/about/', 'About'],
  ['/services/', 'Services'],
  ['/fees/', 'Fees & Insurance'],
  ['/faq/', 'FAQ'],
  ['/contact/', 'Contact'],
] as const;
// Detail pages that belong to Services, so the menu can show where you are.
export const underServices = ['/services/', '/therapy/', '/testing/', '/veterans/'];
export const map = 'https://psypact.gov/page/psypactmap';

export const areas = ['Trauma and PTSD', 'Complex trauma (C-PTSD)', 'Childhood trauma', 'Racial trauma', 'Community violence', 'Military sexual trauma (MST)', 'Moral injury', 'Military and Veteran concerns', 'First responder concerns', 'Anxiety', 'Depression', 'Stress and burnout', 'Sleep problems and insomnia', 'Life transitions and adjustment', 'Executive functioning challenges', 'Identity-based harm', 'Recovery following sexual assault'];

export type Evaluation = { id: string; name: string; asks: string; hours: [number, number]; plus?: boolean; price: [number, number]; includes: string[] };

// Names and prices match her fee schedule. Hours and contents come from her SimplePractice page.
export const evaluations: Evaluation[] = [
  { id: 'diagnostic', name: 'Diagnostic, clinical or personality assessment', asks: 'What is going on, and what should treatment focus on?', hours: [6, 8], price: [1500, 1800],
    includes: ['Clinical interview', 'Standardized testing', 'Written report', 'Feedback session'] },
  { id: 'adhd', name: 'ADHD assessment', asks: 'Is it ADHD, or something that looks like it?', hours: [6, 10], price: [1500, 2500],
    includes: ['Rating scales from you and people who know you', 'Attention and executive function testing', 'Written report', 'Feedback session'] },
  { id: 'ptsd', name: 'Trauma or PTSD assessment', asks: 'Do my symptoms meet the criteria for PTSD?', hours: [8, 10], price: [2000, 2500],
    includes: ['CAPS-5, a structured PTSD interview', 'Trauma measures and symptom inventories', 'Written report', 'Feedback session'] },
  { id: 'autism', name: 'Comprehensive learning disorder, autism or complex clinical evaluation', asks: 'Why have some things always taken so much more effort?', hours: [12, 16], plus: true, price: [2800, 3500],
    includes: ['Cognitive and academic testing', 'Adaptive measures of daily life', 'Standardized questionnaires', 'Written report', 'Feedback session'] },
  { id: 'comprehensive', name: 'Comprehensive trauma evaluation', asks: 'How do PTSD, moral injury and everything around them fit together?', hours: [10, 14], plus: true, price: [2500, 3500],
    includes: ['PTSD and moral injury measures', 'Questions about coping, relationships and safety', 'Review of your records', 'Written report', 'Feedback session'] },
];
export const cognitiveAddOn = { hours: [3, 5] as [number, number], price: [750, 1250] as [number, number] };
export const reducedFee: [number, number] = [700, 1750];
