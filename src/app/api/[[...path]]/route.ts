import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { findBranch } from "@/lib/mt-data";

/**
 * All booking endpoints live in this single catch-all route handler on
 * purpose: on serverless platforms each route FILE becomes its own function
 * with isolated memory. Keeping every endpoint in one file means one shared
 * function instance, so the in-memory store (src/lib/db.ts) is visible
 * across requests — a booking made on any demo shows up in /admin immediately.
 *
 * Routes handled here (URLs unchanged from the per-brand originals):
 *   GET    /api                        → endpoint index
 *   GET    /api/all-bookings           → every booking, newest first (admin)
 *   POST   /api/bookings               → Lumière treatment booking
 *   GET    /api/bookings               → Lumière bookings
 *   PATCH  /api/bookings/:id           → status update (admin)
 *   POST   /api/layan-bookings         → Layan consultation request
 *   GET    /api/layan-bookings         → Layan bookings
 *   POST   /api/coolfix-bookings       → CoolFix dispatch request
 *   GET    /api/coolfix-bookings       → CoolFix bookings
 */

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "confirmed", "closed"];

function makeReference(prefix: "LUM-" | "LY-" | "CF-" | "MT-") {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = prefix;
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

/* Server-side validation helpers — never trust the client */
const isStr = (v: unknown): v is string => typeof v === "string";
const clean = (v: string, max: number) => v.trim().slice(0, max);
const hasDigits = (v: string, min: number) => v.replace(/\D/g, "").length >= min;
const isIsoDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

/* ---------- Lumière: POST /api/bookings ---------- */
async function createLumiere(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { treatmentKey, treatmentEn, treatmentAr, date, time, name, phone, email, notes } =
    body ?? {};

  if (!isStr(treatmentKey) || !isStr(date) || !isStr(time) || !isStr(name) || !isStr(phone)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (name.trim().length < 2 || phone.trim().length < 7) {
    return NextResponse.json({ error: "Invalid name or phone" }, { status: 400 });
  }
  if (!isIsoDate(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  const booking = await db.booking.create({
    data: {
      reference: makeReference("LUM-"),
      treatmentKey,
      treatmentEn: isStr(treatmentEn) ? treatmentEn : "",
      treatmentAr: isStr(treatmentAr) ? treatmentAr : "",
      date,
      time,
      name: clean(name, 120),
      phone: clean(phone, 40),
      email: isStr(email) && email ? clean(email, 160) : null,
      notes: isStr(notes) && notes ? clean(notes, 1000) : null,
    },
  });
  return NextResponse.json({ ok: true, reference: booking.reference });
}

/* ---------- Layan: POST /api/layan-bookings ---------- */
async function createLayan(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { name, phone, email, city, service, budget, timeline, date, notes, locale } = body ?? {};

  if (!isStr(name) || !isStr(phone)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (name.trim().length < 2 || !hasDigits(phone, 7)) {
    return NextResponse.json({ error: "Invalid name or phone" }, { status: 400 });
  }
  if (date && (!isStr(date) || !isIsoDate(date))) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  const booking = await db.booking.create({
    data: {
      reference: makeReference("LY-"),
      brand: "layan",
      name: clean(name, 120),
      phone: clean(phone, 40),
      email: isStr(email) && email ? clean(email, 160) : null,
      city: isStr(city) ? city.slice(0, 80) : null,
      service: isStr(service) ? service.slice(0, 120) : null,
      budget: isStr(budget) ? budget.slice(0, 120) : null,
      timeline: isStr(timeline) ? timeline.slice(0, 80) : null,
      date: isStr(date) && date ? date : null,
      notes: isStr(notes) && notes ? clean(notes, 1000) : null,
      locale: locale === "ar" ? "ar" : "en",
    },
  });
  return NextResponse.json({ ok: true, reference: booking.reference });
}

/* ---------- CoolFix: POST /api/coolfix-bookings ---------- */
async function createCoolfix(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { service, serviceAr, urgency, date, time, name, phone, area, units, notes, locale } =
    body ?? {};

  if (!isStr(service) || !isStr(name) || !isStr(phone)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (service.trim().length < 2 || name.trim().length < 2) {
    return NextResponse.json({ error: "Invalid service or name" }, { status: 400 });
  }
  if (!hasDigits(phone, 7)) {
    return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
  }
  if (urgency !== "emergency" && urgency !== "scheduled") {
    return NextResponse.json({ error: "Invalid urgency" }, { status: 400 });
  }
  if (date && (!isStr(date) || !isIsoDate(date))) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }
  const safeUnits =
    typeof units === "number" && units >= 1 && units <= 20 ? Math.round(units) : null;

  const booking = await db.booking.create({
    data: {
      reference: makeReference("CF-"),
      brand: "coolfix",
      service: clean(service, 120),
      treatmentAr: isStr(serviceAr) ? serviceAr.slice(0, 120) : null,
      urgency,
      date: isStr(date) && date ? date : null,
      time: isStr(time) ? time.slice(0, 40) : null,
      name: clean(name, 120),
      phone: clean(phone, 40),
      city: isStr(area) ? area.slice(0, 80) : null,
      units: safeUnits,
      notes: isStr(notes) && notes ? clean(notes, 1000) : null,
      locale: locale === "ar" ? "ar" : "en",
    },
  });
  return NextResponse.json({ ok: true, reference: booking.reference });
}


/* ---------- Muscle Temple Club: POST /api/mt-bookings ---------- */
const MT_BRANCH_SLUGS = ["nasr-city", "new-cairo", "el-shorouk", "dokki"];
const MT_GOALS = ["trial", "membership", "pt", "ladies"];
const MT_GOAL_LABELS: Record<string, string> = {
  trial: "Free trial session",
  membership: "Membership inquiry",
  pt: "Personal training",
  ladies: "Ladies membership",
};
/* Egyptian mobile: optional +20/0020/0 prefix, then 1[0125] + 8 digits */
const MT_PHONE_RE = /^(\+20|0020|0)?1[0125]\d{8}$/;

async function createMuscleTemple(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { name, phone, branchSlug, goal, preferredDay, preferredTime, message } = body ?? {};

  if (!isStr(name) || !isStr(phone) || !isStr(branchSlug) || !isStr(goal)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  /* Field-level validation mirroring the mockup's zod schema */
  const fieldErrors: Record<string, string> = {};
  if (name.trim().length < 2 || name.trim().length > 80) {
    fieldErrors.name = "Name is too short";
  }
  if (!MT_PHONE_RE.test(phone.trim())) {
    fieldErrors.phone = "Enter a valid Egyptian mobile number";
  }
  if (!MT_BRANCH_SLUGS.includes(branchSlug)) {
    fieldErrors.branchSlug = "Unknown branch";
  }
  if (!MT_GOALS.includes(goal)) {
    fieldErrors.goal = "Invalid goal";
  }
  /* The client sends display labels like "Evening (17:00-21:00)" (21 chars),
     which exceed the mockup's original zod max(20) — that cap would reject
     every Morning/Evening booking, so it's loosened here to match. */
  if (!isStr(preferredDay) || preferredDay.trim().length < 1 || preferredDay.length > 40) {
    fieldErrors.preferredDay = "Pick a preferred day";
  }
  if (!isStr(preferredTime) || preferredTime.trim().length < 1 || preferredTime.length > 40) {
    fieldErrors.preferredTime = "Pick a preferred time";
  }
  if (isStr(message) && message.trim().length > 500) {
    fieldErrors.message = "Message is too long";
  }
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ error: "Validation failed", fieldErrors }, { status: 400 });
  }

  const branch = findBranch(branchSlug);
  if (!branch) {
    return NextResponse.json({ error: "Unknown branch" }, { status: 400 });
  }

  const booking = await db.booking.create({
    data: {
      reference: makeReference("MT-"),
      brand: "muscle-temple",
      name: clean(name, 80),
      phone: clean(phone, 40),
      service: MT_GOAL_LABELS[goal] ?? goal,
      city: branch.name,
      date: clean(preferredDay, 40),
      time: clean(preferredTime, 40),
      notes: isStr(message) && message ? clean(message, 500) : null,
      locale: "en",
    },
  });

  return NextResponse.json(
    {
      ok: true,
      reference: booking.reference,
      booking: {
        name: booking.name,
        branch: branch.name,
        goal,
        preferredDay: booking.date,
        preferredTime: booking.time,
      },
      whatsapp: branch.whatsapp,
    },
    { status: 201 }
  );
}

/* ---------- GET lists ---------- */
async function listBookings(brand: "lumiere" | "layan" | "coolfix" | "muscle-temple") {
  const bookings = await db.booking.findMany({
    where: { brand },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return NextResponse.json({ ok: true, bookings });
}

const ENDPOINTS = {
  ok: true,
  service: "portfolio-demos booking API",
  endpoints: [
    "GET /api/all-bookings",
    "POST /api/bookings",
    "GET /api/bookings",
    "PATCH /api/bookings/:id",
    "POST /api/layan-bookings",
    "GET /api/layan-bookings",
    "POST /api/coolfix-bookings",
    "GET /api/coolfix-bookings",
    "POST /api/mt-bookings",
    "GET /api/mt-bookings",
  ],
};

export async function GET(req: NextRequest) {
  const parts = req.nextUrl.pathname
    .replace(/^\/api\/?/, "")
    .split("/")
    .filter(Boolean);

  if (parts.length === 0) return NextResponse.json(ENDPOINTS);

  switch (parts[0]) {
    case "all-bookings": {
      const bookings = await db.booking.findMany({
        orderBy: { createdAt: "desc" },
        take: 200,
      });
      return NextResponse.json({ ok: true, bookings });
    }
    case "bookings":
      return listBookings("lumiere");
    case "layan-bookings":
      return listBookings("layan");
    case "coolfix-bookings":
      return listBookings("coolfix");
    case "mt-bookings":
      return listBookings("muscle-temple");
    default:
      return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function POST(req: NextRequest) {
  const parts = req.nextUrl.pathname
    .replace(/^\/api\/?/, "")
    .split("/")
    .filter(Boolean);
  if (parts.length !== 1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    switch (parts[0]) {
      case "bookings":
        return await createLumiere(req);
      case "layan-bookings":
        return await createLayan(req);
      case "coolfix-bookings":
        return await createCoolfix(req);
      case "mt-bookings":
        return await createMuscleTemple(req);
      default:
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  } catch (err) {
    console.error("Booking creation failed:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const parts = req.nextUrl.pathname
    .replace(/^\/api\/?/, "")
    .split("/")
    .filter(Boolean);

  if (parts.length !== 2 || parts[0] !== "bookings") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const id = parts[1];
    const body = await req.json().catch(() => null);
    const { status } = body ?? {};

    if (!isStr(status) || !STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const existing = await db.booking.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const updated = await db.booking.update({ where: { id }, data: { status } });
    return NextResponse.json({ ok: true, booking: updated });
  } catch (err) {
    console.error("Booking status update failed:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
