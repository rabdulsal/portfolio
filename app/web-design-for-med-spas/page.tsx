import type { Metadata } from "next";
import IndustryPage from "@/components/custom/IndustryPage";
import { INDUSTRY_FAQ_CORE, MEDSPA_FAQ } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design & AI for Med Spas | Salaam Solutions",
  description:
    "Websites, online booking, and AI search optimization for med spas in the Philadelphia area. Built and cared for by Salaam Solutions.",
};

export default function Page() {
  return (
    <IndustryPage
      data={{
        industry: "Med Spas",
        headline: "Booking that feels as good as the treatment.",
        intro:
          "Med spa clients shop on their phones, often at night, and they expect to book in the moment. If the moment passes, so does the client. Salaam Solutions builds med spa websites where choosing a treatment and booking it are the same motion.",
        pains: [
          "Clients want to book from their phones. Very few med spas let them finish the booking there.",
          "Treatments are listed, but prices and next steps are a phone call away.",
          "Memberships, your steadiest revenue, are buried or missing entirely.",
          "When someone asks AI for a med spa nearby, your name is not in the answer.",
        ],
        conceptName: "Aurelia Med Spa",
        conceptBlurb:
          "A full concept site for a med spa: a treatment finder, booking that carries the chosen treatment into the form, and memberships presented like they matter.",
        conceptFeatures: [
          "Treatment finder that matches the client to the service",
          "Booking that remembers which treatment they picked",
          "Membership tiers with a monthly and annual view",
          "Aftercare and support pages that cut down follow-up calls",
        ],
        slices: [
          { title: "Booking, the scheduling slice", label: "Scheduling", body: "The booking page from the Aurelia site: the treatment they chose travels into the form, so booking feels like one motion, not two.", points: ["Treatment, provider, day and time picked in order", "Name and mobile are all the form asks for", "The chosen treatment is remembered from the finder"] },
          { title: "Treatments, priced and timed", label: "Treatments", body: "Every treatment with its price, its time, and its downtime stated plainly, so clients arrive decided.", points: ["Price, duration, and downtime on every treatment", "A finder that matches the client to the service", "No phone call needed to learn what anything costs"] },
          { title: "Membership, the steady revenue slice", label: "Membership", body: "The three membership tiers, presented like they matter, because they are the steadiest money a med spa makes.", points: ["Three priced tiers, side by side", "Monthly and annual views of the same plans", "Member perks stated in one line each"] },
          { title: "Visit, Team & Support", label: "First visit & support", body: "Who will treat you, what the first visit looks like minute by minute, and support that cuts the follow-up calls.", points: ["Providers introduced before the client arrives", "A minute-by-minute first-visit walkthrough", "Aftercare and a message form for everything else"] },
        ],
        sliceImages: ["/screenshots/slices/medspa-booking.jpg", "/screenshots/slices/medspa-treatments.jpg", "/screenshots/slices/medspa-membership.jpg", "/screenshots/slices/medspa-visit.jpg"],
        image: "/screenshots/aurelia-med-spa.jpg",
        imageAlt: "Treatment room at the Aurelia Med Spa concept site",
        faqs: [...INDUSTRY_FAQ_CORE, MEDSPA_FAQ],
      }}
    />
  );
}
