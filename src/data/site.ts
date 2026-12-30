export const CONTACT = {
  brand: 'Override Gaming',
  tagline: 'Console Rentals & Repairs',
  phoneDisplay: '+91 94414 63336',
  phoneHref: 'tel:+919441463336',
  whatsappNumber: '919441463336',
  whatsappBase: 'https://wa.me/919441463336',
  instagramHandle: '@override_rentals26',
  instagramUrl: 'https://www.instagram.com/override_rentals26/',
  upiId: '9347263560@ibl',
  upiPayee: 'KARRI SURYA NARAYANA SRAVANTH',
  addressLine1: 'D.no: 50-6-10/1, Vishnalayam Street',
  addressLine2: 'Jagannaickpur, Kakinada, 533002',
  addressFull: 'D.no: 50-6-10/1, Vishnalayam Street, Jagannaickpur, Kakinada, 533002',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('D.no 50-6-10/1, Vishnalayam Street, Jagannaickpur, Kakinada, 533002'),
  hours: '10 AM – 10 PM',
  deposit: 1000,
  extraControllerPerDay: 149,
  lateFeePerHour: 50,
  extensionPerDay: 900,
} as const;

export const GTA_TRAILER = {
  youtubeId: 'rz1B4B2yBZY',
  watchUrl: 'https://www.youtube.com/watch?v=rz1B4B2yBZY',
  title: 'Grand Theft Auto VI Launch Trailer',
} as const;

export type RentalPackage = {
  days: number;
  price: number;
  tag: string;
  delivery: boolean;
};

export const PACKAGES: RentalPackage[] = [
  { days: 2, price: 1799, tag: 'QUICK RUN', delivery: false },
  { days: 3, price: 2599, tag: 'LONG WEEKEND', delivery: false },
  { days: 5, price: 3799, tag: 'DELIVERY INCLUDED', delivery: true },
  { days: 7, price: 4999, tag: 'BEST VALUE', delivery: true },
];

export type Game = {
  title: string;
  genre: string;
};

export const GAMES: Game[] = [
  { title: 'Grand Theft Auto VI', genre: 'OPEN WORLD' },
  { title: 'Mortal Kombat 1', genre: 'FIGHTING' },
  { title: "Marvel's Spider-Man", genre: 'ACTION' },
  { title: 'God of War Ragnarök', genre: 'ACTION ADVENTURE' },
  { title: 'Uncharted: Legacy of Thieves Collection', genre: 'ADVENTURE' },
  { title: 'WWE 2K26', genre: 'WRESTLING' },
  { title: 'Ghost of Tsushima', genre: 'OPEN WORLD' },
  { title: 'Resident Evil 4', genre: 'SURVIVAL HORROR' },
  { title: 'Resident Evil Requiem', genre: 'SURVIVAL HORROR' },
  { title: 'The Last of Us Part I', genre: 'ACTION ADVENTURE' },
];

export type Faq = {
  question: string;
  answer: string;
};

export const FAQS: Faq[] = [
  {
    question: 'Where do I pick up the console?',
    answer: `Pick up from ${CONTACT.addressFull}. We are open every day from ${CONTACT.hours}. Bring a valid government ID with you.`,
  },
  {
    question: 'Do you deliver?',
    answer:
      'Yes. Delivery is available on 5-day and 7-day packages. Add your delivery area when booking, and we will confirm the delivery charge and time on WhatsApp.',
  },
  {
    question: 'What is included in a rental?',
    answer:
      'Every rental includes a PS5 console, one DualSense controller, the power and HDMI cables, and pre-installed games. The rental fee is separate from the ₹1,000 refundable security deposit.',
  },
  {
    question: 'Can I add a second controller?',
    answer:
      'Yes. Every package includes one controller. You can add a second controller for ₹149 per day when booking. The extra controller charge is based on the number of days in your package.',
  },
  {
    question: 'How do I pay by UPI?',
    answer: `Choose UPI during booking. Scan the PhonePe QR or pay to ${CONTACT.upiId}, then enter the payment reference. We confirm the booking after we verify the payment.`,
  },
  {
    question: 'What happens if I return late or want to extend?',
    answer:
      'Late returns are charged ₹50 per hour. If you want to keep the console longer, ask for an extension before the return time. Extensions cost ₹900 per extra day, need our approval, and depend on console availability.',
  },
  {
    question: 'What if the console or controller is damaged?',
    answer:
      'We check the equipment when you return it. If it is in good condition, your ₹1,000 deposit is refunded through UPI within 24 hours. Damage, missing parts, a broken security seal, or loss are handled as per the rental agreement.',
  },
  {
    question: 'Which repairs do you handle?',
    answer:
      'We clean and service consoles, fix overheating issues, repair controllers, repair stick drift, and install TMR anti-drift analog sticks in controllers. There is no inspection fee. Send us the problem on WhatsApp for a quote.',
  },
];

const quote = (message: string) => `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;

export const QUOTE_URLS = {
  general: quote("Hi Override Gaming, I'd like a quote. I'm looking for:"),
  repair: quote('Hi Override Gaming, I need a repair quote. Device: ___. Problem: ___'),
  games: quote("Hi Override Gaming, please share today's game list and PS5 rental availability."),
  delivery: quote("Hi Override Gaming, I'd like to arrange delivery for my PS5 rental."),
};

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatINR = (value: number) => inr.format(value);
