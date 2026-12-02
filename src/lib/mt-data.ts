/**
 * Muscle Temple Club — demo data.
 *
 * Ported 1:1 from the mockup's Prisma seed (scripts/seed.ts) so the demo
 * needs no database: the same deterministic generator produces the same
 * weekly schedule the SQLite build shipped with. Bookings still go through
 * the shared in-memory store via POST /api/mt-bookings.
 */

export type BranchDto = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  area: string;
  areaAr: string;
  address: string;
  phone: string;
  whatsapp: string;
  instagram: string | null;
  facebook: string | null;
  isFlagship: boolean;
  opensAt: string;
  closesAt: string;
};

export type ClassDto = {
  id: string;
  branchSlug: string;
  name: string;
  nameAr: string;
  category: string;
  coach: string;
  day: number;
  startTime: string;
  endTime: string;
  intensity: string;
  ladiesOnly: boolean;
  capacity: number;
  spotsLeft: number;
};

export type PlanDto = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  tagline: string;
  durationMonths: number;
  priceEgp: number;
  studentPriceEgp: number | null;
  perMonthEgp: number | null;
  popular: boolean;
  blackFriday: boolean;
  features: string[];
};

export type TestimonialDto = {
  id: string;
  name: string;
  branch: string;
  rating: number;
  textEn: string;
  textAr: string;
  memberSince: string;
};

/* Deterministic pseudo-random so reseeding produces the same schedule */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const BRANCHES = [
  {
    slug: "nasr-city",
    name: "Nasr City",
    nameAr: "مدينة نصر",
    area: "Nasr City, Cairo",
    areaAr: "مدينة نصر",
    address: "13 Taqa St, behind El Ahly Club, Nasr City, Cairo",
    phone: "+20 111 245 9417",
    whatsapp: "+201112459417",
    instagram: "@muscletemple.club",
    facebook: "fb.com/MuscleTempleGym",
    isFlagship: true,
    opensAt: "06:00",
    closesAt: "00:00",
    order: 1,
  },
  {
    slug: "new-cairo",
    name: "New Cairo",
    nameAr: "القاهرة الجديدة",
    area: "New Cairo, Cairo",
    areaAr: "القاهرة الجديدة",
    address: "19 la Rose Compound, next to Garden 8, New Cairo",
    phone: "+20 10 7094 5453",
    whatsapp: "+201070945453",
    instagram: "@muscletemple.club",
    facebook: "fb.com/MuscleTempleNC",
    isFlagship: false,
    opensAt: "06:30",
    closesAt: "23:30",
    order: 2,
  },
  {
    slug: "el-shorouk",
    name: "El Shorouk",
    nameAr: "الشروق",
    area: "El Shorouk City, Cairo",
    areaAr: "الشروق",
    address: "El Shorouk City, along the Suez Road side, Cairo",
    phone: "+20 12 0077 4443",
    whatsapp: "+201200774443",
    instagram: "@muscletemple.shorouk",
    facebook: null as string | null,
    isFlagship: false,
    opensAt: "07:00",
    closesAt: "23:00",
    order: 3,
  },
  {
    slug: "dokki",
    name: "Dokki",
    nameAr: "الدقي",
    area: "Dokki, Giza",
    areaAr: "الدقي",
    address: "Dokki, Giza — new temple opening, pin drops on Google Maps soon",
    phone: "+20 102 954 8888",
    whatsapp: "+201029548888",
    instagram: "@muscletemple.club",
    facebook: null as string | null,
    isFlagship: false,
    opensAt: "07:00",
    closesAt: "23:00",
    order: 4,
  },
];

type ClassDef = {
  name: string;
  nameAr: string;
  category: string;
  coaches: string[];
  minutes: number;
  intensity: string;
};

