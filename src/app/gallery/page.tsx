import type { Metadata } from "next";
import InteriorPage from "../../components/interior-page";

export const metadata: Metadata = {
  title: "Gallery | BROOKSIDES OAKS",
  description: "Explore visual references and the architectural vision for BROOKSIDES OAKS.",
};

const images = [
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=85",
    title: "Spaces that inspire",
    number: "01",
  },
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    title: "The art of detail",
    number: "02",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    title: "A sense of home",
    number: "03",
  },  {
    url: "https://images.pexels.com/photos/36716161/pexels-photo-36716161.jpeg?cs=srgb&dl=pexels-fer-id-830123815-36716161.jpg&fm=jpg",
    title: "Contemporary architecture",
    number: "04",
  },
  {
    url: "https://images.pexels.com/photos/30298285/pexels-photo-30298285.jpeg?cs=srgb&dl=pexels-matthew-2148834898-30298285.jpg&fm=jpg",
    title: "Leisure and recreation",
    number: "05",
  },
  {
    url: "https://images.pexels.com/photos/6438746/pexels-photo-6438746.jpeg?cs=srgb&dl=pexels-artbovich-6438746.jpg&fm=jpg",
    title: "Spaces for living",
    number: "06",
  },
];

export default function GalleryPage() {
  return (
    <InteriorPage
      eyebrow="A CLOSER LOOK"
      title={<>Imagine the <em>possibilities.</em></>}
      description="A visual exploration of contemporary residential interiors and the atmosphere of considered living."
    >
      <section className="interior-section">
        <div className="interior-section-heading">
          <span className="eyebrow">VISUAL REFERENCES</span>
          <h2>Discover the <em>inspiration.</em></h2>
        </div>

        <div className="interior-gallery">
          {images.map((image) => (
            <figure className="interior-gallery-item" key={image.number}>
              <div
                className="interior-gallery-image"
                style={{ backgroundImage: `url("${image.url}")` }}
                role="img"
                aria-label={`Conceptual interior reference: ${image.title}`}
              />
              <figcaption>
                <span>{image.number}</span>
                {image.title}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="content-note">
          These are conceptual reference photographs, not verified BROOKSIDES
          OAKS architectural renders or photographs of the development.
          Approved project imagery will replace them when authorized.
        </p>
      </section>
    </InteriorPage>
  );
}
