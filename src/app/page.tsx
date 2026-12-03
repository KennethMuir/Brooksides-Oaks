"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

const residences = [
  {
    id: "one-bedroom",
    category: "1 Bedroom",
    name: "The Classic",
    description: "Thoughtfully planned spaces for contemporary city living.",
    size: "Sizes and specifications subject to confirmation",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    tag: "1 BEDROOM",
  },
  {
    id: "two-bedroom",
    category: "2 Bedrooms",
    name: "The Signature",
    description: "A refined balance of privacy, comfort and generous living.",
    size: "Sizes and specifications subject to confirmation",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    tag: "2 BEDROOMS",
  },
  {
    id: "three-bedroom",
    category: "3 Bedrooms",
    name: "The Grand",
    description: "More room to gather, unwind and make life your own.",
    size: "Sizes and specifications subject to confirmation",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85",
    tag: "3 BEDROOMS",
  },
];

const amenities = [
  { number: "01", title: "Wellness & fitness", description: "Spaces dedicated to movement, balance and wellbeing." },
  { number: "02", title: "Leisure & recreation", description: "Thoughtfully considered spaces to relax and reconnect." },
  { number: "03", title: "Everyday convenience", description: "Practical facilities designed around modern living." },
  { number: "04", title: "Rooftop experiences", description: "Elevated spaces for memorable moments and city views." },
];