const CLASSES: ClassDef[] = [
  { name: "Iron Temple", nameAr: "حديد", category: "STRENGTH", coaches: ["Karim El Masry", "Mostafa Adel", "Ahmed Zaki"], minutes: 75, intensity: "HIGH" },
  { name: "Power Hour", nameAr: "باور أور", category: "STRENGTH", coaches: ["Karim El Masry", "Hossam Farid"], minutes: 60, intensity: "EXTREME" },
  { name: "Beast Box", nameAr: "بيست بوكس", category: "COMBAT", coaches: ["Mostafa Adel", "Omar Sayed"], minutes: 60, intensity: "HIGH" },
  { name: "Muay Thai", nameAr: "مواي تاي", category: "COMBAT", coaches: ["Omar Sayed", "Ahmed Zaki"], minutes: 60, intensity: "EXTREME" },
  { name: "HIIT Inferno", nameAr: "هيت إنفيرنو", category: "CARDIO", coaches: ["Yara Hossam", "Salma Ezz"], minutes: 45, intensity: "EXTREME" },
  { name: "Spin Storm", nameAr: "سبين ستورم", category: "CARDIO", coaches: ["Yara Hossam", "Dina Wahid"], minutes: 45, intensity: "HIGH" },
  { name: "Cross Engine", nameAr: "كروس إنجين", category: "CARDIO", coaches: ["Hossam Farid", "Mostafa Adel"], minutes: 60, intensity: "HIGH" },
  { name: "Yoga & Mobility", nameAr: "يوجا واستطالة", category: "MIND", coaches: ["Nada Sherif", "Dina Wahid"], minutes: 60, intensity: "LOW" },
  { name: "Zumba Beats", nameAr: "زومبا", category: "CARDIO", coaches: ["Salma Ezz", "Nada Sherif"], minutes: 45, intensity: "MEDIUM" },
  { name: "Ladies Bootcamp", nameAr: "بوت كامب سيدات", category: "LADIES", coaches: ["Yara Hossam", "Nada Sherif"], minutes: 60, intensity: "HIGH" },
  { name: "Ladies Iron", nameAr: "حديد سيدات", category: "LADIES", coaches: ["Dina Wahid", "Salma Ezz"], minutes: 60, intensity: "MEDIUM" },
  { name: "Sunrise Beast", nameAr: "وحش الصبح", category: "CARDIO", coaches: ["Hossam Farid", "Karim El Masry"], minutes: 60, intensity: "HIGH" },
];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function addMinutes(hhmm: string, minutes: number) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`;
}

const PLANS: PlanDto[] = [
  {
    id: "mt-plan-day-pass",
    slug: "day-pass",
    name: "Day Pass",
    nameAr: "يوم واحد",
    tagline: "One day. Full temple access.",
    durationMonths: 0,
    priceEgp: 150,
    studentPriceEgp: null,
    perMonthEgp: null,
    popular: false,
    blackFriday: false,
    features: [
      "Full gym floor access",
      "One group class of your choice",
      "Locker room & showers",
    ],
  },
  {
    id: "mt-plan-monthly",
    slug: "monthly",
    name: "Monthly Beast",
    nameAr: "شهري",
    tagline: "The classic. Full access, zero commitment.",
    durationMonths: 1,
    priceEgp: 850,
    studentPriceEgp: null,
    perMonthEgp: 850,
    popular: false,
    blackFriday: false,
    features: [
      "Unlimited gym floor + group classes",
      "Free fitness assessment & program",
      "Locker room & showers",
      "Freeze anytime (up to 7 days)",
    ],
  },
  {
    id: "mt-plan-quarterly",
    slug: "quarterly",
    name: "3-Month Warrior",
    nameAr: "ثلاثي الشهور",
    tagline: "Build the habit. Lock the price.",
    durationMonths: 3,
    priceEgp: 2400,
    studentPriceEgp: null,
    perMonthEgp: 800,
    popular: false,
    blackFriday: true,
    features: [
      "Everything in Monthly Beast",
      "0% interest installments (Black Friday)",
      "1 free Personal Training taster session",
      "10% off the supplements bar",
    ],
  },
  {
    id: "mt-plan-nine-month",
    slug: "nine-month",
    name: "9-Month Titan",
    nameAr: "تيتان 9 شهور",
    tagline: "Members' favourite. Students pay less.",
    durationMonths: 9,
    priceEgp: 7000,
    studentPriceEgp: 6200,
    perMonthEgp: 778,
    popular: true,
    blackFriday: true,
    features: [
      "Everything in 3-Month Warrior",
      "Students: EGP 6,200 (save EGP 800)",
      "0% interest installments (Black Friday)",
      "Freeze up to 30 days",
      "Monthly body composition tracking",
      "Priority class booking",
    ],
  },
  {
    id: "mt-plan-annual",
    slug: "annual",
    name: "Annual Legend",
    nameAr: "أسطورة السنة",
    tagline: "One payment. A full year inside the temple.",
    durationMonths: 12,
    priceEgp: 8900,
    studentPriceEgp: null,
    perMonthEgp: 742,
    popular: false,
    blackFriday: true,
    features: [
      "Everything in 9-Month Titan",
      "0% interest installments (Black Friday)",
      "2 free guest passes for a friend",
      "Free PT program design",
      "20% off Personal Training packs",
    ],
  },
];

const TESTIMONIALS: TestimonialDto[] = [
  {
    id: "mt-testimonial-1",
    name: "Ahmed K.",
    branch: "Nasr City",
    rating: 5,
    textEn: "Joined for the iron, stayed for the coaches. The 6AM crew here is a family.",
    textAr: "دخلت للحداد وقعدت للكوتشز. فريق الصبح في مدينة نصر مش أعضاء، دول عيلة.",
    memberSince: "2023",
  },
  {
    id: "mt-testimonial-2",
    name: "Mariam S.",
    branch: "New Cairo",
    rating: 5,
    textEn: "The ladies-only hours are the reason I finally signed up. Clean, respectful, zero judgment.",
    textAr: "مواعيد السيدات هي اللي خلتني أحجز أخيراً. نظافة واحترام وبدون أي أحكام.",
    memberSince: "2024",
  },
  {
    id: "mt-testimonial-3",
    name: "Omar T.",
    branch: "El Shorouk",
    rating: 4,
    textEn: "Boxing classes changed my whole week. Coach Mostafa does not play around.",
    textAr: "كلاسات الملاكمة غيرت أسبوعي بالكامل. كوتش مصطفى مش بيهزر أبداً.",
    memberSince: "2024",
  },
  {
    id: "mt-testimonial-4",
    name: "Nour E.",
    branch: "Nasr City",
    rating: 5,
    textEn: "Schedule, prices and booking all live on the site now. No more waiting for DM replies.",
    textAr: "الجدول والأسعار والحجز كلهم على الموقع. خلاص من انتظار الرد في الرسايل.",
    memberSince: "2025",
  },
  {
    id: "mt-testimonial-5",
    name: "Karim H.",
    branch: "Dokki",
    rating: 5,
    textEn: "PT sessions worth every pound. Down 14kg in 5 months and still counting.",
    textAr: "جلسات التدريب الشخصي تستاهل كل جنيه. نزلت 14 كيلو في 5 شهور ولسه مكمل.",
    memberSince: "2023",
  },
  {
    id: "mt-testimonial-6",
    name: "Salma M.",
    branch: "New Cairo",
    rating: 5,
    textEn: "Spin Storm at 8pm is my therapy. I book it from my phone in 20 seconds.",
    textAr: "سبين ستورم الساعة 8 دي أحلى روجة. بحجزها من الموبايل في 20 ثانية.",
    memberSince: "2025",
  },
];

/* Weekly schedule per branch — same block layout as the seed */
function buildClasses(): ClassDto[] {
  const rows: ClassDto[] = [];

  for (const b of BRANCHES) {
    for (let day = 0; day < 7; day++) {
      const rand = rng(b.slug.length * 1000 + day * 97 + 7);

      const push = (cls: ClassDef, start: string, ladiesOnly = false) => {
        const capacity = 14 + Math.floor(rand() * 10); // 14..23
        const idx = rows.length;
        rows.push({
          id: `mt-class-${b.slug}-${day}-${idx}`,
          branchSlug: b.slug,
          name: cls.name,
          nameAr: cls.nameAr,
          category: cls.category,
          coach: cls.coaches[Math.floor(rand() * cls.coaches.length)],
          day,
          startTime: start,
          endTime: addMinutes(start, cls.minutes),
          intensity: cls.intensity,
          ladiesOnly,
          capacity,
          spotsLeft: 2 + Math.floor(rand() * (capacity - 4)),
        });
      };

      if (day >= 0 && day <= 4) {
        // Weekdays: morning, ladies slot, evening block
        push(day % 2 === 0 ? CLASSES[11] : CLASSES[6], day % 2 === 0 ? "07:00" : "07:15"); // Sunrise Beast / Cross Engine
        push(day % 2 === 0 ? CLASSES[9] : CLASSES[10], "10:30", true); // Ladies only
        if (day % 2 === 1) push(CLASSES[7], "13:00"); // Yoga & Mobility
        push(CLASSES[0], "18:00"); // Iron Temple
        push(day % 2 === 0 ? CLASSES[4] : CLASSES[2], "19:15"); // HIIT / Beast Box
        push(day % 2 === 0 ? CLASSES[5] : CLASSES[3], "20:30"); // Spin / Muay Thai
      } else if (day === 5) {
        // Friday: later start
        push(CLASSES[8], "10:00"); // Zumba
        push(CLASSES[0], "16:00"); // Iron Temple
        push(CLASSES[4], "17:30"); // HIIT Inferno
        push(CLASSES[2], "19:00"); // Beast Box
      } else {
        // Saturday
        push(CLASSES[1], "11:00"); // Power Hour
        push(CLASSES[8], "12:30"); // Zumba
        push(CLASSES[0], "17:00"); // Iron Temple
        push(CLASSES[5], "18:15"); // Spin Storm
        push(CLASSES[3], "19:30"); // Muay Thai
      }
    }
  }

  // Ladies-only slots never get male coaches
  for (const r of rows) {
    if (r.ladiesOnly) {
      r.coach =
        r.coach === "Omar Sayed" ||
        r.coach === "Mostafa Adel" ||
        r.coach === "Karim El Masry" ||
        r.coach === "Hossam Farid" ||
        r.coach === "Ahmed Zaki"
          ? "Yara Hossam"
          : r.coach;
    }
  }

  // Sort like the original findMany: day asc, startTime asc, branch order stable
  const branchOrder = new Map(BRANCHES.map((b, i) => [b.slug, i]));
  return rows.sort(
    (a, b) =>
      a.day - b.day ||
      a.startTime.localeCompare(b.startTime) ||
      (branchOrder.get(a.branchSlug) ?? 0) - (branchOrder.get(b.branchSlug) ?? 0)
  );
}

export const branches: BranchDto[] = BRANCHES.map((b) => ({
  id: `mt-branch-${b.slug}`,
  slug: b.slug,
  name: b.name,
  nameAr: b.nameAr,
  area: b.area,
  areaAr: b.areaAr,
  address: b.address,
  phone: b.phone,
  whatsapp: b.whatsapp,
  instagram: b.instagram,
  facebook: b.facebook,
  isFlagship: b.isFlagship,
  opensAt: b.opensAt,
  closesAt: b.closesAt,
}));

export const classes: ClassDto[] = buildClasses();
export const plans: PlanDto[] = PLANS;
export const testimonials: TestimonialDto[] = TESTIMONIALS;

export function getBranches(): BranchDto[] {
  return branches;
}
export function getClasses(): ClassDto[] {
  return classes;
}
export function getPlans(): PlanDto[] {
  return plans;
}
export function getTestimonials(): TestimonialDto[] {
  return testimonials;
}

export function findBranch(slug: string): BranchDto | undefined {
  return branches.find((b) => b.slug === slug);
}
