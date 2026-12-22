
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";
import SiteNavbar from "../components/SiteNavbar/SiteNavbar";
import Footer from "../components/footer/Footer";
import ArtificialIntelligence from "../components/ArtificialIntelligence/ArtificialIntelligence";
import NexaLedAi from "../components/ChatBot/NexaLedAi";

const events = [
  {
    id: 1,
    title: "Diwali Celebration",
    category: "Festivals",
    date: "October 2026",
    description:
      "Celebrating the festival of lights with happiness, traditions and unforgettable moments.",
    cover: "/image/1.png",
    images: [
      "/image/1.png",
      "/image/2.png",
      "/image/3.png",
      "/image/4.png",
    ],
  },
  {
    id: 2,
    title: "Annual Day Celebration",
    category: "Company Events",
    date: "September 2026",
    description:
      "A memorable day celebrating achievements, teamwork and our company journey.",
    cover: "/image/5.png",
    images: ["/image/5.png", "/image/6.png", "/image/7.png"],
  },
  {
    id: 3,
    title: "Holi Celebration",
    category: "Festivals",
    date: "March 2026",
    description:
      "A colorful celebration filled with joy, laughter and beautiful memories.",
    cover: "/image/8.png",
    images: ["/image/8.png", "/image/9.png", "/image/10.png"],
  },
  {
    id: 4,
    title: "Team Outing",
    category: "Team Activities",
    date: "February 2026",
    description:
      "Taking a break from work and creating stronger connections as a team.",
    cover: "/image/11.png",
    images: ["/image/11.png", "/image/12.png", "/image/13.png"],
  },
  {
    id: 5,
    title: "Independence Day",
    category: "Festivals",
    date: "August 2026",
    description:
      "Celebrating unity, freedom and the spirit of our nation together.",
    cover: "/image/14.png",
    images: ["/image/14.png", "/image/15.png", "/image/16.png"],
  },
];

const categories = [
  "All Events",
  "Festivals",
  "Company Events",
  "Team Activities",
];

export default function Gallery() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const filteredEvents =
    activeCategory === "All Events"
      ? events
      : events.filter((event) => event.category === activeCategory);

  const openEvent = (event) => {
    setSelectedEvent(event);
    setActiveImage(0);
  };

  const closeEvent = () => {
    setSelectedEvent(null);
  };

  const changeImage = (direction) => {
    if (!selectedEvent) return;

    setActiveImage(
      (current) =>
        (current + direction + selectedEvent.images.length) %
        selectedEvent.images.length
    );
  };

  // Close popup using Escape and prevent background scrolling
  useEffect(() => {
    if (!selectedEvent) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeEvent();
      if (e.key === "ArrowRight") changeImage(1);
      if (e.key === "ArrowLeft") changeImage(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedEvent]);

  return (
    <main className={styles.galleryPage}>
      <SiteNavbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />


      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              OUR MOMENTS · OUR MEMORIES
            </span>

            <h1>
              Moments That
              <span> Bring Us Together.</span>
            </h1>

            <p>
              Every celebration tells a story. Explore the special
              moments, events and experiences that make our workplace
              special.
            </p>

            <a href="#event-gallery" className={styles.exploreBtn}>
              Explore Gallery <span>↗</span>
            </a>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>COMPANY LIFE</span>
          <span>OUR MEMORIES · OUR STORY</span>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className={`${styles.container} ${styles.intro}`}>
        <div>
          <span className={styles.sectionLabel}>
            A LOOK INTO OUR WORLD
          </span>

          <h2>
            More than just
            <br />
            <span>work. It's memories.</span>
          </h2>
        </div>

        <p>
          From festive celebrations to team achievements, every moment
          reflects our culture, people and the connections we build
          together.
        </p>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="event-gallery"
        className={`${styles.container} ${styles.gallerySection}`}
      >
        <div className={styles.galleryHeading}>
          <div>
            <span className={styles.sectionLabel}>
              CAPTURING EVERY MOMENT
            </span>

            <h2>Our Event Gallery</h2>
          </div>

          <span className={styles.eventCount}>
            {String(filteredEvents.length).padStart(2, "0")} EVENTS
          </span>
        </div>

        {/* FILTER BUTTONS */}
        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`${styles.filterBtn} ${
                activeCategory === category ? styles.activeFilter : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* EVENT CARDS */}
        <div className={styles.eventsGrid}>
          {filteredEvents.map((event, index) => (
            <article
              key={event.id}
              className={`${styles.eventCard} ${
                index === 0 ? styles.featuredEvent : ""
              }`}
              onClick={() => openEvent(event)}
            >
              <div className={styles.eventImageWrapper}>
                <Image
                  src={event.cover}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.eventImage}
                />

                <div className={styles.imageOverlay}></div>

                <span className={styles.eventCategory}>
                  {event.category}
                </span>

                <button
                  className={styles.viewBtn}
                  aria-label={`View ${event.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    openEvent(event);
                  }}
                >
                  ↗
                </button>

                <div className={styles.eventImageContent}>
                  <span>{event.date}</span>
                  <h3>{event.title}</h3>
                  <p>{event.images.length} Photos</p>
                </div>
              </div>

              <div className={styles.eventFooter}>
                <p>{event.description}</p>
                <span>VIEW EVENT ↗</span>
              </div>
            </article>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className={styles.noEvents}>No events found.</p>
        )}
      </section>

      {/* BOTTOM BANNER */}
      <section className={styles.quoteSection}>
        <span>OUR CULTURE, OUR PEOPLE, OUR STORY</span>

        <h2>
          Every moment is a
          <br />
          <i>memory worth keeping.</i>
        </h2>
      </section>

      {/* EVENT IMAGE POPUP */}
      {selectedEvent && (
        <div
          className={styles.modal}
          onClick={closeEvent}
          role="presentation"
        >
          <div
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedEvent.title} photo gallery`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeBtn}
              onClick={closeEvent}
              aria-label="Close gallery"
            >
              ×
            </button>

            <div className={styles.modalHeader}>
              <span>{selectedEvent.category}</span>
              <h2>{selectedEvent.title}</h2>
              <p>{selectedEvent.date}</p>
            </div>

            <div className={styles.modalMainImage}>
              {selectedEvent.images.length > 1 && (
                <button
                  className={`${styles.modalArrow} ${styles.previous}`}
                  onClick={() => changeImage(-1)}
                  aria-label="Previous image"
                >
                  ‹
                </button>
              )}

              <Image
                key={selectedEvent.images[activeImage]}
                src={selectedEvent.images[activeImage]}
                alt={`${selectedEvent.title} photo ${activeImage + 1}`}
                fill
                sizes="(max-width: 768px) 95vw, 850px"
                className={styles.modalImage}
              />

              {selectedEvent.images.length > 1 && (
                <button
                  className={`${styles.modalArrow} ${styles.next}`}
                  onClick={() => changeImage(1)}
                  aria-label="Next image"
                >
                  ›
                </button>
              )}
            </div>

            <div className={styles.imageCounter}>
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(selectedEvent.images.length).padStart(2, "0")}
            </div>

            <div className={styles.thumbnails}>
              {selectedEvent.images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  className={`${styles.thumbnail} ${
                    activeImage === index ? styles.selectedThumbnail : ""
                  }`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`View photo ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="75px"
                    className={styles.thumbnailImage}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer variant="global" />
      <ArtificialIntelligence />
      <NexaLedAi />
    </main>
  );
}
