# Design research

Reviewed December 29, 2026. Most published advice on therapist websites comes from agencies and website builders, so stronger sources are listed first.

| Finding | Source | What it changed here |
|---|---|---|
| Clients judged fit from the photo and wording more than from qualifications | [Doctoral thesis, University of Brighton](https://research.brighton.ac.uk/p/en/studenttheses/what-factors-influence-a-clients-choice-of-counsellor-or-psychoth) | Portrait and first-person voice in the first screen |
| An exit button suits only pages where the content could put someone at risk. It can put off other visitors | [GOV.UK, user research](https://design-system.service.gov.uk/components/exit-this-page/) | "Leave site" is on Therapy and Contact only |
| An exit button does not clear browser history, and people should be told | [NNEDV Safety Net, expert advice](https://www.techsafety.org/agency-website-safety-tips) | Explained in the Therapy questions |
| Short chunks, literal words, visible steps, no unexpected movement | [W3C cognitive accessibility guidance](https://www.w3.org/TR/coga-usable/) | Nothing moves until asked, steps are numbered, few metaphors |
| Veterans can see seeking help as weakness or a career risk | [RAND](https://www.rand.org/health-care/projects/navigating-mental-health-care-for-veterans/barriers-to-care.html) | "Will my command, department or employer find out?" is the first thing on the page, already open |
| CPT and PE are recommended for PTSD, with typical session counts | National Center for PTSD: [CPT](https://www.ptsd.va.gov/professional/treat/txessentials/cpt_for_ptsd_pro.asp), [PE](https://www.ptsd.va.gov/professional/treat/txessentials/prolonged_exposure_pro.asp) | Treatment descriptions on Therapy |
| Self-pay clients have a right to a cost estimate, and can dispute $400 or more over it | [CMS](https://www.cms.gov/medical-bill-rights/know-your-rights/no-insurance) | Fees page |

## The pause
What the evidence supports, and what it doesn't. This is an offer of a calm moment, not a treatment, and the site makes no claim that it treats anxiety.

| Finding | Source | What it changed here |
|---|---|---|
| In 1,054 anxious adults, all 12 single app exercises beat waiting or reading. Watching the breath **without changing it** had the largest effect (d = 1.5). Deliberate deep belly breathing was near the bottom (0.6). Exercises averaged about 10 minutes. The app's maker funded the study, only immediate effects were measured, and most comparisons between exercises were exploratory. | [Sandkühler et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11981704/) | The default follows the visitor's own breath. A set pace is a choice, not the starting point. |
| In the same trial, guided imagery (d = 1.3) and "dropping anchor", which moves from sound to body to sight (d = 1.0), also did well. | Same study | The longer version adds imagery of the lake. The no-breathing version goes hear, feel, see. The tap-to-count format is ours and has not been tested. |
| Breathing programs with sessions under 5 minutes were less often effective. Guidance from a live or recorded person was more common in the ones that worked. These are associations. | [Bentley et al., 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10741869/) | One minute is offered as a taste, with an option to stay for five. Ask whether the clinician would record the guidance. |
| A longer out-breath did not clearly beat an equal one over 12 weeks (100 adults). | [Slow breathing and extended exhale, 2023](https://doi.org/10.1016/j.ctim.2023.102937) | The guided pace is 4 in and 6 out because it is slow, and we make no claim for the ratio. |
| Relaxation makes some people more anxious. In one small study of chronically anxious people, 17% felt worse during it. | [Relaxation-induced anxiety, 1988](https://pubmed.ncbi.nlm.nih.gov/3069875/) | Said plainly before starting. A no-breathing choice sits beside it, Stop is always visible, and no ending tells people they should feel better. |
| In a lab study of 14 people, breathing guides made of light or soft noise were liked. Vibration was not. | [Breeze, 2018](https://arxiv.org/abs/1802.04995) | Light rises with the breath. Sound is optional. No vibration. |
| Natural sounds were linked to less stress and annoyance, and water sounds to better mood. Studies varied widely. | [Buxton et al., 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8040792/) | Optional water-like sound, off until chosen. It is generated, not a recording of real water. |
| Bright, saturated colors raised arousal. Blue and green were less arousing than red (62 people). | [Wilms and Oberfeld, 2018](https://pubmed.ncbi.nlm.nih.gov/28612080/) | Muted blues and greens drift about every 20 seconds, with a warm horizon only at the end. |

**Attention and ADHD.** Some studies find that added stimulation helps people with attention problems focus, but most are with children and teens, and it can distract others. So the scene holds attention by giving people something to do (press, let go, notice), clears the rest of the page away, and changes slowly. No study we found tests this design with adults who have ADHD.

## Similar sites reviewed
- **The Headstrong Project, Cohen Veterans Network, Road Home Program at Rush**: headlines say exactly what they do, and visitors are split by who they are. Adopted as the "What brings you here?" chooser, without flags or navy.
- **SpringSource, Beachfront Anxiety Specialists**: calm nature scenes, but the clinicians are not in the first screen.
- **Dr. Sara Douglas**: the closest match for testing. Clear credentials, with cost not visible on the first screen.
- **Danielle Espinosa**: strong personal voice and portrait, below the first screen.
- **Octave**: a short path by need, and cost stated early.

## Left out on purpose
- **Testimonials.** Psychology ethics rules restrict asking current clients for them.
- **Analytics and ad pixels.** Visits to a mental health site are sensitive.
- **Autoplay, carousels and pop-ups.**
