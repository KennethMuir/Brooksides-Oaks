import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "../../components/interior-page";

export const metadata: Metadata = {
  title: "Residences | BROOKSIDES OAKS",
  description: "Explore the advertised residence categories at BROOKSIDES OAKS, Muguga Green, Westlands, Nairobi.",
};

const residences = [
  {
    number: "01",
    name: "One-bedroom residences",
    description: "Thoughtfully planned spaces for contemporary city living.",
    category: "1 BEDROOM",
    image: "https://images.pexels.com/photos/29003510/pexels-photo-29003510.jpeg?cs=srgb&dl=pexels-mwauraken-29003510.jpg&fm=jpg",
  },
  {
    number: "02",
    name: "Two-bedroom residences",
    description: "A considered balance of privacy, comfort and shared living.",
    category: "2 BEDROOMS",
    image: "https://images.pexels.com/photos/6438746/pexels-photo-6438746.jpeg?cs=srgb&dl=pexels-artbovich-6438746.jpg&fm=jpg",
  },
  {
    number: "03",
    name: "Three-bedroom residences",
    description: "Generous living spaces designed around everyday life.",
    category: "3 BEDROOMS",
    image: "https://images.pexels.com/photos/34983172/pexels-photo-34983172.jpeg?cs=srgb&dl=pexels-raufik-34983172.jpg&fm=jpg",
  },
];

export default function ResidencesPage() {
  return (
    <InteriorPage
      eyebrow="FIND YOUR PLACE"
      title={<>Residences for <em>living well.</em></>}
      description="Explore the advertised residence categories and speak with the sales team about available layouts, specifications and pricing."
    >
      <section className="interior-section">
        <div className="interior-section-heading">
          <span className="eyebrow">THE COLLECTION</span>
          <h2>Find a home that reflects <em>your way of living.</em></h2>
        </div>

        <div className="interior-card-grid">
          {residences.map((residence) => (
            <article className="interior-card" key={residence.number}>
              <div
                className="interior-photo residence-photo"
                style={{ backgroundImage: `url("${residence.image}")` }}
                role="img"
                aria-label={`Illustrative stock photography for ${residence.name}`}
              />
              <div className="interior-card-top">
                <span>{residence.category}</span>
                <span>{residence.number}</span>
              </div>
              <h3>{residence.name}</h3>
              <p>{residence.description}</p>
              <p className="interior-card-note">
                Sizes, floor plans, specifications and availability to be confirmed.
              </p>
              <Link href="/arrange-a-viewing" className="text-link">
                Enquire about this residence <span>↗</span>
              </Link>
            </article>
          ))}
        </div>

        <p className="content-note">
          Photographs are illustrative stock images and do not represent
          confirmed BROOKSIDES OAKS interiors.
        </p>
        <p className="content-note">
          Residence categories are advertised categories. Request the approved
          floor plans and current sales information from the sales team.
        </p>
      </section>
    </InteriorPage>
  );
}
