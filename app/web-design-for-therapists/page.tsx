import type { Metadata } from "next";
import IndustryPage from "@/components/custom/IndustryPage";
import { INDUSTRY_FAQ_CORE, THERAPIST_FAQ } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "Web Design & AI for Therapists | Salaam Solutions",
  description:
    "Websites, online booking, and AI search visibility for therapy and counseling practices in the Philadelphia area. Built and cared for by Salaam Solutions.",
};

export default function Page() {
  return (
    <IndustryPage
      data={{
        industry: "Therapists",
        headline: "Your home on the web, not a directory listing.",
        intro:
          "Many excellent therapists are invisible outside one directory profile they pay for monthly. Clients cannot book, cannot get a feel for you, and cannot find you anywhere else. Salaam Solutions builds therapy practice websites that are calm, clear, and yours.",
        pains: [
          "Your whole practice lives on a paid directory profile you do not control.",
          "A client who is ready tonight cannot book, or even ask a question, until you reply days later.",
          "Insurance, fees, and first-visit questions go unanswered, so visitors move on.",
          "When someone asks AI for a therapist nearby, your name is not in the answer.",
        ],
        conceptName: "Juniper Grove Counseling",
        conceptBlurb:
          "A full concept site for a counseling practice in Philadelphia: gentle online booking with intake built in, honest answers about the first visit, and resources for clients between sessions.",
        conceptFeatures: [
          "Booking with intake questions and a live session summary",
          "A first-visit guide that lowers the barrier to starting",
          "Resources and crisis information, including 988, where clients can find it",
          "Support pages for scheduling, insurance, and telehealth questions",
        ],
        slices: [
          { title: "Book an appointment, the scheduling slice", label: "Scheduling", body: "The booking page from the Juniper Grove site: choose the service, the day, and the time, and watch a live summary build as you go.", points: ["Service, day, and time picked in a calm order", "A live summary, so nothing feels uncertain", "Intake questions built into the same flow"] },
          { title: "Services & specialties, with fees", label: "Services", body: "Each service listed with its fee and a fit-check panel, so a client can tell whether this is the right door before they knock.", points: ["Every service with its fee in the open", "A fit-check panel that answers 'is this for me?'", "Specialties named in the client's own words"] },
          { title: "First visit & intake", label: "Intake", body: "The first-visit page: the portal forms listed ahead of time, and the visit itself explained step by step.", points: ["Intake forms named before the first session", "What the first visit includes, step by step", "Insurance and telehealth questions answered calmly"] },
          { title: "Support & resources between sessions", label: "Support", body: "Help cards, a working message form, and resources clients can use between sessions, including crisis help that is easy to find.", points: ["A message form for scheduling and insurance questions", "Worksheets and resources for the week between sessions", "Crisis information, including 988, where it belongs"] },
        ],
        sliceImages: ["/screenshots/slices/therapy-booking.jpg", "/screenshots/slices/therapy-services.jpg", "/screenshots/slices/therapy-intake.jpg", "/screenshots/slices/therapy-support.jpg"],
        image: "/screenshots/juniper-grove.jpg",
        imageAlt: "Counseling office at the Juniper Grove Counseling concept site",
        faqs: [...INDUSTRY_FAQ_CORE, THERAPIST_FAQ],
      }}
    />
  );
}
