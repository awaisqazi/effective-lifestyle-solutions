import type { ConfirmId } from './confirm';
// The order of the walkthrough at /review/. Each step saves to one question in the Google Form,
// so keep the titles and entry numbers in step with the form. `key` marks the details to settle first.
export type Step = { title: string; entry: string; ask?: string; prompts?: string[]; items?: ConfirmId[]; key?: ConfirmId[] };
export const form = '1FAIpQLSc8kXtgHallLlkMS_Ex4ndtIvPYnhU9nzCiImZ0nDrvXTeUrw';
export const steps: Step[] = [
  { title: 'What you want from the website', entry: '1781223979', ask: 'Before looking at any page, what should this site do for you?', prompts: ['What made you want to work on the website now? What isn’t working?', 'Who do you most want to hear from, and who do you have room for?', 'How do people find you today, and what do they ask before booking?', 'How should someone feel when they land on your site? What should they do next?', 'Are there websites you like, or anything you never want on yours?'] },
  { title: 'How you describe yourself', entry: '1772390829', ask: 'Does this sound like you?', items: ['service', 'experience', 'story', 'education', 'license'], key: ['service', 'experience'] },
  { title: 'First contact and the free consultation', entry: '679049330', ask: 'What happens when someone reaches out?', items: ['consult', 'phone', 'reply', 'safe'], key: ['consult'] },
  { title: 'Fees and insurance', entry: '402284521', ask: 'Are these the prices and plans you want people to see?', items: ['insurance', 'reduced', 'intake', 'cancel'], key: ['insurance', 'reduced', 'intake'] },
  { title: 'Testing', entry: '1025422597', ask: 'Is this how your evaluations work?', items: ['ages', 'autism', 'report'], key: ['ages'] },
  { title: 'Veterans', entry: '490173737', ask: 'Is this right for the veterans and units you work with?', items: ['claims', 'seminars'], key: ['claims'] },
  { title: 'Therapy and the quiet minute', entry: '830818723', ask: 'Does this match how you work with people?', items: ['pace', 'calm'] },
  { title: 'The office', entry: '2124785294', ask: 'What should someone know before they arrive?', items: ['suite', 'hours', 'telehealth', 'transit'] },
  { title: 'Privacy and the law', entry: '755930403', ask: 'These need your eye, and then your attorney’s or malpractice carrier’s.', items: ['privacy', 'state', 'records'] },
  { title: 'Photos and practical details', entry: '22718837', ask: 'What do we need to finish the real site?', prompts: ['Do you have a larger portrait, a logo or brand colors? The portrait here is only 350 pixels wide.', 'Could we get two or three photos of the real office, or a one-minute video introduction?', 'Which SimplePractice plan are you on? The booking window on a separate site needs the Plus plan.', 'Who can sign in to your domain and email accounts, and is the domain set to renew?', 'Who will update the site, and when would you like it live?'] },
];
export const other = { title: 'Anything else', entry: '263120794' };
