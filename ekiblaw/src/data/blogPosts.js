import personalinjury from '../assets/personalinjury.webp';
import politicalgovernance from '../assets/politicalgovernance.webp';
import solicitor from '../assets/solicitor.webp';
import businesslaw from '../assets/businesslaw.webp';
import firstOffenderCover from '../assets/blog-first-offender.webp';
import tortReformCover from '../assets/blog-tort-reform.webp';

/*
 * Every post shown in the "Blog Post" section, newest first.
 *
 * Posts with `sections` are rendered by the shared article template
 * (src/pages/BlogArticle.jsx) at /blog/<slug>. Older posts link to their
 * own hand-built pages via `route`.
 */
const blogPosts = [
  {
    slug: 'georgia-first-offender-act-2026',
    route: '/blog/georgia-first-offender-act-2026',
    image: firstOffenderCover,
    imagePosition: 'center 12%',
    category: 'Criminal Defense',
    date: 'December 2, 2026',
    readTime: '4 min read',
    isNew: true,
    title: "Georgia's First Offender Act Just Got Stronger: What HB 162 Means for You",
    content:
      'Since July 1, 2026, first offender records in Georgia are sealed at sentencing, not years later. Here is what changed and who benefits.',
    sections: [
      {
        paragraphs: [
          'For more than fifty years, Georgia\'s First Offender Act has offered people facing their first criminal charge a path to move forward without a conviction on their record. A new law that took effect on July 1, 2026 closes one of the biggest gaps in that promise.',
        ],
      },
      {
        heading: 'What is the First Offender Act?',
        paragraphs: [
          'Created in 1968, the First Offender Act lets a judge sentence an eligible person to probation, a fine or other conditions without entering a conviction. If the person completes the sentence successfully, they are discharged without a criminal conviction.',
          'It is generally available to people who have not previously been convicted of a felony or used first offender treatment before. Some offenses are excluded, including DUIs, serious violent felonies and certain sexual offenses.',
        ],
      },
      {
        heading: 'The problem the new law fixes',
        paragraphs: [
          'Under the old rules, first offender records were usually sealed only after the sentence was finished. A probation term can last years, and during that time the record could be public. Private background check companies could collect it, and it could follow someone into job, housing and school applications long after it was sealed.',
        ],
      },
      {
        heading: 'What changed on July 1, 2026',
        bullets: [
          'For anyone sentenced under the First Offender Act on or after July 1, 2026, the record is restricted and the court file is sealed at the time of sentencing.',
          'Access is limited to judges, prosecutors, defense attorneys and law enforcement. The records can still appear in background checks for firearm licenses and purchases.',
          'The law (House Bill 162) was sponsored by Rep. Leesa Hagan and signed by Gov. Brian Kemp in May 2026.',
        ],
      },
      {
        heading: 'What if I was sentenced before July 1, 2026?',
        paragraphs: [
          'The law also creates a process for some people who successfully completed a first offender sentence before the change to ask the court to seal qualifying records. Whether you qualify depends on the details of your case, so it is worth having an attorney review it.',
        ],
      },
      {
        heading: 'Sealing can be undone',
        paragraphs: [
          'The protection depends on completing the sentence. If someone violates probation or other court-ordered conditions, the judge can revoke first offender status, unseal the record and enter a conviction. Following every condition of your sentence matters.',
        ],
      },
      {
        heading: 'How we can help',
        paragraphs: [
          'If you are facing a first charge, first offender treatment may be one of the most important options in your case. If you completed a first offender sentence in the past, you may be able to have your record sealed. Contact Ekib Ekure Law to talk through your situation.',
        ],
      },
    ],
    sources: [
      { label: 'Georgia Public Defender Council: A Second Chance', href: 'https://gapubdef.org/articles/a-second-chance-first-offender-act' },
      { label: 'Georgia Recorder (via Cobb County Courier): A new law hopes to deliver on a second chance', href: 'https://cobbcountycourier.com/2026/07/a-decades-old-law-promised-georgians-a-second-chance-a-new-law-hopes-to-deliver-on-that-promise/' },
      { label: 'Georgia General Assembly: HB 162', href: 'https://www.legis.ga.gov/legislation/69600' },
    ],
  },
  {
    slug: 'georgia-tort-reform-injury-claims-2026',
    route: '/blog/georgia-tort-reform-injury-claims-2026',
    image: tortReformCover,
    imagePosition: 'center 12%',
    category: 'Personal Injury',
    date: 'December 2, 2026',
    readTime: '5 min read',
    isNew: true,
    title: 'Hurt in Georgia? How the Tort Reform Law Shapes Injury Claims in 2026',
    content:
      "Georgia's tort reform law changed how injury cases are argued and proven. Here is what accident victims should know before filing a claim.",
    sections: [
      {
        paragraphs: [
          'In April 2025, Gov. Brian Kemp signed the Georgia Tort Reform Act (Senate Bills 68 and 69). Most injury claims filed today fall under its rules, and it changes how cases are argued and proven. If you have been hurt in a crash, a fall or another accident, here is what you should know.',
        ],
      },
      {
        heading: 'There is still no cap on damages',
        paragraphs: [
          'The law does not put a dollar limit on what an injured person can recover for medical bills, lost wages or pain and suffering. What it changes is the evidence and procedure used to prove those losses.',
        ],
      },
      {
        heading: 'The key changes',
        bullets: [
          'Seat belts: In car crash cases filed on or after April 21, 2025, the defense can now tell the jury whether you were wearing a seat belt and argue that it affected your injuries or your share of fault.',
          'Medical bills: For claims arising after the law took effect, juries may consider what was actually paid for treatment (for example by health insurance), not only the amount originally billed.',
          'Pain and suffering: Lawyers can still ask for noneconomic damages, but the amount they argue for must be tied to the evidence of what you went through.',
          'Split trials: Either side can ask to try fault and damages in separate phases before the same jury.',
          'Negligent security: New rules make it harder to hold property owners responsible when someone is hurt by a third party\'s crime on their property.',
          'Dismissals: A plaintiff can now voluntarily dismiss a case on their own only within 60 days after the defendant files an answer.',
        ],
      },
      {
        heading: 'What this means for you',
        paragraphs: [
          'Because the evidence rules are stricter, how a claim is documented from day one matters more than ever.',
        ],
        bullets: [
          'Get medical care promptly and follow your treatment plan.',
          'Keep every bill, explanation of benefits and receipt.',
          'Write down how your injuries affect your daily life, work and family.',
          'Take photos of the scene, vehicles and injuries, and collect witness contact details.',
          'Talk to a lawyer before giving a recorded statement to an insurance company.',
        ],
      },
      {
        heading: 'Do not wait too long',
        paragraphs: [
          'Georgia generally gives injured people two years from the date of injury to file a lawsuit, and some claims have shorter notice deadlines. Building a strong case under the new rules takes time, so speaking with an attorney early protects your options.',
          'Ekib Ekure Law represents people injured by the negligence of others. Contact us to discuss your claim.',
        ],
      },
    ],
    sources: [
      { label: 'Levy Pruett Carter: The Georgia Tort Reform Act and its effective dates', href: 'https://levypruettcarter.com/legal-blog/2025/5/6/the-georgia-tort-reform-act-changes-made-by-sb68-and-thier-effective-dates' },
      { label: 'LawsuitLegal: 2026 tort law changes by state', href: 'https://www.lawsuitlegal.com/injury-lawyer/2026-tort-law-changes-by-state.php' },
    ],
  },
  {
    image: 'https://cdn.builder.io/api/v1/image/assets/TEMP/7ddac9cd411389d8138da087224da6da6a1dc6214188c635d2f61f4102076279?placeholderIfAbsent=true&apiKey=548d97d02f3248759f0eec44133ed12e',
    category: 'Criminal Law',
    title: 'Criminal Law',
    content: 'Today marks the 60th anniversary of Gideon v. Wainwright, the Supreme Court’s landmark decision on the right to counsel.',
    route: '/blogone',
  },
  {
    image: politicalgovernance,
    category: 'Governance',
    title: 'The New Corporate Political Governance',
    content: 'Governance matters. The governance of our business and political institutions impacts all aspects of our lives.',
    route: '/blogtwo',
  },
  {
    image: solicitor,
    category: 'Legal Ethics',
    title: 'Solicitor involved in false PI claim loses strike-off appeal',
    content: 'A solicitor who made a fraudulent claim for personal injury compensation was rightly struck off, the High Court has ruled.',
    route: '/blogthree',
  },
  {
    image: personalinjury,
    category: 'Personal Injury',
    title: 'Court rules that claims survive despite personal injury dishonesty',
    content: 'The courts have served up further signs that lying on a personal injury claim is not to be treated as the death knell for other heads of loss.',
    route: '/blogfour',
  },
  {
    image: businesslaw,
    category: 'Corporate Law',
    title: 'Corporate Law',
    content: 'Understanding corporate law essentials for better decision-making in your business.',
    route: '/blogfive',
  },
];

export default blogPosts;
