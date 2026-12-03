import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "../../components/interior-page";

export const metadata: Metadata = {
  title: "Location | BROOKSIDES OAKS",
  description: "Find BROOKSIDES OAKS in Muguga Green, Westlands, Nairobi.",
};

export default function LocationPage() {
  return (
    <InteriorPage
      eyebrow="YOUR PLACE IN THE CITY"
      title={<>Connected to<br /><em>what matters.</em></>}
      description="Discover the setting of BROOKSIDES OAKS in Muguga Green, Westlands, Nairobi."
    >
      <section className="interior-section location-detail-page">
        <div>
          <span className="eyebrow">THE ADDRESS</span>
          <h2>Muguga Green, <em>Westlands.</em></h2>
          <p>
            BROOKSIDES OAKS is presented as a residential development in
            Muguga Green, within Nairobi&apos;s Westlands area.
          </p>
          <p className="location-country">NAIROBI · KENYA</p>
          <a
            className="button button-gold"
            href="https://www.google.com/maps/search/?api=1&query=Muguga+Green+Westlands+Nairobi"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the location <span>↗</span>
          </a>
        </div>
        <figure className="location-context-photo">
          <div
            className="interior-photo"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1500&q=85")' }}
            role="img"
            aria-label="Illustrative Nairobi cityscape"
          />
          <figcaption>Illustrative Nairobi city context, not a view from the development.</figcaption>
        </figure>        <div className="location-map-panel">
          <span className="eyebrow">MUGUGA GREEN · WESTLANDS</span>
          <strong>BROOKSIDES OAKS</strong>
          <span>NAIROBI, KENYA</span>
        </div>
      </section>

      <section className="interior-section interior-callout">
        <span className="eyebrow">PLAN A VISIT</span>
        <h2>Experience the location <em>for yourself.</em></h2>
        <Link href="/arrange-a-viewing" className="text-link">
          Arrange a viewing <span>↗</span>
        </Link>
      </section>
    </InteriorPage>
  );
}
