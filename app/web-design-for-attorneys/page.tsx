import type { Metadata } from "next";
import IndustryPage from "@/components/custom/IndustryPage";
import { INDUSTRY_FAQ_CORE, ATTORNEY_FAQ } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design & AI for Attorneys | Salaam Solutions",
  description:
    "Websites, online consultation booking, and AI search optimization for solo and small law practices in the Philadelphia area. Built and cared for by Salaam Solutions.",
};

export default function Page() {
  return (
    <IndustryPage
      data={{
        industry: "Attorneys",
        headline: "A website that respects how clients pick attorneys.",
        intro:
          "People hiring a lawyer are usually stressed, searching at night, and comparing three firms at once. They want your fees, your focus, and a way to book without calling. Salaam Solutions builds law practice websites that answer all three.",
        pains: [
          "Most clients want to book a consultation online. Few small firms offer it.",
          "Fees are hidden, so visitors assume the worst and leave.",
          "Your directory listings say more about you than your own website does.",
          "When someone asks AI for a lawyer nearby, your firm is not the name it gives.",
        ],
        conceptName: "Lin Law",
        conceptBlurb:
          "A full concept site for a solo estate planning practice in Philadelphia: fees up front, a guide that helps visitors choose between a will and a trust, and consultation booking that confirms itself.",
        conceptFeatures: [
          "Consultation booking with appointment types and instant confirmation",
          "Flat fees published in a clear table, no guessing",
          "A wills-versus-trusts guide that pre-answers the first meeting",
          "A client support center for the questions that interrupt your day",
        ],
        slices: [
          { title: "Consultation booking, the scheduling slice", label: "Scheduling", body: "The booking page from the Lin Law site: pick the appointment type, then a date and time, then your details. Confirmation arrives on screen with a reference number.", points: ["Appointment types first, so the right meeting gets booked", "Real dates and times, no request-a-callback limbo", "Instant confirmation, not a promise to reply"] },
          { title: "One page per practice area", label: "Practice areas", body: "Each area of the practice gets its own page, with its own small feature carousel and its own scheduling form.", points: ["Wills and living trusts, each explained on its own page", "Powers of attorney, probate, and guardianship alongside", "Business succession for owners planning an exit"] },
          { title: "Flat fees, published", label: "Fees", body: "The fee slice: what each service includes and exactly what it costs, in the open, where a stressed visitor can find it at night.", points: ["A flat fee attached to every service", "A what's-included list, so there are no surprises", "No guessing what a first step costs"] },
          { title: "Client support, without interrupting the day", label: "Support", body: "The support center that answers the questions that otherwise land as phone calls in the middle of focused work.", points: ["What to bring, and what happens next, in plain steps", "Status and paperwork questions answered once", "A calm path to a human when it is truly urgent"] },
        ],
        sliceImages: ["/screenshots/slices/law-scheduling.jpg", "/screenshots/slices/law-areas.jpg", "/screenshots/slices/law-fees.jpg", "/screenshots/slices/law-support.jpg"],
        image: "/screenshots/lin-law.jpg",
        imageAlt: "Attorney portrait at the Lin Law concept site",
        faqs: [...INDUSTRY_FAQ_CORE, ATTORNEY_FAQ],
      }}
    />
  );
}
