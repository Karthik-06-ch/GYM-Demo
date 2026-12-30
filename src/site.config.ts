import { THEME } from './theme';

// Single phone/WhatsApp source variable — all phone displays and wa.me links derive from this
const WHATSAPP_DIGITS = '918074265070';

export function formatIndianPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length === 12 && clean.startsWith('91')) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  return `+${clean}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

const FULL_ADDRESS =
  'Plot 42, 2nd Floor, Image Gardens Road, Madhapur, Hyderabad, Telangana 500081';

export interface StatItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  decimals: number;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  meta: string;
  title: string;
  description: string;
  includes: string[];
  image: string;
  alt: string;
}

export interface ResultStory {
  id: string;
  name: string;
  weeks: string;
  program: string;
  quote: string;
  stats: [string, string];
  image?: string;
  alt?: string;
  cropPosition?: string;
  isTextOnly?: boolean;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  alt: string;
  bio: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  category: 'TRAINING' | 'NUTRITION' | 'RECOVERY';
  readTime: string;
  date: string;
  author: string;
  image: string;
  alt: string;
  excerpt: string;
  featured?: boolean;
  body: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  monthlyPriceInr: number;
  subtitle: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface TimetableSlot {
  time: string;
  name: string;
  coach: string;
  intensity: 'Low' | 'Moderate' | 'High';
}

export interface DaySchedule {
  day: string;
  shortDay: string;
  slots: TimetableSlot[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  demoMode: true,
  demoBannerText: 'Sample website with demo content',
  demoTitleTag: 'DEMO',
  demoFootNote: 'Demo prices.',
  sampleStoryLabel: 'Sample story',

  theme: THEME,

  brand: {
    name: 'Apex Pulse Fitness',
    shortWordmark: 'APEX PULSE',
    tagline: 'Train with focus. Show up daily.',
    footerTaglineLead: 'TRAIN WITH FOCUS. ',
    footerTaglineMuted: 'SHOW UP DAILY.',
    estYear: '2018',
    footerEstTag: 'APEX PULSE · EST. 2018',
    city: 'Hyderabad',
    neighborhood: 'Madhapur',
    priceRange: '₹1,499 - ₹5,999',
  },

  contact: {
    whatsappDigits: WHATSAPP_DIGITS,
    phoneDisplay: formatIndianPhone(WHATSAPP_DIGITS),
    email: 'hello@apexpulse.example',
    address: FULL_ADDRESS,
    hoursSummary: 'Mon-Sat 5:30 AM-10:30 PM, Sunday 6:00 AM-12:00 PM',
    hoursLines: [
      { label: 'Mon – Sat', value: '5:30 AM – 10:30 PM' },
      { label: 'Sunday', value: '6:00 AM – 12:00 PM' },
    ],
    timezone: 'Asia/Kolkata',
    mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`,
    defaultWhatsAppGreeting:
      'Hi Apex Pulse Fitness! I would like to know more about memberships and book a trial session.',
  },

  social: [
    { label: 'Instagram', handle: '@apexpulse.hyd', url: 'https://instagram.com/apexpulse_demo' },
    { label: 'YouTube', handle: 'Apex Pulse Training', url: 'https://youtube.com/@apexpulse_demo' },
  ],

  nav: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Programs', path: '/programs' },
    { label: 'Results', path: '/results' },
    { label: 'Journal', path: '/journal' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' },
  ] as NavItem[],

  header: {
    statusTag: 'NEW MEMBERS WELCOME',
    ctaLabel: 'JOIN NOW',
    mobileMenuLabel: 'MENU',
    mobileCloseLabel: 'CLOSE',
  },

  stats: [
    { value: 8, suffix: '+', label: 'YEARS IN MADHAPUR', decimals: 0 },
    { value: 500, suffix: '+', label: 'ACTIVE MEMBERS', decimals: 0 },
    { value: 4.8, suffix: '/5', label: 'GOOGLE RATING', decimals: 1 },
  ] as StatItem[],

  marqueePhrases: [
    'NO SHORTCUTS',
    'NO EXCUSES',
    'JUST RESULTS',
    'EVERY DAY COUNTS',
    'CONSISTENCY',
    'STRENGTH',
    'PROGRESS',
  ],

  home: {
    hero: {
      intro:
        'A structured strength, conditioning, and coaching floor in Madhapur built for people who take their daily training seriously.',
      primaryCta: 'JOIN NOW',
      secondaryCta: 'VIEW PROGRAMS',
      labels: ['01 STRENGTH', '02 CARDIO', '03 TRANSFORMATION'],
      scrollCue: 'SCROLL',
      image: '/images/hero.jpg',
      alt: 'Apex Pulse Fitness main dark training floor with racks and barbells',
    },
    introStatement:
      'Real progress is never an accident. It is built through structured programming, attentive coaching on the floor, and showing up even on busy workdays across Hyderabad.',
    whoWeTrain: {
      tag: 'WHO WE TRAIN',
      headingLead: 'BUILD THE BODY ',
      headingMuted: "YOU'LL BE PROUD OF.",
      description:
        'Whether you are stepping onto a gym floor for the first time, targeting sustainable fat loss, chasing heavier compound lifts, or preparing for athletic milestones, our coaches give you a clear plan from day one.',
      linkText: 'FIND YOUR PROGRAM',
    },
    programsSection: {
      tag: 'PROGRAMS',
      headingLead: 'THREE WAYS ',
      headingMuted: 'TO TRAIN.',
      linkText: 'COMPARE PRICING',
    },
    resultsSection: {
      tag: 'MEMBER OUTCOMES',
      headingLead: 'EVERY MILESTONE ',
      headingMuted: 'FOLLOWS A METHOD.',
      linkText: 'VIEW ALL RESULTS',
    },
  },

  programs: [
    {
      id: 'strength',
      number: '01',
      meta: 'FREE WEIGHTS · BIOMECHANICS · PROGRESSION',
      title: 'Strength & Muscle Floor',
      description:
        'Competition-grade squat racks, calibrated plates, Olympic platforms, and plate-loaded machines arranged for uninterrupted progressive overload.',
      includes: [
        '6 power racks & lifting platforms',
        'Dumbbells from 2.5 kg to 50 kg',
        'Custom 4-week split templates',
        'Dedicated mobility & warm-up turf',
        'Certified floor coaches on duty',
        'Plate-loaded isolation zone',
      ],
      image: '/images/program-strength.jpg',
      alt: 'Athlete loading a barbell on the strength training floor',
    },
    {
      id: 'personal',
      number: '02',
      meta: '1-ON-1 COACHING · NUTRITION · ACCOUNTABILITY',
      title: 'Personal Training',
      description:
        'Dedicated 1-on-1 coaching tailored around your movement screen, work schedule, and realistic Indian home-cooked nutrition.',
      includes: [
        'Movement & posture assessment',
        'Weekly progressive load adjustments',
        'Practical macro & meal guidance',
        'Bi-weekly body composition checks',
        'Form video review & cueing',
        'Direct coach WhatsApp check-ins',
      ],
      image: '/images/program-personal.jpg',
      alt: 'Personal trainer guiding a member through dumbbell resistance work',
    },
    {
      id: 'group',
      number: '03',
      meta: 'HIGH ENERGY · SMALL BATCHES · COACH LED',
      title: 'Group Classes',
      description:
        'Structured 45-minute coach-led sessions combining Boxing Fit, HIIT conditioning, Zumba, and mobility yoga in capped small groups.',
      includes: [
        'Morning & evening batch options',
        'Boxing Fit & heavy bag intervals',
        'Metabolic HIIT circuits',
        'Vinyasa & joint mobility sessions',
        'Heart-rate & pacing guidance',
        'Beginner-friendly scaling options',
      ],
      image: '/images/program-group.jpg',
      alt: 'High-energy group conditioning class working out together',
    },
  ] as ProgramItem[],

  results: [
    {
      id: 'rohan',
      name: 'Rohan Kulkarni',
      weeks: '12 WEEKS',
      program: 'Strength & Muscle Floor',
      quote:
        'Having a structured 4-day split and a coach checking my squat depth every Tuesday changed everything. Zero guesswork.',
      stats: ['+42% STRENGTH', '-8 kg BODY WEIGHT'],
      image: '/images/result-1.jpg',
      alt: 'Member training portrait after 12 weeks of strength coaching',
      cropPosition: 'center top',
    },
    {
      id: 'ananya',
      name: 'Ananya Deshmukh',
      weeks: '12 WEEKS',
      program: 'Personal Training',
      quote:
        'I walked in nervous about touching barbells. Twelve weeks later I deadlift my own bodyweight and my back pain from desk work is gone.',
      stats: ['+35% DEADLIFT', '-6.5% BODY FAT'],
      image: '/images/result-2.jpg',
      alt: 'Member portrait showcasing conditioning progress after 12 weeks',
      cropPosition: 'center 20%',
    },
    {
      id: 'vikram',
      name: 'Vikram Nair',
      weeks: '12 WEEKS',
      program: 'Group Classes + Strength',
      quote:
        'Morning Boxing Fit at 6:30 AM keeps me sharp for work. Down two waist sizes without giving up weekend family dinners.',
      stats: ['-11 kg BODY WEIGHT', '48 SESSIONS LOGGED'],
      image: '/images/result-3.jpg',
      alt: 'Member portrait after completing a 12-week transformation block',
      cropPosition: 'center top',
    },
    {
      id: 'sneha',
      name: 'Sneha Reddy',
      weeks: '16 WEEKS',
      program: 'Personal Training',
      quote:
        'Sustainable calorie targets around South Indian home food made it effortless to stay consistent for four straight months.',
      stats: ['-9.5 kg BODY WEIGHT', '+28% UPPER BODY STRENGTH'],
      image: '/images/result-2.jpg',
      alt: 'Member fitness progress portrait',
      cropPosition: 'center 40%',
    },
    {
      id: 'karthik-m',
      name: 'Siddharth Rao',
      weeks: '12 WEEKS',
      program: 'Strength & Conditioning',
      quote:
        'My resting heart rate dropped by 9 bpm and my bench press finally crossed 90 kg for clean reps.',
      stats: ['+31% BENCH PRESS', '-9 BPM RESTING HR'],
      isTextOnly: true,
    },
    {
      id: 'meera',
      name: 'Meera Iyer',
      weeks: '10 WEEKS',
      program: 'Yoga & Mobility + HIIT',
      quote:
        'Combining two mobility classes with three strength days fixed my shoulder stiffness and gave me consistent energy all week.',
      stats: ['+40% MOBILITY SCORE', '40 SESSIONS LOGGED'],
      isTextOnly: true,
    },
  ] as ResultStory[],

  resultsPage: {
    ghostWord: 'RESULTS',
    tags: ['01 STRENGTH', '02 BODY COMPOSITION', '03 CONDITIONING', '04 PERFORMANCE'],
    heroImage: '/images/pricing-bg.jpg',
    heroAlt: 'Dark strength training space background',
    stats: [
      { value: 307, suffix: '+', label: 'MEMBERS TRANSFORMED', decimals: 0 },
      { value: 23, prefix: '+', suffix: '%', label: 'AVERAGE STRENGTH GAIN', decimals: 0 },
      { value: 4.8, suffix: '/5', label: 'GOOD RATING', decimals: 1 },
    ] as StatItem[],
  },

  ctaBanner: {
    marquee: 'NEW MEMBERS WELCOME',
    tag: 'NEXT STEP',
    headingLead: 'YOUR TRANSFORMATION ',
    headingDark: 'STARTS HERE.',
    body: 'Book a free gym floor tour and baseline movement assessment in Madhapur. Walk in, meet your coach, and start with a clear plan.',
    buttonLabel: 'START YOUR OWN',
    image: '/images/cta-boxing.jpg',
    alt: 'Boxer wrapping hands ready to train',
  },

  about: {
    hero: {
      tag: 'ABOUT US',
      heading: 'MORE THAN TRAINING.',
      subline:
        'Built in 2018 to give Madhapur a focused, coach-led training space where technique, discipline, and community reinforce each other daily.',
      image: '/images/about-hero.jpg',
      alt: 'Dark atmospheric gym interior with strength racks',
    },
    split: {
      tag: 'OUR STANDARD',
      headingLead: 'FITNESS IS NOT ABOUT ',
      headingMuted: 'JUST WORKING HARDER.',
      paragraphs: [
        'Random high-fatigue workouts burn you out in six weeks. Lasting change comes from training with measurable intent: tracking loads, refining technique, and recovering well enough to repeat quality work.',
        'At Apex Pulse Fitness, every square foot is laid out for purposeful training — from calibrated Olympic bars to structured small-group zones — backed by coaches who know your name and your training log.',
      ],
      headTrainerChip: 'Led by Coach Arjun Reddy · CSCS & Strength Lead',
      image: '/images/about-barbell.jpg',
      alt: 'Loaded barbell resting in squat rack',
      badge: '500+ MEMBERS SINCE 2018',
    },
    headTrainer: {
      tag: 'HEAD COACH',
      name: 'Coach Arjun Reddy',
      role: 'Head Trainer',
      image: '/images/trainer-head.jpg',
      alt: 'Coach Arjun Reddy, Head Trainer at Apex Pulse Fitness',
      tiles: [
        { title: 'CERTIFIED TRAINER', subtitle: 'STRENGTH & CONDITIONING', dark: true },
        { title: '8+ YEARS COACHING', subtitle: 'BARBELL & ATHLETIC PREP', dark: false },
        { title: '500+ MEMBERS TRAINED', subtitle: 'BEGINNERS TO COMPETITORS', dark: false },
      ],
    },
    trainers: {
      tag: 'COACHING TEAM',
      headingLead: 'EXPERIENCE ON ',
      headingMuted: 'EVERY SHIFT.',
      list: [
        {
          id: 't2',
          name: 'Coach Kavya Menon',
          role: 'Body Recomposition Coach',
          specialty: 'Fat loss',
          experience: '6 years coaching',
          image: '/images/trainer-2.jpg',
          alt: 'Coach Kavya Menon, Fat Loss Specialist',
          bio: 'Focuses on sustainable fat loss through strength retention, step targets, and practical Indian meal planning.',
        },
        {
          id: 't3',
          name: 'Coach Vikramaditya Sen',
          role: 'Movement Specialist',
          specialty: 'Yoga & mobility',
          experience: '7 years coaching',
          image: '/images/trainer-3.jpg',
          alt: 'Coach Vikramaditya Sen, Yoga and Mobility Coach',
          bio: 'Helps desk-bound professionals restore hip, thoracic, and shoulder range of motion alongside active recovery.',
        },
        {
          id: 't4',
          name: 'Coach Farhan Qureshi',
          role: 'Combat & Conditioning',
          specialty: 'Boxing & HIIT',
          experience: '5 years coaching',
          image: '/images/trainer-4.jpg',
          alt: 'Coach Farhan Qureshi, Boxing and HIIT Coach',
          bio: 'Leads high-output heavy bag intervals, footwork drills, and metabolic conditioning blocks.',
        },
      ] as TrainerProfile[],
    },
    philosophy: {
      tag: 'OUR METHODOLOGY',
      headingLead: 'FIVE PILLARS OF ',
      headingMuted: 'LASTING CHANGE.',
      steps: [
        { num: '01', title: 'ASSESS', desc: 'Establish mobility baselines, movement quality, and clear starting numbers.' },
        { num: '02', title: 'PLAN', desc: 'Match training split and weekly volume to your recovery and schedule.' },
        { num: '03', title: 'TRAIN', desc: 'Execute focused sessions with strict form and coached intensity.' },
        { num: '04', title: 'TRACK', desc: 'Log weights, reps, and body composition shifts every two weeks.' },
        { num: '05', title: 'ADAPT', desc: 'Progress loads or pivot blocks so plateaus never stall momentum.' },
      ],
    },
    principles: {
      tag: 'CORE PRINCIPLES',
      headingLead: 'BUILT ON ',
      headingMuted: 'FOUR HABITS.',
      items: [
        {
          id: 'intention',
          title: 'INTENTION',
          line: 'Every warm-up, set, and rest period serves a specific training outcome.',
        },
        {
          id: 'progression',
          title: 'PROGRESSION',
          line: 'Small, tracked increases in load and control compound over months.',
        },
        {
          id: 'consistency',
          title: 'CONSISTENCY',
          line: 'Four solid sessions every week beat two heroic workouts once a month.',
        },
        {
          id: 'adaptation',
          title: 'ADAPTATION',
          line: 'Programs evolve with your travel, sleep, and strength gains.',
        },
      ],
    },
    facilities: {
      tag: 'THE SPACE',
      headingLead: 'DESIGNED FOR ',
      headingMuted: 'UNINTERRUPTED WORK.',
      cards: [
        {
          title: 'Strength & Lifting Zone',
          subtitle: '6 squat racks, Olympic platforms & calibrated iron',
          image: '/images/facility-floor.jpg',
          alt: 'Apex Pulse main strength training floor',
        },
        {
          title: 'Cardio & Turf Track',
          subtitle: 'Rowers, curved treadmills, air bikes & 20m sled turf',
          image: '/images/facility-cardio.jpg',
          alt: 'Cardio machines and conditioning turf track',
        },
        {
          title: 'Group & Mobility Studio',
          subtitle: 'Heavy bags, sprung flooring & dedicated recovery corner',
          image: '/images/facility-studio.jpg',
          alt: 'Group class and mobility studio',
        },
      ],
      amenities: [
        { id: 'ac', label: 'Air-conditioned floor' },
        { id: 'lockers', label: 'Lockers' },
        { id: 'showers', label: 'Showers' },
        { id: 'parking', label: 'Parking' },
        { id: 'water', label: 'Drinking water' },
        { id: 'changing', label: 'Changing rooms' },
        { id: 'coaches', label: 'Trainers on the floor' },
      ],
    },
  },

  programsPage: {
    hero: {
      tag: 'TRAINING SYSTEMS',
      headingLead: 'THREE WAYS ',
      headingMuted: 'TO TRAIN.',
      subline: 'Pick the training lane that fits your goals, schedule, and coaching preference.',
    },
    included: {
      tag: "WHAT'S INCLUDED",
      headingLead: 'EVERYTHING ',
      headingMuted: 'YOU NEED.',
      highlights: [
        'Initial 30-minute movement & goal orientation',
        'Structured starter workout split on day one',
        'Continuous floor supervision by certified coaches',
        'Clean locker rooms, showers & filtered water stations',
      ],
    },
    howItWorks: {
      tag: 'HOW IT WORKS',
      headingLead: 'FIVE STEPS FROM FIRST VISIT TO ',
      headingAccent: 'REAL RESULTS',
      steps: [
        {
          num: '01',
          title: 'VISIT',
          desc: 'Drop by our Madhapur floor for a guided walk-through and trial workout.',
        },
        {
          num: '02',
          title: 'ASSESS',
          desc: 'Complete a practical mobility screen and baseline strength check.',
        },
        {
          num: '03',
          title: 'PLAN',
          desc: 'Receive a realistic weekly training schedule and protein-first nutrition outline.',
        },
        {
          num: '04',
          title: 'TRAIN',
          desc: 'Show up for your sessions with floor coaches dialing in your technique.',
        },
        {
          num: '05',
          title: 'TRACK',
          desc: 'Review lifts, measurements, and energy monthly to keep progressing.',
        },
      ],
    },
    timetable: {
      tag: 'WEEKLY SCHEDULE',
      headingLead: 'CLASS ',
      headingMuted: 'TIMETABLE.',
      days: [
        {
          day: 'Monday',
          shortDay: 'MON',
          slots: [
            { time: '06:00 AM', name: 'Morning Strength', coach: 'Arjun', intensity: 'High' },
            { time: '07:15 AM', name: 'HIIT', coach: 'Farhan', intensity: 'High' },
            { time: '06:30 PM', name: 'Boxing Fit', coach: 'Farhan', intensity: 'High' },
            { time: '07:45 PM', name: 'Evening Strength', coach: 'Kavya', intensity: 'Moderate' },
          ],
        },
        {
          day: 'Tuesday',
          shortDay: 'TUE',
          slots: [
            { time: '06:00 AM', name: 'Yoga', coach: 'Vikramaditya', intensity: 'Low' },
            { time: '07:15 AM', name: 'Boxing Fit', coach: 'Farhan', intensity: 'High' },
            { time: '06:30 PM', name: 'Zumba', coach: 'Kavya', intensity: 'Moderate' },
            { time: '07:45 PM', name: 'Evening Strength', coach: 'Arjun', intensity: 'High' },
          ],
        },
        {
          day: 'Wednesday',
          shortDay: 'WED',
          slots: [
            { time: '06:00 AM', name: 'Morning Strength', coach: 'Arjun', intensity: 'High' },
            { time: '07:15 AM', name: 'HIIT', coach: 'Farhan', intensity: 'High' },
            { time: '06:30 PM', name: 'Yoga', coach: 'Vikramaditya', intensity: 'Low' },
            { time: '07:45 PM', name: 'Boxing Fit', coach: 'Farhan', intensity: 'High' },
          ],
        },
        {
          day: 'Thursday',
          shortDay: 'THU',
          slots: [
            { time: '06:00 AM', name: 'Boxing Fit', coach: 'Farhan', intensity: 'High' },
            { time: '07:15 AM', name: 'Zumba', coach: 'Kavya', intensity: 'Moderate' },
            { time: '06:30 PM', name: 'HIIT', coach: 'Farhan', intensity: 'High' },
            { time: '07:45 PM', name: 'Evening Strength', coach: 'Arjun', intensity: 'High' },
          ],
        },
        {
          day: 'Friday',
          shortDay: 'FRI',
          slots: [
            { time: '06:00 AM', name: 'Morning Strength', coach: 'Arjun', intensity: 'High' },
            { time: '07:15 AM', name: 'Yoga', coach: 'Vikramaditya', intensity: 'Low' },
            { time: '06:30 PM', name: 'Zumba', coach: 'Kavya', intensity: 'Moderate' },
            { time: '07:45 PM', name: 'Evening Strength', coach: 'Kavya', intensity: 'Moderate' },
          ],
        },
        {
          day: 'Saturday',
          shortDay: 'SAT',
          slots: [
            { time: '07:00 AM', name: 'HIIT', coach: 'Farhan', intensity: 'High' },
            { time: '08:15 AM', name: 'Boxing Fit', coach: 'Farhan', intensity: 'High' },
            { time: '09:30 AM', name: 'Yoga', coach: 'Vikramaditya', intensity: 'Low' },
            { time: '05:30 PM', name: 'Evening Strength', coach: 'Arjun', intensity: 'Moderate' },
          ],
        },
      ] as DaySchedule[],
    },
    faqs: [
      {
        question: 'Is Apex Pulse suitable for complete beginners?',
        answer:
          'Yes. Every new member starts with a guided orientation session where a coach walks you through machine setup, barbell fundamentals, and a starter 3-day or 4-day plan.',
      },
      {
        question: 'How often should I train each week?',
        answer:
          'Most members see steady progress on 3 to 5 structured sessions per week lasting 45–60 minutes, paired with daily walking and adequate sleep.',
      },
      {
        question: 'Do you provide Indian diet guidance?',
        answer:
          'Yes. Performance includes practical protein and portion guidelines tailored around home-cooked meals, while Elite adds custom weekly meal adjustments.',
      },
      {
        question: 'Can I book a trial session before joining?',
        answer:
          'Absolutely. Message us on WhatsApp or submit the contact form to schedule a complimentary floor tour and trial session during staffed hours.',
      },
      {
        question: 'Can I freeze my membership when travelling?',
        answer:
          'Quarterly and longer memberships include a pause option for work travel or medical leave of 7 days or more when requested in advance.',
      },
    ] as FaqItem[],
  },

  journal: {
    ghostWord: 'JOURNAL',
    tag: 'DISPATCHES & GUIDES',
    headingLead: 'THE ',
    headingMuted: 'JOURNAL.',
    posts: [
      {
        slug: 'progressive-overload-without-ego',
        title: 'Progressive Overload Without Ego Lifting: How to Add Weight Safely',
        category: 'TRAINING',
        readTime: '4 MIN READ',
        date: 'DEC 2026',
        author: 'Coach Arjun Reddy',
        image: '/images/journal-1.jpg',
        alt: 'Athlete preparing for a barbell lift on the gym floor',
        featured: true,
        excerpt:
          'Adding plates every week works until technique breaks down. Here is our double-progression system for steady strength gains year-round.',
        body: [
          'Walk into any busy gym on a Monday evening and you will see lifters chasing heavier weights before owning the reps they already have. True progressive overload is not about maxing out every week — it is about earning each small increase with clean mechanics.',
          'At Apex Pulse Fitness, we coach a simple double-progression framework. Pick a rep range such as 3 sets of 8–10 reps. Stay at the same weight until you complete all 3 sets of 10 with consistent tempo and full range of motion. Only then do you add 2.5 kg to the bar.',
          'Tracking every working set in a notebook or phone app removes guesswork. When you look back across twelve weeks, those quiet 2.5 kg jumps add up to dramatic changes in strength and muscle density without nagging joint pain.',
        ],
      },
      {
        slug: 'hitting-protein-on-indian-home-food',
        title: 'Hitting 120g Protein Daily on Regular Indian Home Meals',
        category: 'NUTRITION',
        readTime: '5 MIN READ',
        date: 'DEC 2026',
        author: 'Coach Kavya Menon',
        image: '/images/journal-2.jpg',
        alt: 'Prepared high-protein meals and shaker bottle on counter',
        excerpt:
          'You do not need imported meal prep boxes to recover from hard training. Practical swaps using paneer, eggs, dal, curd, and whey.',
        body: [
          'Most working professionals in Hyderabad underestimate how carbohydrate-heavy typical breakfast and lunch plates are. A plate of idli or rice and sambar tastes great, yet often delivers under 12 grams of total protein.',
          'Instead of overhauling your family kitchen, anchor every meal around one primary protein source first: three whole eggs plus egg whites at breakfast, 150g low-fat paneer or grilled chicken at lunch, Greek yogurt or roasted chana at 5 PM, and one scoop of whey post-training.',
          'When protein stays steady across four feedings, cravings drop naturally and muscle recovery keeps pace with your lifting schedule.',
        ],
      },
      {
        slug: 'sleep-and-mobility-between-heavy-days',
        title: 'The 15-Minute Recovery Routine Between Heavy Lifting Days',
        category: 'RECOVERY',
        readTime: '3 MIN READ',
        date: 'NOV 2026',
        author: 'Coach Vikramaditya Sen',
        image: '/images/journal-3.jpg',
        alt: 'Member performing guided hip and thoracic mobility stretch',
        excerpt:
          'Long hours at a Madhapur tech desk stiffen hips and upper backs. Use this short evening reset before you rack your next squat.',
        body: [
          'Training creates the stimulus, while sleep, hydration, and joint decompression drive the adaptation. Sitting for nine hours in traffic and meetings locks hip flexors short and rounds the thoracic spine.',
          'Spend fifteen minutes on non-lifting evenings cycling through 90/90 hip switches, thoracic open-books, dead hangs from a pull-up bar, and slow nasal breathing.',
          'Members who pair this low-effort reset with 7+ hours of sleep report cleaner overhead positions, deeper squats, and noticeably fresher energy at 6 AM.',
        ],
      },
    ] as JournalPost[],
  },

  pricing: {
    ghostWord: 'PRICING',
    tag: 'MEMBERSHIPS',
    headingLead: 'SIMPLE PLANS. ',
    headingMuted: 'CLEAR COMMITMENT.',
    assurances: ['MONTHLY OR QUARTERLY', 'NO HIDDEN FEES', 'TRIAL SESSION AVAILABLE'],
    heroImage: '/images/pricing-bg.jpg',
    heroAlt: 'Moody strength training facility background',
    quarterlyDiscountPercent: 10,
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        monthlyPriceInr: 1499,
        subtitle: 'Essential floor access for consistent solo lifters.',
        features: [
          'Full gym floor access',
          '1 coach orientation session',
          'Dedicated locker access',
          'Basic starter workout plan',
        ],
        ctaText: 'CHOOSE STARTER',
      },
      {
        id: 'performance',
        name: 'Performance',
        monthlyPriceInr: 2499,
        subtitle: 'Our complete floor + classes system for measurable progress.',
        popular: true,
        features: [
          'Gym floor and all group classes',
          'Bi-weekly progress tracking',
          'Monthly check-in with a trainer',
          'Diet guidance basics',
        ],
        ctaText: 'CHOOSE PERFORMANCE',
      },
      {
        id: 'elite',
        name: 'Elite',
        monthlyPriceInr: 5999,
        subtitle: 'Dedicated 1-on-1 coaching and custom nutrition accountability.',
        features: [
          'Everything in Performance',
          'Personal training (3 sessions / week)',
          'Custom Indian diet plan',
          'Weekly 1-on-1 strategy sessions',
        ],
        ctaText: 'CHOOSE ELITE',
      },
    ] as PricingTier[],
    faqs: [
      {
        question: 'Are there any joining or registration fees?',
        answer:
          'No hidden registration charges. The listed monthly or quarterly rate covers your full membership access and orientation.',
      },
      {
        question: 'How does the 10% quarterly discount work?',
        answer:
          'Choosing the quarterly billing cycle deducts 10% off the monthly rate, billed upfront for three consecutive months.',
      },
      {
        question: 'Can I upgrade from Starter to Performance mid-month?',
        answer:
          'Yes, you can upgrade at any time by paying the pro-rated difference at the front desk or via WhatsApp.',
      },
      {
        question: 'What is included in a trial session?',
        answer:
          'You get a 1-day full floor pass, a guided tour of the equipment zones, and a brief 15-minute goal consultation with a floor coach.',
      },
      {
        question: 'What payment methods are accepted?',
        answer:
          'UPI, debit/credit cards, and net banking are accepted at our Madhapur reception desk.',
      },
    ] as FaqItem[],
  },

  contactPage: {
    tag: 'GET IN TOUCH',
    headingLead: 'START THE ',
    headingMuted: 'CONVERSATION.',
    subline:
      'Fill in your goal and preferred training window to open a pre-filled WhatsApp message directly with our coaching desk.',
    goals: [
      'Fat Loss & Conditioning',
      'Strength & Muscle Gain',
      'Personal Training (1-on-1)',
      'Group Classes (Boxing / HIIT / Yoga)',
      'Book a Trial Session',
    ],
    preferredTimes: [
      'Early Morning (5:30 AM – 8:30 AM)',
      'Mid-Morning / Afternoon (9:00 AM – 4:00 PM)',
      'Evening Peak (5:00 PM – 9:30 PM)',
      'Weekend Morning',
    ],
  },

  footer: {
    exploreLinks: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Programs', path: '/programs' },
      { label: 'Results', path: '/results' },
      { label: 'Journal', path: '/journal' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Contact', path: '/contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', path: '/contact' },
      { label: 'Terms of Use', path: '/contact' },
    ],
  },
} as const;
