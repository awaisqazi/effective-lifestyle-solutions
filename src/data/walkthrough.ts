import type { ConfirmId } from './confirm';
// The order of the walkthrough at /review/. Each step saves to one question in the Google Form,
// so keep the titles and entry numbers in step with the form. `key` marks the details to settle first.
export type Step = { title: string; entry: string; ask?: string; prompts?: string[]; items?: ConfirmId[]; key?: ConfirmId[] };
export const form = '1FAIpQLSc8kXtgHallLlkMS_Ex4ndtIvPYnhU9nzCiImZ0nDrvXTeUrw';
export const steps: Step[] = [
  { title: 'What you want from the website', entry: '1781223979', ask: 'This version combines your logo, colors and wording with the first concept. How does it feel?', prompts: ['Does it look and sound like you? What feels off?', 'What do you miss from your Wix site?', 'What would someone type into Google to find you? Page titles now use phrases such as “PTSD therapist in Chicago” and “learning disability testing”.', 'Who do you most want to hear from, and who do you have room for?', 'Are there websites you like, or anything you never want on yours?'], items: ['trail', 'services', 'pages'], key: ['trail', 'services', 'pages'] },
  { title: 'How you describe yourself', entry: '1772390829', ask: 'Most of this page is your own wording. Three details to check:', items: ['story', 'education', 'license'] },
  { title: 'First contact and the free consultation', entry: '679049330', ask: 'What happens when someone reaches out?', items: ['consult', 'form', 'reply', 'safe'], key: ['consult', 'form'] },
  { title: 'Fees and insurance', entry: '402284521', ask: 'Your fees and insurance wording are in place. These are still open:', items: ['details', 'reduced', 'intake', 'half', 'cancel'], key: ['details', 'reduced', 'intake', 'half'] },
  { title: 'Testing', entry: '1025422597', ask: 'Is this how your evaluations work?', items: ['opening', 'offered', 'ages', 'autism', 'report', 'neuro'], key: ['ages', 'report'] },
  { title: 'Veterans', entry: '490173737', ask: 'Is this right for the veterans and groups you work with?', items: ['vetwords', 'claims', 'seminars', 'workshops'], key: ['claims'] },
  { title: 'Therapy and the quiet minute', entry: '830818723', ask: 'Does this match how you work with people?', items: ['pace', 'closing', 'calm'] },
  { title: 'The office', entry: '2124785294', ask: 'What should someone know before they arrive?', items: ['office', 'zip', 'telehealth', 'transit'], key: ['office', 'telehealth'] },
  { title: 'Privacy and the law', entry: '755930403', ask: 'These need your eye, and then your attorney’s or malpractice carrier’s.', items: ['privacy', 'state', 'records', 'policies'] },
  { title: 'Photos and practical details', entry: '22718837', ask: 'What do we need to finish the real site?', prompts: ['Can you take a photo of the building entrance? The two street photos you sent look like someone else’s, so we would need permission to use them.', 'Your headshot now comes from your Wix site. If you have the photographer’s original, it would look sharper.', 'Can you send the official PSYPACT image?', 'Which SimplePractice plan are you on? Booking on a separate website may need the Plus plan.', 'When would you like it live?'] },
];
export const other = { title: 'Anything else', entry: '263120794' };
