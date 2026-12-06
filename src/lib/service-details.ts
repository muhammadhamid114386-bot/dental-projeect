import type { Topic } from '@/components/Interior';

type ServiceDetail = {
  category: string;
  intro: string;
  overviewTitle: string;
  overview: string;
  visit: readonly Topic[];
  questions: readonly Topic[];
  resource: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  'teeth-cleaning': {
    category: 'Preventive care',
    intro:
      'A professional clean and time to talk through the everyday habits that support your smile.',
    overviewTitle: 'A fresh start for your smile.',
    overview:
      'A professional cleaning removes plaque and hardened tartar from the teeth. It’s also a chance to talk about areas that are easy to miss at home and ask about any changes you’ve noticed in your gums.',
    visit: [
      [
        'Talk through your routine',
        'Share what’s working at home and mention any sensitivity or gum changes you have noticed.',
      ],
      [
        'Have your teeth cleaned',
        'Your dental professional explains what they plan to clean and adapts the visit to what they find.',
      ],
      ['Leave with a plan', 'Discuss any areas to pay attention to and when to check in again.'],
    ],
    questions: [
      [
        'Is a cleaning the same as a checkup?',
        'A checkup evaluates your teeth and gums. A cleaning removes deposits from the teeth. The two are often scheduled together.',
      ],
      [
        'What if my teeth are sensitive?',
        'Mention sensitivity before the cleaning starts so your dental professional can discuss comfort options and check in with you during the visit.',
      ],
      [
        'How often should I have a cleaning?',
        'The interval depends on your oral health. Ask your dental professional what schedule makes sense for you.',
      ],
    ],
    resource: 'https://www.mouthhealthy.org/dental-care/dental-treatment-terms/',
  },
  'cavity-treatment': {
    category: 'Restorative care',
    intro: 'Understand what’s happening with a tooth and explore ways to restore it.',
    overviewTitle: 'Care that starts with the cause.',
    overview:
      'Tooth decay can affect different parts of a tooth. A dentist assesses the extent of the decay and explains the options. When a filling is appropriate, its material and shape are chosen for that particular tooth.',
    visit: [
      [
        'Point out what’s changed',
        'Explain when you noticed the concern and what you feel when you eat, drink or bite.',
      ],
      [
        'Review what the dentist finds',
        'Your dentist examines the tooth and may use an X-ray when it helps clarify the extent of decay.',
      ],
      [
        'Discuss a restoration',
        'Ask about suitable options, what the visit would involve and how to care for the tooth afterward.',
      ],
    ],
    questions: [
      [
        'Does every cavity need a filling?',
        'Early decay and an established cavity can require different approaches. A dentist assesses how far the decay has progressed before discussing treatment.',
      ],
      [
        'Can a filling match my tooth color?',
        'Tooth-colored materials are available. The location and size of the cavity help determine which materials are suitable.',
      ],
      [
        'Can we discuss comfort before treatment?',
        'Yes. A dentist can explain comfort options, including local anesthetic when appropriate, before treatment begins.',
      ],
    ],
    resource: 'https://www.mouthhealthy.org/all-topics-a-z/dental-filling-options',
  },
  'dental-implants': {
    category: 'Tooth replacement',
    intro:
      'Explore implant-supported options and understand the stages of replacing a missing tooth.',
    overviewTitle: 'A plan for the space left behind.',
    overview:
      'A dental implant acts as a support for a replacement tooth. A consultation looks at your oral health and the area around the missing tooth, then compares implants with other ways to fill the space.',
    visit: [
      [
        'Discuss what you want to replace',
        'Explain how the space affects eating, speaking or the way you feel about your smile.',
      ],
      [
        'Assess the site',
        'Your clinician considers your oral health and may use imaging to evaluate the bone where an implant would sit.',
      ],
      [
        'Map the stages',
        'Ask about placement, healing, the final restoration and alternatives such as a bridge or removable denture.',
      ],
    ],
    questions: [
      [
        'Does an implant replace the entire tooth?',
        'The implant is the support in the jaw. In a single-tooth restoration, a custom crown is attached to that support.',
      ],
      [
        'Can the whole process be completed in one visit?',
        'Implant treatment typically involves several stages. Timing depends on the site, healing and the type of restoration planned.',
      ],
      [
        'What if an implant isn’t suitable for me?',
        'Ask your clinician to compare alternatives, including a bridge or removable denture, with your priorities in mind.',
      ],
    ],
    resource: 'https://www.mouthhealthy.org/all-topics-a-z/implants/',
  },
  orthodontics: {
    category: 'Tooth alignment',
    intro:
      'Start a conversation about tooth alignment, how your bite fits together and the options to consider.',
    overviewTitle: 'A closer look at your bite.',
    overview:
      'Orthodontic care looks at how teeth line up and how the upper and lower teeth meet. A consultation can help you understand which options fit your needs and what each would mean day to day.',
    visit: [
      [
        'Talk about your goals',
        'Discuss crowding, spacing or anything you notice when your teeth come together.',
      ],
      [
        'Assess how the teeth meet',
        'Your clinician examines the alignment and bite. Photos, scans or X-rays may help with planning.',
      ],
      [
        'Compare treatment and follow-up',
        'Discuss braces or clear aligners where suitable and ask how retainers fit into the plan afterward.',
      ],
    ],
    questions: [
      [
        'What can orthodontics help with?',
        'Orthodontic assessment considers crowded or spaced teeth and whether the upper and lower teeth meet comfortably when you bite.',
      ],
      [
        'How are braces and clear aligners different?',
        'Braces are fixed to the teeth, while clear aligners are removable trays. An assessment helps determine which can address the movement needed.',
      ],
      [
        'Do retainers matter after treatment?',
        'Retainers help hold teeth in their new positions. Your clinician discusses the type and wear schedule after orthodontic treatment.',
      ],
    ],
    resource: 'https://www.mouthhealthy.org/all-topics-a-z/orthodontics/',
  },
};
