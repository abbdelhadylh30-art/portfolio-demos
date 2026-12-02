/** Muscle Temple Club — brand constants (ported from the mockup's lib/constants.ts) */

export const BRAND = {
  name: "Muscle Temple Club",
  short: "MT",
  tagline: "The Ultimate Fitness Center",
  taglineAr: "معبد العضلات",
  domain: "muscletemple.club",
} as const;

export const LINKS = {
  instagramMain: "https://instagram.com/muscletemple.club",
  instagramShorouk: "https://instagram.com/muscletemple.shorouk",
  facebookNasr: "https://facebook.com/MuscleTempleGym",
  facebookNewCairo: "https://facebook.com/MuscleTempleNC",
} as const;

export const MAIN_PHONE = "+20 111 245 9417";
export const MAIN_WHATSAPP = "201112459417";

export function waLink(phone: string, text: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const DAYS = [
  { index: 0, en: "Sunday", short: "Sun", ar: "الأحد" },
  { index: 1, en: "Monday", short: "Mon", ar: "الاتنين" },
  { index: 2, en: "Tuesday", short: "Tue", ar: "التلات" },
  { index: 3, en: "Wednesday", short: "Wed", ar: "الأربع" },
  { index: 4, en: "Thursday", short: "Thu", ar: "الخميس" },
  { index: 5, en: "Friday", short: "Fri", ar: "الجمعة" },
  { index: 6, en: "Saturday", short: "Sat", ar: "السبت" },
] as const;

export const CATEGORIES = [
  { key: "ALL", label: "All classes", ar: "الكل" },
  { key: "STRENGTH", label: "Strength", ar: "حديد" },
  { key: "COMBAT", label: "Combat", ar: "قتال" },
  { key: "CARDIO", label: "Cardio", ar: "كارديو" },
  { key: "MIND", label: "Mind", ar: "يوجا" },
  { key: "LADIES", label: "Ladies", ar: "سيدات" },
] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  STRENGTH: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  COMBAT: "border-red-500/40 bg-red-500/10 text-red-300",
  CARDIO: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  MIND: "border-stone-400/40 bg-stone-400/10 text-stone-300",
  LADIES: "border-rose-400/40 bg-rose-400/10 text-rose-300",
};

export const INTENSITY_DOTS: Record<string, number> = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
  EXTREME: 4,
};