const highlights = [
  { number: "26", label: "Floors" },
  { number: "08", label: "Advertised configurations" },
  { number: "06", label: "Parking levels" },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All residences");

  const filters = ["All residences", "1 Bedroom", "2 Bedrooms", "3 Bedrooms"];

  const visibleResidences =
    activeFilter === "All residences"
      ? residences
      : residences.filter((residence) => residence.category === activeFilter);
  return (
    <main>
      <div className="announcement">
        <span>AN ADDRESS TO CALL YOUR OWN</span>
        <Link href="/arrange-a-viewing">Discover life at Brookside Oaks <span>↗</span></Link>
      </div>

      <SiteHeader />

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" /> MUGUGA GREEN · WESTLANDS, NAIROBI
          </span>
          <h1>A life<br />beautifully <em>elevated.</em></h1>
          <p>
            Discover a considered approach to modern living.
            A residential address where comfort, elegance
            and everyday convenience come together.
          </p>
          <div className="hero-actions">
            <Link href="/residences" className="button button-gold">Explore residences <span>↗</span></Link>
            <Link href="/arrange-a-viewing" className="hero-secondary">Arrange a private viewing <span>→</span></Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>01 — A NEW PERSPECTIVE ON HOME</span>
          <a href="#introduction">SCROLL TO DISCOVER <span>↓</span></a>
        </div>
        <div className="hero-index">N 01 / 04</div>
      </section>

      <section className="intro-section section-pad" id="introduction">
        <div className="intro-label">
          <span className="eyebrow">THE BROOKSIDES OAKS EXPERIENCE</span>
          <span className="gold-line" />
        </div>
        <div className="intro-main">
          <h2>More than a residence.<br /><em>A place to belong.</em></h2>
          <div className="intro-copy">
            <p>
              Home should be more than where you live. It should be
              where your ambitions find space, where moments become
              memories and where every day feels a little more meaningful.
            </p>
            <p>
              BROOKSIDES OAKS introduces a residential experience
              in the heart of Nairobi&apos;s sought-after Westlands neighbourhood.
            </p>
            <Link href="/amenities" className="text-link">Discover the experience <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="residences-section section-pad" id="residences">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR PLACE</span>
            <h2>Residences for <em>living well.</em></h2>
          </div>
          <p>
            Considered layouts and inviting interiors.
            Discover a home that complements the way you live.
          </p>
        </div>

        <div className="residence-filters" aria-label="Filter residences">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "filter-active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="residence-grid">
          {visibleResidences.map((residence, index) => (
            <article className="residence-card" key={residence.id}>
              <Link
                className="residence-image"
                href="/arrange-a-viewing"
                style={{ backgroundImage: `url("${residence.image}")` }}
                aria-label={`Enquire about ${residence.name}`}
              >
                <span className="residence-tag">{residence.tag}</span>
                <span className="image-arrow">↗</span>
              </Link>
              <div className="residence-info">
                <span className="residence-number">RESIDENCE 0{index + 1}</span>
                <h3>{residence.name}</h3>
                <p>{residence.description}</p>
                <span className="residence-size">{residence.size}</span>
                <Link href="/arrange-a-viewing" className="text-link">Enquire about this residence <span>→</span></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="content-note">
          Illustrative interior photography. Apartment layouts, dimensions,
          specifications, prices and availability must be confirmed with the sales team.
        </p>
      </section>

      <section className="statement-section">
        <div className="statement-image" />
        <div className="statement-content">
          <span className="eyebrow">DESIGNED AROUND YOU</span>
          <h2>Every detail.<br /><em>A little more thoughtful.</em></h2>
          <p>
            From the spaces you share to the moments you make your own,
            discover a setting that puts considered living at the centre.
          </p>
          <Link href="/gallery" className="button button-outline-light">Explore the vision <span>↗</span></Link>
        </div>
      </section>

      <section className="amenities-section section-pad" id="amenities">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE ART OF EVERYDAY LIVING</span>
            <h2>Space to live.<br /><em>Room to thrive.</em></h2>
          </div>
          <p>
            A collection of lifestyle experiences designed to make
            the everyday feel more rewarding.
          </p>
        </div>

        <div className="amenity-list">
          {amenities.map((amenity) => (
            <article className="amenity-item" key={amenity.number}>
              <span className="amenity-number">{amenity.number}</span>
              <h3>{amenity.title}</h3>
              <p>{amenity.description}</p>
              <span className="amenity-arrow">↗</span>
            </article>
          ))}
        </div>
        <p className="content-note">
          Amenity descriptions are indicative and subject to confirmation
          against the approved development specifications.
        </p>
      </section>

      <section className="highlights-section">
        <div className="highlights-inner">
          <div className="highlights-intro">
            <span className="eyebrow">THE DEVELOPMENT</span>
            <h2>Thoughtfully<br /><em>considered.</em></h2>
          </div>
          {highlights.map((highlight) => (
            <div className="highlight-stat" key={highlight.label}>
              <strong>{highlight.number}</strong>
              <span>{highlight.label}</span>
            </div>
          ))}
        </div>
        <p className="content-note">
          Development information is subject to verification and approved project documentation.
        </p>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A CLOSER LOOK</span>
            <h2>Imagine the <em>possibilities.</em></h2>
          </div>
          <p>
            Explore the architectural vision and discover
            the inspiration behind BROOKSIDES OAKS.
          </p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-image gallery-large">
            <div className="gallery-caption"><span>01</span> SPACES THAT INSPIRE</div>
          </div>
          <div className="gallery-image gallery-small-one">
            <div className="gallery-caption"><span>02</span> THE ART OF DETAIL</div>
          </div>
          <div className="gallery-image gallery-small-two">
            <div className="gallery-caption"><span>03</span> A SENSE OF HOME</div>
          </div>
        </div>
        <p className="content-note">
          Conceptual photography for design presentation, not approved project renders.
        </p>
      </section>

      <section className="location-section" id="location">
        <div className="location-image" />
        <div className="location-content">
          <span className="eyebrow">YOUR PLACE IN THE CITY</span>
          <h2>Connected to<br /><em>what matters.</em></h2>
          <p>
            Set in Muguga Green, Westlands, BROOKSIDES OAKS
            offers an address within one of Nairobi&apos;s established
            residential and commercial neighbourhoods.
          </p>
          <div className="location-detail">
            <span>LOCATION</span>
            <strong>Muguga Green, Westlands</strong>
            <span>NAIROBI, KENYA</span>
          </div>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Muguga+Green+Westlands+Nairobi"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the neighbourhood <span>↗</span>
          </a>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-intro">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Let&apos;s find your<br /><em>place in the story.</em></h2>
          <p>
            Discover more about BROOKSIDES OAKS.
            Speak with our team or arrange a personal viewing.
          </p>
        </div>
        <div className="contact-panel">
          <span className="contact-panel-label">WE WOULD LOVE TO HEAR FROM YOU</span>
          <a
            className="contact-option"
            href="https://wa.me/254729099699?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20BROOKSIDES%20OAKS."
            target="_blank"
            rel="noopener noreferrer"
          >
            <span><small>01 / WHATSAPP</small><strong>+254 729 099 699</strong></span>
            <span>↗</span>
          </a>
          <a className="contact-option" href="mailto:vantungcompanyltd@gmail.com">
            <span><small>02 / EMAIL</small><strong>vantungcompanyltd@gmail.com</strong></span>
            <span>↗</span>
          </a>
          <a className="contact-option" href="tel:+254729099699">
            <span><small>03 / CALL</small><strong>Speak to the sales team</strong></span>
            <span>↗</span>
          </a>
          <p className="contact-note">
            Contact the sales team to confirm current pricing, availability and viewing arrangements.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
