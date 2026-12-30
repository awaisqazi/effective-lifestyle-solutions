// Every fact the site repeats lives here. Change it once and every page updates.
export const practice = {
  name: 'Effective Lifestyle Solutions, PLLC',
  short: 'Effective Lifestyle Solutions',
  clinician: 'Dr. LaTashia Raymond',
  phone: '630.866.3836',
  tel: '+16308663836',
  street: '101 W Grand Ave',
  suite: 'Suite 217',
  cityline: 'Chicago, IL 60654',
  hours: 'Monday to Thursday, 10 am to 8 pm',
  consult: '20 minutes',
  session: 200,
  shortSession: 100,
  intake: 250,
  maps: 'https://www.google.com/maps/dir/?api=1&destination=101+W+Grand+Ave+Chicago+IL+60654',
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
  ['/therapy/', 'Therapy'],
  ['/testing/', 'Testing'],
  ['/veterans/', 'Veterans'],
  ['/about/', 'About'],
  ['/fees/', 'Fees'],
  ['/faq/', 'Questions'],
] as const;

export type Evaluation = { id: string; name: string; who: string; asks: string; hours: [number, number]; plus?: boolean; price: [number, number]; includes: string[] };

// Hours, prices and contents come from her current SimplePractice page.
export const evaluations: Evaluation[] = [
  { id: 'adhd', name: 'ADHD evaluation', who: 'Children and adults', asks: 'Is it ADHD, or something that looks like it?', hours: [6, 10], price: [1500, 2500],
    includes: ['Rating scales from you and people who know you', 'Attention and executive function testing', 'Written report', 'Feedback session'] },
  { id: 'autism', name: 'Autism and learning differences', who: 'Children and adults', asks: 'Why have some things always taken so much more effort?', hours: [12, 16], plus: true, price: [2800, 3500],
    includes: ['Cognitive and academic testing', 'Adaptive measures of daily life', 'Standardized questionnaires', 'Written report', 'Feedback session'] },
  { id: 'ptsd', name: 'Trauma and PTSD evaluation', who: 'Adults', asks: 'Do my symptoms meet the criteria for PTSD?', hours: [8, 10], price: [2000, 2500],
    includes: ['CAPS-5, a structured PTSD interview', 'Trauma measures and symptom inventories', 'Written report', 'Feedback session'] },
  { id: 'comprehensive', name: 'Comprehensive trauma evaluation, civilian or military', who: 'Adults', asks: 'How do PTSD, moral injury and everything around them fit together?', hours: [10, 14], plus: true, price: [2500, 3500],
    includes: ['PTSD and moral injury measures', 'Questions about coping, relationships and safety', 'Review of your records', 'Written report', 'Feedback session'] },
  { id: 'diagnostic', name: 'Diagnostic and personality evaluation', who: 'Adults', asks: 'What is going on, and what should treatment focus on?', hours: [6, 8], price: [1500, 1800],
    includes: ['Clinical interview', 'Standardized testing', 'Written report', 'Feedback session'] },
];
export const cognitiveAddOn = { hours: [3, 5] as [number, number], price: [750, 1250] as [number, number] };
export const reducedFee: [number, number] = [700, 1750];
