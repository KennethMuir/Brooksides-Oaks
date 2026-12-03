import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "../../components/interior-page";
import EnquiryForm from "../../components/enquiry-form";

export const metadata: Metadata = {
  title: "Arrange a Viewing | BROOKSIDES OAKS",
  description: "Contact the BROOKSIDES OAKS sales team to enquire about the development or arrange a viewing.",
};

export default function ArrangeViewingPage() {
  const message = encodeURIComponent(
    "Hello, I would like to enquire about BROOKSIDES OAKS and arrange a viewing."
  );

  return (
    <InteriorPage
      eyebrow="YOUR NEXT CHAPTER STARTS HERE"
      title={<>Let&apos;s find your<br /><em>place in the story.</em></>}
      description="Speak with the sales team about the development, residence options and arranging a personal viewing."
    >
      <section className="interior-section viewing-section">
        <div className="interior-section-heading">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Start a <em>conversation.</em></h2>
          <p>
            Contact the sales team directly to confirm current pricing,
            availability, residence specifications and viewing arrangements.
          </p>
        </div>

        <figure className="viewing-feature-photo">
          <div
            className="interior-photo"
            style={{ backgroundImage: 'url("https://images.pexels.com/photos/29003510/pexels-photo-29003510.jpeg?cs=srgb&dl=pexels-mwauraken-29003510.jpg&fm=jpg")' }}
            role="img"
            aria-label="Illustrative residential living room"
          />
          <figcaption>Illustrative residential photography.</figcaption>
        </figure>
        <EnquiryForm />

        <div className="viewing-contact-grid">
          <a
            className="viewing-contact-card"
            href={`https://wa.me/254729099699?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>01 / WHATSAPP</span>
            <strong>+254 729 099 699</strong>
            <small>Start a conversation ↗</small>
          </a>

          <a
            className="viewing-contact-card"
            href="tel:+254729099699"
          >
            <span>02 / TELEPHONE</span>
            <strong>Speak to the sales team</strong>
            <small>Call the sales team ↗</small>
          </a>

          <a
            className="viewing-contact-card"
            href="mailto:vantungcompanyltd@gmail.com"
          >
            <span>03 / EMAIL</span>
            <strong>Send an enquiry</strong>
            <small>vantungcompanyltd@gmail.com ↗</small>
          </a>
        </div>

        <p className="content-note">
          You can also contact the sales team directly using the options below.
        </p>

        <Link href="/residences" className="text-link">
          Explore the residences <span>↗</span>
        </Link>
      </section>
    </InteriorPage>
  );
}
