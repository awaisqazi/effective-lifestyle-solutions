// Details for Dr. Raymond to check. <Confirm id="..."> marks each one on the page,
// and /review/ lists them all. Delete an entry (and its tag) once it is settled.
export type Item = { page: string; says: string; why: string };
export const confirm = {
  service: { page: '/about/', says: '26 years of military service', why: 'From the Psychology Today profile. Confirm the wording, and add a branch if you want it public.' },
  experience: { page: '/about/', says: 'More than 12 years of crisis and trauma work', why: 'From the Psychology Today profile. Confirm the number and how you describe it.' },
  story: { page: '/about/', says: 'Growing up in an underserved community', why: 'Expanded from one line in your current bio. Please put it in your own words.' },
  education: { page: '/about/', says: 'Psy.D. in clinical psychology, William James College', why: 'From both directory profiles. Add internship and postdoctoral training here.' },
  license: { page: '/about/', says: 'Illinois license 071.022456', why: 'From both directory profiles.' },
  suite: { page: '/contact/', says: 'Suite 217', why: 'On Psychology Today, but not on the current website.' },
  hours: { page: '/contact/', says: 'Monday to Thursday, 10 am to 8 pm', why: 'From Psychology Today. The current website only says evening hours.' },
  consult: { page: '/contact/', says: 'Free 20-minute consultation', why: 'Your SimplePractice booking window says 20 minutes. Psychology Today says 15.' },
  reply: { page: '/contact/', says: 'Reply within 1 to 2 business days', why: 'From Psychology Today.' },
  telehealth: { page: '/faq/', says: 'Telehealth for clients in Illinois', why: 'Based on the Illinois license. Add any other states you can practice in.' },
  insurance: { page: '/fees/', says: 'Aetna, plus Optum for VA Community Care', why: 'The Psychology Today wording is ambiguous. Confirm each plan, and whether Blue Cross Blue Shield is active yet.' },
  reduced: { page: '/fees/', says: 'Reduced-fee evaluations, $700 to $1,750', why: 'The current site also mentions therapy here. Confirm what the range covers, and the reduced therapy rate.' },
  cancel: { page: '/fees/', says: '24 hours notice to cancel', why: 'Placeholder. Match it to your signed practice policies.' },
  report: { page: '/testing/', says: 'Report ready 2 to 3 weeks after testing', why: 'Placeholder. Use your real turnaround.' },
  ages: { page: '/testing/', says: 'Testing for children and adults', why: 'The current site lists ADHD testing for children. Confirm the youngest age, and which evaluations.' },
  claims: { page: '/veterans/', says: 'How evaluations relate to VA claims', why: 'Drafted for you. Confirm whether you write evaluations for claims or legal matters.' },
  records: { page: '/veterans/', says: 'What VA receives when it pays for care', why: 'Drafted for you. Match it to your VA Community Care agreement.' },
  pace: { page: '/therapy/', says: 'Typical session counts and weekly rhythm', why: 'Counts are from the National Center for PTSD. Confirm they fit how you work.' },
  seminars: { page: '/veterans/', says: 'Seminars for workplaces and units', why: 'Listed on the current site with no details. Add topics, length and a fee.' },
  transit: { page: '/contact/', says: 'Directions and parking', why: 'Drafted for you. Add entrance, elevator, access and parking details.' },
} satisfies Record<string, Item>;
export type ConfirmId = keyof typeof confirm;
