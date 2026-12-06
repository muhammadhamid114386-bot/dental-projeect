export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  enabled: boolean;
  position: number;
};
export const initialServices: Service[] = [
  {
    slug: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    summary: 'Remove plaque & keep your smile fresh.',
    description:
      'A visit focused on cleaning your teeth and discussing your day-to-day oral care. Your clinician will explain the approach that is appropriate for you.',
    image: 'teeth-cleaning',
    enabled: true,
    position: 0,
  },
  {
    slug: 'cavity-treatment',
    title: 'Cavity Treatment',
    summary: 'Restore & protect your natural teeth.',
    description:
      'A consultation to assess a concern with a tooth and discuss suitable restorative options. Your clinician will explain any recommended treatment before you decide.',
    image: 'cavity-treatment',
    enabled: true,
    position: 1,
  },
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    summary: 'Explore natural-looking replacement options.',
    description:
      'An individual consultation about replacing missing teeth. Suitability, treatment stages, alternatives and costs need to be assessed with your dental clinician.',
    image: 'dental-implants',
    enabled: true,
    position: 2,
  },
  {
    slug: 'orthodontics',
    title: 'Orthodontics',
    summary: 'Explore options to straighten your teeth.',
    description:
      'A consultation about tooth alignment and the options that may suit your needs. The right approach and treatment duration depend on an individual assessment.',
    image: 'orthodontics',
    enabled: true,
    position: 3,
  },
];
export const faqs = [
  [
    'How do I request an appointment?',
    'Choose a service, select an available time and share your contact details. A request is not a confirmed appointment. The clinic must review and confirm it first.',
  ],
  [
    'What should I bring to my first visit?',
    'Once your request is confirmed, ask the team what to bring and how to prepare. You can also use the contact form for questions before requesting a visit.',
  ],
  [
    'Can I change my requested time?',
    'Please contact the clinic to request a change. Staff can reschedule a request subject to availability. Avoid sending medical details through the contact form.',
  ],
  [
    'I feel nervous about dental visits. Can I let you know?',
    'Yes. You can mention that you would like to discuss comfort and communication when the team contacts you. Please keep online notes brief and avoid sensitive medical information.',
  ],
  [
    'Are the clinic images and appointments live?',
    'This preview uses supplied concept imagery. Demo appointment requests are saved for testing only and do not arrange real dental care. Verified clinic details will be added before launch.',
  ],
];
export const visitSteps = [
  ['Choose your care', 'Explore a treatment or start with a general consultation.'],
  ['Request a time', 'Find an available date and share a few contact details.'],
  ['Receive confirmation', 'The team reviews your request and confirms your visit.'],
  ['Feel prepared', 'Ask any questions and arrive ready for your appointment.'],
];
