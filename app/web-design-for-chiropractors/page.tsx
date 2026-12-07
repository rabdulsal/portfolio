import type { Metadata } from "next";
import IndustryPage from "@/components/custom/IndustryPage";
import { INDUSTRY_FAQ_CORE, CHIROPRACTOR_FAQ } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design & AI for Chiropractors | Salaam Solutions",
  description:
    "Websites, online booking, and AI search optimization for chiropractic practices in the Philadelphia area. Built and cared for by Salaam Solutions.",
};

export default function Page() {
  return (
    <IndustryPage
      data={{
        industry: "Chiropractors",
        headline: "New patients book when it hurts, not during office hours.",
        intro:
          "Someone throws out their back on a Sunday. They search, they compare, and they book with whoever makes it easiest. Salaam Solutions builds chiropractic websites that are ready for that moment, and keeps them ready.",
        pains: [
          "Pain does not keep office hours, but your booking does.",
          "New patients cannot tell what a first visit costs or includes.",
          "Your reviews are strong, but your website does not match them.",
          "When someone asks AI for a chiropractor nearby, your practice is not the name it gives.",
        ],
        conceptName: "Align Chiropractic & Wellness",
        conceptBlurb:
          "A full concept site for a chiropractic practice in Voorhees: straight-talking services and pricing, a new patient guide, and booking that takes thirty seconds.",
        conceptFeatures: [
          "Book a Visit with services and prices shown before booking",
          "A new patient guide that answers cost, time, and what to expect",
          "Patient support for rescheduling and insurance questions",
          "Services explained in plain language, not clinic-speak",
        ],
        slices: [
          { title: "Book a Visit, the scheduling slice", label: "Scheduling", body: "The booking page from the Align site: services and prices shown before booking, and the whole thing takes about thirty seconds.", points: ["Prices visible before a time is picked", "A short form that respects a patient in pain", "Booking that works on a Sunday night, not just office hours"] },
          { title: "Intake Forms, done before arrival", label: "Intake forms", body: "The forms page from the Align site, so a new patient's first visit starts with treatment, not paperwork.", points: ["Intake completed at home, at the patient's pace", "The same form pattern the booking flow uses", "Less waiting-room time for everyone"] },
          { title: "Services & Pricing, in plain language", label: "Services & pricing", body: "Services explained the way patients talk about them, with what a first visit costs and includes stated up front.", points: ["No clinic-speak in the service descriptions", "First-visit cost and inclusions, in the open", "Each service on its own slice of the carousel"] },
          { title: "New Patient Guide & Support", label: "Guide & support", body: "The guide that answers cost, time, and what to expect, plus support for rescheduling and insurance questions.", points: ["What to expect, answered before the visit", "Rescheduling without a phone call", "Insurance questions handled on the page"] },
        ],
        sliceImages: ["/screenshots/slices/chiro-scheduling.jpg", "/screenshots/slices/chiro-forms.jpg", "/screenshots/slices/chiro-services.jpg", "/screenshots/slices/chiro-guide.jpg"],
        image: "/screenshots/align-chiropractic.jpg",
        imageAlt: "Chiropractic adjustment at the Align Chiropractic concept site",
        faqs: [...INDUSTRY_FAQ_CORE, CHIROPRACTOR_FAQ],
      }}
    />
  );
}
