import { BookingProvider } from "@/components/mt/booking-context";
import { Navbar } from "@/components/mt/navbar";
import { PromoMarquee } from "@/components/mt/promo-marquee";
import { Hero } from "@/components/mt/hero";
import { Branches } from "@/components/mt/branches";
import { Schedule } from "@/components/mt/schedule";
import { Pricing } from "@/components/mt/pricing";
import { PersonalTraining } from "@/components/mt/personal-training";
import { Ladies } from "@/components/mt/ladies";
import { Gallery } from "@/components/mt/gallery";
import { Testimonials } from "@/components/mt/testimonials";
import { CtaBand } from "@/components/mt/cta-band";
import { Footer } from "@/components/mt/footer";
import { WhatsAppFab } from "@/components/mt/whatsapp-fab";
import { getBranches, getClasses, getPlans, getTestimonials } from "@/lib/mt-data";

/* Data is a deterministic static module (port of the mockup's Prisma seed),
   so this page prerenders like the other demos — bookings still POST live
   to /api/mt-bookings and land in the shared dashboard. */
export default function MuscleTemplePage() {
  const branches = getBranches();
  const classes = getClasses();
  const plans = getPlans();
  const testimonials = getTestimonials();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BookingProvider branches={branches}>
        <Navbar />
        <main className="flex-1">
          <Hero />
          <PromoMarquee />
          <Branches branches={branches} />
          <Schedule branches={branches} classes={classes} />
          <Pricing plans={plans} />
          <PersonalTraining />
          <Ladies classes={classes} />
          <Gallery />
          <Testimonials testimonials={testimonials} />
          <CtaBand />
        </main>
        <Footer branches={branches} />
        <WhatsAppFab />
      </BookingProvider>
    </div>
  );
}
