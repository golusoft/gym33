import {
  Activity,
  Award,
  Dumbbell,
  Flame,
  HeartPulse,
  Medal,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const heroStats = [
  { label: "Active Members", value: 500, suffix: "+" },
  { label: "Expert Trainers", value: 8, suffix: "" },
  { label: "Transformations", value: 250, suffix: "+" },
  { label: "Google Rating", value: 4.4, suffix: "/5", decimals: 1 },
];

export const heroHeadlines = [
  "Push Harder Than Yesterday.",
  "Build Strength. Build Confidence.",
  "Sheikhpura's Premium Fitness Destination.",
];

export const whyUs: {
  icon: LucideIcon;
  title: string;
  desc: string;
}[] = [
  {
    icon: Dumbbell,
    title: "Imported Equipment",
    desc: "Commercial-grade strength & cardio machines built for serious lifters and lifelong athletes.",
  },
  {
    icon: ShieldCheck,
    title: "Certified Coaches",
    desc: "ACE / ACSM certified trainers with thousands of hours coaching real-world transformations.",
  },
  {
    icon: HeartPulse,
    title: "Personalised Plans",
    desc: "Custom workout & nutrition blueprints engineered around your body, goals, and lifestyle.",
  },
  {
    icon: Sparkles,
    title: "Premium Ambience",
    desc: "Climate-controlled, hygienically maintained zones designed to ignite peak performance.",
  },
  {
    icon: Users,
    title: "Unisex Community",
    desc: "Inclusive, judgement-free environment where every member is treated like family.",
  },
  {
    icon: Trophy,
    title: "Proven Results",
    desc: "250+ documented transformations. Sheikhpura's most consistent body composition results.",
  },
];

export const programs: {
  icon: LucideIcon;
  title: string;
  desc: string;
  duration: string;
  level: string;
  image: string;
}[] = [
  {
    icon: Flame,
    title: "Fat Loss & Cardio",
    desc: "High-intensity intervals, treadmill protocols, and metabolic resistance to torch fat.",
    duration: "8–16 weeks",
    level: "All levels",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Dumbbell,
    title: "Muscle Building",
    desc: "Hypertrophy-focused split programs with periodized progression for size & definition.",
    duration: "12–24 weeks",
    level: "Beginner – Pro",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Zap,
    title: "Strength & Powerlifting",
    desc: "Squat, bench, deadlift mastery — coached form & progressive overload protocols.",
    duration: "16+ weeks",
    level: "Intermediate +",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: HeartPulse,
    title: "Women's Fitness",
    desc: "Body shaping, toning, mobility & confidence-building in a private dedicated zone.",
    duration: "Ongoing",
    level: "All levels",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Activity,
    title: "Personal Training",
    desc: "1-on-1 elite coaching: dedicated trainer, weekly progress audits, customised macros.",
    duration: "Per goal",
    level: "All levels",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    icon: Target,
    title: "Body Recomposition",
    desc: "Drop fat & build lean muscle simultaneously with our signature recomp protocol.",
    duration: "16–24 weeks",
    level: "Intermediate +",
    image:
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80",
  },
];

export const plans = [
  {
    name: "Monthly",
    period: "month",
    price: 1499,
    originalPrice: 1999,
    badge: null,
    description: "Try the elite experience. Cancel anytime.",
    features: [
      "Full gym access (5 AM – 10 PM)",
      "Cardio & strength zones",
      "Locker & changing rooms",
      "Group cardio sessions",
      "Welcome fitness assessment",
    ],
    cta: "Start Now",
  },
  {
    name: "Quarterly",
    period: "3 months",
    price: 3999,
    originalPrice: 5499,
    badge: "Most Popular",
    description: "The sweet spot for visible transformation.",
    features: [
      "Everything in Monthly",
      "1 Personal training session / week",
      "Custom workout blueprint",
      "Body composition tracking",
      "Nutrition consultation",
      "Diet plan included",
    ],
    cta: "Claim Offer",
  },
  {
    name: "Yearly Elite",
    period: "year",
    price: 11999,
    originalPrice: 17999,
    badge: "Best Value",
    description: "Total commitment. Total transformation.",
    features: [
      "Everything in Quarterly",
      "Unlimited personal training",
      "Quarterly InBody analysis",
      "Premium supplement discount",
      "Priority booking & support",
      "Free guest passes (4 / year)",
    ],
    cta: "Go Elite",
  },
];

export const trainers = [
  {
    name: "Rohit Kumar",
    role: "Head Coach · Strength & Conditioning",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
    bio: "Former state-level powerlifter with 9+ years coaching champions. Specialist in compound lifts and strength periodization.",
    specialties: ["Powerlifting", "Strength", "Hypertrophy"],
    certs: ["ACE-CPT", "NSCA-CSCS"],
    clients: 180,
    experience: 9,
  },
  {
    name: "Priya Sharma",
    role: "Women's Fitness Specialist",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
    bio: "Pre-/post-natal & women's body shaping expert. Helped 120+ women rebuild confidence and physique.",
    specialties: ["Body Toning", "Pre/Post Natal", "Pilates"],
    certs: ["ACSM", "Pre/Post Natal"],
    clients: 120,
    experience: 7,
  },
  {
    name: "Aman Verma",
    role: "Fat Loss & Nutrition Coach",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    bio: "Sports nutritionist who's stripped fat off 200+ clients with sustainable, food-first protocols.",
    specialties: ["Fat Loss", "Nutrition", "HIIT"],
    certs: ["ISSA Nutrition", "ACE-CPT"],
    clients: 200,
    experience: 6,
  },
  {
    name: "Suraj Singh",
    role: "Functional Training Expert",
    image:
      "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=900&q=80",
    bio: "Functional, mobility & athletic performance coach for cricketers and martial artists.",
    specialties: ["Functional", "Mobility", "Athletic"],
    certs: ["NASM-CPT", "FMS L2"],
    clients: 95,
    experience: 5,
  },
];

export const transformations = [
  {
    name: "Rahul S.",
    program: "12-week Fat Loss",
    before: 92,
    after: 76,
    metric: "kg",
    quote: "I never imagined I could feel this confident. The team changed my life.",
    image:
      "https://images.unsplash.com/photo-1583454122116-0e3c4c8c0d24?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Anjali P.",
    program: "16-week Toning",
    before: 68,
    after: 58,
    metric: "kg",
    quote: "From hiding in oversized clothes to glowing on my wedding day. Forever grateful.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vikram T.",
    program: "20-week Muscle Gain",
    before: 62,
    after: 74,
    metric: "kg",
    quote: "I went from skinny college student to athlete. Best decision of my life.",
    image:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=80",
  },
];

export const testimonials = [
  {
    name: "Aditya Raj",
    role: "Member · 1 year",
    quote:
      "Hands down the best gym in Sheikhpura. The equipment, the trainers, the atmosphere — everything is on another level. Lost 14 kg in 5 months.",
    rating: 5,
  },
  {
    name: "Neha Kumari",
    role: "Member · 8 months",
    quote:
      "I was nervous about joining a gym as a woman, but this place is so welcoming. Priya ma'am is incredible. I feel stronger every week.",
    rating: 5,
  },
  {
    name: "Kunal Mishra",
    role: "Personal Training",
    quote:
      "Rohit sir literally rebuilt my form. My deadlift went from 80 kg to 160 kg in 9 months. The coaching here is elite.",
    rating: 5,
  },
  {
    name: "Pooja Singh",
    role: "Member · 6 months",
    quote:
      "Clean, premium, and motivating. The energy you walk into every morning is unmatched. Worth every rupee.",
    rating: 4,
  },
  {
    name: "Manish Yadav",
    role: "Member · 2 years",
    quote:
      "I've trained at gyms in Patna and Delhi — The Fitness Zone is genuinely on par with the best. Sheikhpura is lucky to have it.",
    rating: 5,
  },
  {
    name: "Sneha Verma",
    role: "Weight Loss Program",
    quote:
      "Lost 11 kg, gained confidence I didn't know I had. The trainers actually care. This is family.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "What are your gym timings?",
    a: "We're open Mon–Fri from 5:00 AM to 10:00 PM and Sat–Sun from 6:00 AM to 9:00 PM. Members enjoy full-day access during operating hours.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes — every new visitor gets a complimentary 1-day trial including a body composition assessment with our coach. Just walk in or book on WhatsApp.",
  },
  {
    q: "Is the gym suitable for absolute beginners?",
    a: "Absolutely. Most of our members started at zero. You'll receive a fitness assessment, a beginner-friendly plan, and dedicated guidance from day one.",
  },
  {
    q: "What's the difference between general membership and personal training?",
    a: "General membership gives you full access to the floor, equipment and group cardio sessions. Personal training adds a dedicated coach, custom plan, weekly check-ins, and faster, predictable results.",
  },
  {
    q: "Do you have separate timings or zones for women?",
    a: "Yes, we maintain a women-friendly environment throughout the day, plus a dedicated women's zone and a female specialist trainer (Priya) on-site.",
  },
  {
    q: "Where exactly are you located?",
    a: "We're located right above SPICE HOTEL, Sheikhpura, Bihar 811105. Easy parking, central location, and visible signage.",
  },
  {
    q: "Can I freeze my membership?",
    a: "Yearly Elite members get up to 30 days of complimentary freeze per year for travel or medical reasons. Quarterly members get up to 7 days.",
  },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1200&q=80",
];

export const trustBrands = [
  "Imported Equipment",
  "Certified Coaches",
  "Premium Ambience",
  "Personalised Plans",
  "InBody Analysis",
  "24×7 Support",
  "Hygienic Facilities",
  "Result Guaranteed",
];

export const achievements: {
  icon: LucideIcon;
  value: string;
  label: string;
}[] = [
  { icon: Trophy, value: "250+", label: "Transformations" },
  { icon: Users, value: "500+", label: "Active members" },
  { icon: Medal, value: "8", label: "Elite trainers" },
  { icon: Award, value: "4.4★", label: "Google rating" },
  { icon: Timer, value: "5–10", label: "Open hours" },
  { icon: Flame, value: "97%", label: "Member retention" },
];
