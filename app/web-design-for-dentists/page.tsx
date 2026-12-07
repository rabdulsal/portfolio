import type { Metadata } from "next";
import IndustryPage from "@/components/custom/IndustryPage";
import { INDUSTRY_FAQ_CORE, DENTIST_FAQ } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design & AI for Dentists | Salaam Solutions",
  description:
    "Websites, online booking, and AI search optimization for dental practices in the Philadelphia area. Built and cared for by Salaam Solutions.",
};

export default function Page() {
  return (
    <IndustryPage
      data={{
        industry: "Dentists",
        headline: "A website booking patients while you work.",
        intro:
          "Most new patients find you on Google, check you on their phone, and decide in under a minute. If booking means calling during office hours, many of them quietly choose the next practice. Salaam Solutions builds dental websites that close that gap, and keeps them running.",
        pains: [
          "Patients want to book online. Most practices still make them call.",
          "Booking platforms charge you for patients who should have found you directly.",
          "Your Google profile does the selling, but it links nowhere, or to a site that does not work on a phone.",
          "When someone asks AI for a dentist nearby, your practice is not the name it gives.",
        ],
        conceptName: "Brightpath Dental",
        conceptBlurb:
          "A full concept site for a dental practice in Voorhees: services and pricing up front, real online booking, and support that answers common questions before the phone rings.",
        conceptFeatures: [
          "Book a Visit with a working time-slot picker",
          "Services, pricing, and insurance explained in plain language",
          "Patient support for the questions your front desk answers all day",
          "Emergency care page for the patient searching in pain, right now",
        ],
        slices: [
          { title: "Book a Visit, the scheduling slice", label: "Scheduling", body: "The booking page from the Brightpath site, cut down to the part that matters: pick a time, leave a name and number, done. No account, no phone call during office hours.", points: ["A working time-slot picker with real open times", "A short form: name, mobile, visit type, insurance", "Confirmation on screen, with a reminder text promised"] },
          { title: "Patient Forms, filled in at home", label: "Intake forms", body: "The intake form patients complete before they arrive, so the first visit starts with care, not a clipboard.", points: ["Date of birth and emergency contact, up front", "Tappable medical-history chips instead of tiny handwriting", "A comfort-notes field for anxious patients"] },
          { title: "Services, one flip per treatment", label: "Services", body: "Each big service gets its own small page inside the carousel: what it is, who it suits, and what it costs.", points: ["Clear aligners, with the honest timeline", "Implants and crowns, priced in plain language", "Kids' dentistry and whitening, each on its own slice"] },
          { title: "Support, before the phone rings", label: "Patient support", body: "The questions the front desk answers all day, answered on the site, including the emergency page for a patient in pain right now.", points: ["Insurance and payment questions, answered once", "Aftercare instructions patients can re-read at home", "An emergency page that routes urgent cases fast"] },
        ],
        sliceImages: ["/screenshots/slices/dental-scheduling.jpg", "/screenshots/slices/dental-forms.jpg", "/screenshots/slices/dental-services.jpg", "/screenshots/slices/dental-support.jpg"],
        image: "/screenshots/brightpath-dental.jpg",
        imageAlt: "Dental exam room at the Brightpath Dental concept site",
        faqs: [...INDUSTRY_FAQ_CORE, DENTIST_FAQ],
      }}
    />
  );
}
