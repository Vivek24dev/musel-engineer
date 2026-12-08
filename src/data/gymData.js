export const GYM_INFO = {
  name: 'Muscle Engineer Gym Shivamogga',
  fullName: 'Muscle Engineer Gym Shivamogga',
  city: 'Shivamogga',
  neighborhood: 'Vinoba Nagara',
  phoneDisplay: '+91 80506 95898',
  phoneRaw: '918050695898',
  email: 'muscleengineergym@gmail.com',
  address:
    '60 Feet Rd, above Murthy Cycles, near Shubhamangala Kalyan Mantapa, Manjunath Complex, Netaji Layout, Vinoba Nagara, Shivamogga, Karnataka 577204',
  shortAddress: '60 Feet Rd, Above Murthy Cycles, Vinoba Nagara, Shivamogga',
  googleMapsUrl:
    'https://www.google.com/maps/place/Gym+Shivamogga+-+Muscle+Engineer+Gym/@13.9469334,75.5603287,17z/data=!3m1!4b1!4m6!3m5!1s0x3bbbaf1e1fb5b703:0x3c0b2acc6f97e3ff!8m2!3d13.9469334!4d75.5603287!16s%2Fg%2F11y2sl4x46?hl=en-US',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=13.9469334,75.5603287&z=17&output=embed',
  rating: '4.9',
  reviewCountLabel: '80+ Google & Local Reviews',
  images: {
    hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=80',
    strength:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80',
    cardio:
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80',
    personalTraining:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80',
    functional:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
    trainerOne:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
    trainerTwo:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    trainerThree:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
  },
};

export const HOURS_SCHEDULE = [
  { day: 'Monday', hours: '5:30 AM – 10:00 PM', open: true },
  { day: 'Tuesday', hours: '5:30 AM – 10:00 PM', open: true },
  { day: 'Wednesday', hours: '5:30 AM – 10:00 PM', open: true },
  { day: 'Thursday', hours: '5:30 AM – 10:00 PM', open: true },
  { day: 'Friday', hours: '5:30 AM – 10:00 PM', open: true },
  { day: 'Saturday', hours: '5:30 AM – 9:00 PM', open: true },
  { day: 'Sunday', hours: 'Closed', open: false },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Claim Free Trial',
    description: 'Book your complimentary session online or via WhatsApp in under 30 seconds.',
  },
  {
    step: '02',
    title: 'Guided Floor Tour',
    description: 'Meet our coaches at 60 Feet Rd, inspect the equipment, and discuss your goals.',
  },
  {
    step: '03',
    title: 'Start Training',
    description: 'Pick a morning or evening batch and follow a structured plan built for your body.',
  },
];

export const PROGRAMS = [
  {
    id: 'strength',
    tag: 'HYPERTROPHY & POWER',
    title: 'Strength & Bodybuilding',
    description:
      'Commercial-grade free weights, squat racks, plate-loaded machines, and progressive overload coaching for lean muscle gain.',
    image: GYM_INFO.images.strength,
    highlights: ['Olympic Barbells & Racks', 'Guided Split Programming', 'Beginner to Advanced'],
  },
  {
    id: 'cardio',
    tag: 'CONDITIONING',
    title: 'Cardio & Fat Loss',
    description:
      'Dedicated treadmill and cycling zone paired with high-output HIIT circuits to torch calories and build cardiovascular stamina.',
    image: GYM_INFO.images.cardio,
    highlights: ['Heart-Rate Zone Training', 'Sustainable Fat-Loss Plans', 'High-Energy Circuits'],
  },
  {
    id: 'pt',
    tag: 'COACHED 1-ON-1',
    title: 'Personal Training',
    description:
      'Dedicated coach accountability, real-time form correction, custom workout splits, and practical Indian meal guidance.',
    image: GYM_INFO.images.personalTraining,
    highlights: ['1-on-1 Form Coaching', 'Weekly Progress Check-ins', 'Custom Diet Chart'],
  },
  {
    id: 'functional',
    tag: 'ATHLETIC MOBILITY',
    title: 'Functional & Core',
    description:
      'Kettlebell flows, core conditioning, and mobility drills designed to improve posture, joint stability, and daily energy.',
    image: GYM_INFO.images.functional,
    highlights: ['Joint Mobility & Posture', 'Core Stability Drills', 'All Fitness Levels'],
  },
];

