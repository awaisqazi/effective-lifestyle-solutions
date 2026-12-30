import { practice as p } from './practice';
import { u } from '../lib/url';
// Categories, order and quoted answers follow Dr. Raymond's brief. The page and the search data both read this list.
const a = (to: string, t: string) => `<a href="${u(to)}">${t}</a>`;
export const superbill = 'Superbills (detailed invoices that include billing and diagnostic codes) can be provided for clients who wish to seek possible out-of-network reimbursement through their insurance plan.';
export const discount = 'Effective Lifestyle Solutions, PLLC offers a $25 discount per therapy session for active-duty Service Members, Veterans, and First Responders as a small gesture of appreciation for their service.';
export const insurance = [
  'Effective Lifestyle Solutions, PLLC currently participates with Optum VA Community Care and Aetna.',
  'Blue Cross Blue Shield is not currently accepted. The practice is pursuing participation with Blue Cross Blue Shield.',
  'At this time, services are generally provided on an out-of-network basis unless covered through Optum VA Community Care or Aetna.',
];
export const payment = 'Visa, Mastercard, American Express, Discover, HSA, and FSA when applicable';
export const faq: { id: string; title: string; qs: [string, string][] }[] = [
  { id: 'therapy', title: 'Therapy Services', qs: [
    ['Who do you provide therapy services for?', 'Individual therapy is available for adults ages 18 and older. Psychological evaluations are available for children, adolescents, and adults.'],
    ['What concerns do you commonly help clients address?', 'Therapy commonly focuses on trauma, PTSD, complex trauma (C-PTSD), childhood trauma, racial trauma, community violence, anxiety, stress, burnout, sleep difficulties, life transitions, military-related concerns, moral injury, and recovery following difficult life experiences.</p><p>Dr. Raymond works with adults from diverse backgrounds, including Veterans, Service Members, First Responders, and others seeking support.'],
    ['Do you offer telehealth services?', `Yes. Therapy services are available in person and through secure telehealth appointments. Through PSYPACT, Dr. Raymond also provides telepsychology services to eligible clients located in participating states.</p><p>For more information, see ${a('/faq/#telehealth', 'Telehealth & PSYPACT')} below.`],
    ['Should I start with therapy or testing?', "If you want support with something you're living through, therapy is often the place to start. If you keep wondering why something is so hard, or treatment hasn't helped, testing may come first. We can decide together in a free consultation."],
  ] },
  { id: 'evaluations', title: 'Psychological Evaluations', qs: [
    ['What is a psychological evaluation?', 'It is a careful look at how you think, feel, learn and cope. I use interviews, questionnaires and standardized tests to answer a specific question, such as whether symptoms point to PTSD, ADHD, a learning disability or something else.'],
    ['Who can receive an evaluation?', 'Psychological evaluations are available for children, adolescents, and adults. The right evaluation depends on age and on the question you want answered, so we talk about that first.'],
    ['What happens during an evaluation?', `We start with an interview about your history and concerns. You then complete questionnaires and testing, which can be split over more than one visit. I review everything, write a report, and go over it with you. ${a('/testing/#steps', 'See each step')}.`],
    ['How long does the evaluation process take?', 'Most evaluations take 6 to 16 hours in total, spread over several visits. That includes the interview, testing, scoring, the written report and a feedback session. The timeline depends on your question and on scheduling.'],
    ['What types of evaluations are available?', `Psychological, ADHD, autism, educational, learning disability, academic achievement, cognitive and IQ, personality, PTSD and comprehensive trauma evaluations, along with diagnostic clarification. ${a('/services/', 'See all services')}.`],
  ] },
  { id: 'adhd-autism', title: 'ADHD & Autism Evaluations', qs: [
    ['Do you provide ADHD evaluations?', 'Yes. ADHD evaluations are available for children, adolescents, and adults with concerns about attention, concentration, organization, impulsivity or executive functioning.'],
    ['Do you provide autism evaluations?', 'Yes. The evaluation looks at characteristics associated with autism spectrum disorder and provides diagnostic clarification when appropriate.'],
    ['What is included in an ADHD or autism evaluation?', 'An ADHD evaluation includes rating scales and testing of attention and executive functioning. An autism evaluation includes cognitive and academic testing, measures of daily living skills and standardized questionnaires. Both include a written report and a feedback session.'],
    ['Will the evaluation provide recommendations?', 'Yes. Your report includes practical recommendations for treatment, school, work and home, based on what the evaluation shows.'],
    ['How much does ADHD testing cost?', `ADHD assessments range from $1,500 to $2,500, depending on the questions and the testing needed. You receive a personalized estimate after a consultation. ${a('/fees/', 'See all fees')}.`],
  ] },
  { id: 'fees', title: 'Fees, Insurance & Payment', qs: [
    ['Do you accept insurance?', insurance.join('</p><p>')],
    ['What if I have a different insurance plan?', 'You can still be seen on an out-of-network basis. You pay for services directly, and you can ask your plan whether it reimburses out-of-network mental health care.'],
    ['What is a superbill?', superbill],
    ['What payment methods are accepted?', `${payment}.`],
    ['Are reduced-fee appointments available?', `A limited number of reduced-fee openings may be available for therapy and psychological evaluations based on current practice capacity. ${a('/fees/#reduced', 'See reduced fees')}.`],
    ['Is there a military or first responder discount?', discount],
  ] },
  { id: 'scheduling', title: 'Scheduling & Appointments', qs: [
    ['Do you offer evening appointments?', 'Yes. Appointments are available Monday through Thursday from 10:00 AM to 8:00 PM. Evening appointments help accommodate working professionals, busy adults, caregivers, and others who may have difficulty attending daytime appointments.'],
    ['How do I get started?', 'Start with a free consultation. We talk about what you are looking for, which service fits, and what it costs. There is no pressure to continue.'],
    ['How do I schedule a consultation?', `Choose Book Online on any page, select Free Initial Consultation, then pick a time. You can also call <a href="tel:${p.tel}">${p.phone}</a>.`],
    ['Are appointments available in person and virtually?', 'Yes. You can come to the office at 101 W. Grand Ave. in Chicago or meet by secure video. Some testing has to happen in person.'],
    ['Do I need a referral?', `Not if you pay privately. VA Community Care needs VA's approval first, and some insurance plans have their own rules. ${a('/veterans/#va', 'How VA Community Care works')}.`],
  ] },
  { id: 'reports', title: 'Reports & Results', qs: [
    ['Will I receive a written report?', 'Yes. Every evaluation ends with a written report that explains the results and gives practical recommendations.'],
    ['Will we review the results together?', 'Yes. We meet for a feedback session, so you can ask questions and talk about what comes next.'],
    ['Can reports be shared with schools or other professionals?', 'Reports may be shared with appropriate written authorization.'],
  ] },
  { id: 'telehealth', title: 'Telehealth & PSYPACT', qs: [
    ['What is PSYPACT?', 'PSYPACT (Psychology Interjurisdictional Compact) allows authorized psychologists to provide telepsychology services to eligible clients located in participating jurisdictions, subject to applicable requirements.'],
    ['Can I receive therapy if I live outside Illinois?', 'Telehealth services may be available if you are physically located in a participating PSYPACT jurisdiction at the time of your appointment. Eligibility depends on applicable requirements and individual circumstances.</p><p><a href="' + u('/contact/#psypact') + '">Telehealth across state lines</a>'],
    ['Can I continue therapy when traveling outside Illinois?', 'Possibly. If you are traveling to a participating PSYPACT jurisdiction, you may be able to continue therapy through telehealth. Please discuss your travel plans with Dr. Raymond beforehand.'],
  ] },
];
