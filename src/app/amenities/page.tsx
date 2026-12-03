import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "../../components/interior-page";

export const metadata: Metadata = {
  title: "Amenities | BROOKSIDES OAKS",
  description: "Discover the lifestyle and amenity vision for BROOKSIDES OAKS in Westlands, Nairobi.",
};

const amenities = [
  {
    number: "01",
    title: "Wellness & fitness",
    description: "Spaces dedicated to movement, balance and wellbeing.",
  },
  {
    number: "02",
    title: "Leisure & recreation",
    description: "Considered spaces to relax, spend time and reconnect.",
  },
  {
    number: "03",
    title: "Everyday convenience",
    description: "Practical facilities intended to support modern living.",
  },
  {
    number: "04",
    title: "Rooftop experiences",
    description: "Elevated spaces for leisure and shared experiences.",
  },
];

export default function AmenitiesPage() {
  return (
    <InteriorPage
      eyebrow="THE ART OF EVERYDAY LIVING"
      title={<>Space to live.<br /><em>Room to thrive.</em></>}
      description="Explore the amenity themes presented for BROOKSIDES OAKS. Final facilities and specifications should be confirmed against approved project documentation."
    >
      <section className="interior-section">
        <div className="interior-section-heading">
          <span className="eyebrow">A CONSIDERED EXPERIENCE</span>
          <h2>Everyday moments, <em>thoughtfully considered.</em></h2>
        </div>

        <div className="interior-photo-grid">
          <figure className="interior-photo-item">
            <div className="interior-photo" style={{ backgroundImage: 'url("https://images.pexels.com/photos/6908372/pexels-photo-6908372.jpeg?cs=srgb&dl=pexels-artbovich-6908372.jpg&fm=jpg")' }} role="img" aria-label="Illustrative indoor swimming pool" />
            <figcaption>Wellness &amp; fitness — illustrative reference</figcaption>
          </figure>
          <figure className="interior-photo-item">
            <div className="interior-photo" style={{ backgroundImage: 'url("https://images.pexels.com/photos/30298285/pexels-photo-30298285.jpeg?cs=srgb&dl=pexels-matthew-2148834898-30298285.jpg&fm=jpg")' }} role="img" aria-label="Illustrative outdoor swimming pool" />
            <figcaption>Leisure &amp; recreation — illustrative reference</figcaption>
          </figure>
          <figure className="interior-photo-item">
            <div className="interior-photo" style={{ backgroundImage: 'url("https://images.pexels.com/photos/36716161/pexels-photo-36716161.jpeg?cs=srgb&dl=pexels-fer-id-830123815-36716161.jpg&fm=jpg")' }} role="img" aria-label="Illustrative modern residential exterior" />
            <figcaption>Everyday convenience — illustrative reference</figcaption>
          </figure>
          <figure className="interior-photo-item">
            <div className="interior-photo" style={{ backgroundImage: 'url("https://images.pexels.com/photos/34983172/pexels-photo-34983172.jpeg?cs=srgb&dl=pexels-raufik-34983172.jpg&fm=jpg")' }} role="img" aria-label="Illustrative apartment and pool setting" />
            <figcaption>Rooftop experiences — illustrative reference</figcaption>
          </figure>
        </div>
        <div className="interior-amenity-list">
          {amenities.map((amenity) => (
            <article className="interior-amenity" key={amenity.number}>
              <span>{amenity.number}</span>
              <div>
                <h3>{amenity.title}</h3>
                <p>{amenity.description}</p>
              </div>
              <span className="amenity-arrow">↗</span>
            </article>
          ))}
        </div>

        <p className="content-note">
          Amenity descriptions are indicative. Confirm the final amenity list,
          access arrangements and specifications with the developer.
        </p>

        <Link href="/arrange-a-viewing" className="button button-gold">
          Enquire about the development <span>↗</span>
        </Link>
      </section>
    </InteriorPage>
  );
}