export const GOOGLE_REVIEWS = [
  {
    reviewer: 'Karthik Gowda',
    rating: 5,
    timeAgo: 'Verified Local Member',
    text: 'One of the cleanest and best-maintained gyms in Vinoba Nagara. All the equipment is in top condition and the trainers actually pay attention to your posture and form.',
  },
  {
    reviewer: 'Prashanth Shetty',
    rating: 5,
    timeAgo: 'Verified Local Member',
    text: 'Great atmosphere for serious strength training as well as beginners. Easy to reach on 60 Feet Road above Murthy Cycles, and the coaches are very approachable.',
  },
  {
    reviewer: 'Sneha Kulkarni',
    rating: 5,
    timeAgo: 'Verified Local Member',
    text: 'Hygienic floor, supportive trainers, and flexible timings from 5:30 AM till night. Never feels chaotic even during evening hours.',
  },
];

export const TRANSFORMATIONS = [
  {
    name: 'Rohan M.',
    timeframe: '16 Weeks',
    goal: 'Fat Loss & Conditioning',
    result: '-11 kg Body Weight',
    quote: 'Consistent 6:30 AM strength + cardio sessions and simple home-food protein tracking.',
    isDemo: true,
  },
  {
    name: 'Arjun S.',
    timeframe: '24 Weeks',
    goal: 'Lean Muscle Gain',
    goalTag: 'HYPERTROPHY',
    result: '+6.5 kg Lean Mass',
    quote: 'Structured push-pull-legs split with progressive overload on compound lifts.',
    isDemo: true,
  },
  {
    name: 'Meghana R.',
    timeframe: '12 Weeks',
    goal: 'Strength & Stamina',
    result: 'Zero Back Pain + -5 kg',
    quote: 'Guided 1-on-1 mobility and strength coaching built confidence from day one.',
    isDemo: true,
  },
];

export const TRAINERS = [
  {
    name: 'Vikram Rao',
    role: 'Head Coach — Strength & Hypertrophy',
    experience: '7+ Years Experience',
    specialty: 'Powerbuilding, Biomechanics & Competition Prep',
    image: GYM_INFO.images.trainerOne,
    isDemo: true,
  },
  {
    name: 'Darshan Naik',
    role: 'Conditioning & Fat-Loss Coach',
    experience: '5+ Years Experience',
    specialty: 'HIIT Conditioning, Metabolic Training & Diet Planning',
    image: GYM_INFO.images.trainerTwo,
    isDemo: true,
  },
  {
    name: 'Ananya Hegde',
    role: 'Personal Trainer & Mobility Specialist',
    experience: '4+ Years Experience',
    specialty: 'Beginner Foundations, Core Stability & Women’s Fitness',
    image: GYM_INFO.images.trainerThree,
    isDemo: true,
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: '1-month',
    duration: '1 Month',
    subtitle: 'Flexible Monthly Access',
    popular: false,
    badge: null,
    perks: [
      'Full access to Strength & Cardio floor',
      'Flexible 5:30 AM – 10:00 PM entry',
      'General trainer floor guidance',
      'Locker & changing room access',
    ],
    whatsappText: "Hi Muscle Engineer Gym, I'd like to know the fee for the 1 Month membership plan.",
  },
  {
    id: '3-months',
    duration: '3 Months',
    subtitle: '90-Day Transformation Favorite',
    popular: true,
    badge: 'MOST POPULAR',
    perks: [
      'Full Strength, Cardio & Functional zones',
      'Complimentary starter workout split',
      'Basic Indian diet & nutrition chart',
      'Bi-weekly body composition check-in',
      'Priority morning & evening batch slots',
    ],
    whatsappText: "Hi Muscle Engineer Gym, I'd like to know the fee for the 3 Months (Most Popular) plan.",
  },
  {
    id: '12-months',
    duration: '12 Months',
    subtitle: 'Best Long-Term Value',
    popular: false,
    badge: 'BEST VALUE',
    perks: [
      'Unlimited annual gym floor access',
      '1-on-1 goal assessment & custom split',
      'Quarterly program & diet updates',
      '1 Free guest pass per month',
      'Priority Personal Training upgrade rates',
    ],
    whatsappText: "Hi Muscle Engineer Gym, I'd like to know the fee for the 12 Months annual plan.",
  },
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${GYM_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}
