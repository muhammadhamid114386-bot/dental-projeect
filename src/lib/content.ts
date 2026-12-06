export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
};
export const services: Service[] = [
  {
    slug: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    summary: 'Remove plaque & keep your smile fresh.',
    description:
      'A visit focused on cleaning your teeth and discussing your day-to-day oral care. Your clinician will explain the approach that is appropriate for you.',
    image: 'teeth-cleaning',
  },
  {
    slug: 'cavity-treatment',
    title: 'Cavity Treatment',
    summary: 'Restore & protect your natural teeth.',
    description:
      'A consultation to assess a concern with a tooth and discuss suitable restorative options. Your clinician will explain any recommended treatment before you decide.',
    image: 'cavity-treatment',
  },
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    summary: 'Explore natural-looking replacement options.',
    description:
      'An individual consultation about replacing missing teeth. Suitability, treatment stages, alternatives and costs need to be assessed with your dental clinician.',
    image: 'dental-implants',
  },
  {
    slug: 'orthodontics',
    title: 'Orthodontics',
    summary: 'Explore options to straighten your teeth.',
    description:
      'A consultation about tooth alignment and the options that may suit your needs. The right approach and treatment duration depend on an individual assessment.',
    image: 'orthodontics',
  },
];
export const faqs = [
  [
    'How does the appointment demo work?',
    'Choose a service, select a sample date and time, and try the form with dummy details. Submit displays a thank-you message only. Nothing is sent or saved, and no appointment is booked.',
  ],
  [
    'What should I bring to my first visit?',
    'In a real clinic, the team would explain how to prepare when confirming your visit. This website is a design demo and does not arrange real visits.',
  ],
  [
    'Can I change my requested time?',
    'In the demo, use Back or Edit details to change your sample selection before submitting. The example times are illustrative and are not connected to a real clinic schedule.',
  ],
  [
    'I feel nervous about dental visits. Can I let you know?',
    'Your comfort is a useful conversation to have with your dental team. Please use dummy text in this demo and avoid entering personal or medical information.',
  ],
  [
    'Are the clinic images and appointments live?',
    'This is a frontend design reference with supplied concept imagery. Both forms show a thank-you message only; there is no booking system, message delivery or data storage.',
  ],
];
export const visitSteps = [
  ['Choose your care', 'Explore a treatment or start with a general consultation.'],
  ['Request a time', 'Find an available date and share a few contact details.'],
  ['Receive confirmation', 'The team reviews your request and confirms your visit.'],
  ['Feel prepared', 'Ask any questions and arrive ready for your appointment.'],
];
