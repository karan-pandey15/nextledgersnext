
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";
import SiteNavbar from "../components/SiteNavbar/SiteNavbar";
import Footer from "../components/footer/Footer";
import ArtificialIntelligence from "../components/ArtificialIntelligence/ArtificialIntelligence";
import NexaLedAi from "../components/ChatBot/NexaLedAi";

const galleryImage = (folder, file) =>
  `/images/Gallery/Gallery/${folder}/${file}`;

const events = [
  {
    id: 1,
    title: "Diwali Celebration",
    category: "Festivals",
    date: "October 2025",
    description:
      "Celebrating the festival of lights with happiness, traditions and unforgettable moments.",
    cover: galleryImage("Diwali", "10. Oct 17 (2) ChatGPT Image.png"),
    images: [
      galleryImage("Diwali", "10. Oct 17 (2) ChatGPT Image.png"),
      galleryImage("Diwali", "10. Oct 17.png"),
    ],
  },
  {
    id: 2,
    title: "Christmas Celebration",
    category: "Festivals",
    date: "December 2025",
    description:
      "A festive gathering with the team, holiday decorations and Christmas memories.",
    cover: galleryImage("Christmas", "IMG_6860.JPG.jpeg"),
    images: [
      galleryImage("Christmas", "IMG_6860.JPG.jpeg"),
      galleryImage("Christmas", "IMG_6648.JPG.jpeg"),
      galleryImage("Christmas", "IMG_6856.JPG.jpeg"),
      galleryImage("Christmas", "IMG_7033.JPG.jpeg"),
      galleryImage("Christmas", "IMG_7037.PNG"),
      galleryImage("Christmas", "IMG_7038.PNG"),
      galleryImage("Christmas", "Christmas-2025-3.jpg.jpeg"),
      galleryImage("Christmas", "Christmas-2025-col-6.jpg.jpeg"),
      galleryImage(
        "Christmas",
        "WhatsApp Image 2026-08-10 at 13.32.45.jpeg"
      ),
    ],
  },
  {
    id: 3,
    title: "New Office",
    category: "Company Events",
    date: "A new chapter",
    description:
      "Team moments from the move into our new office and the start of a new chapter together.",
    cover: galleryImage("New Office", "02. Feb 20.jpg.jpeg"),
    images: [
      galleryImage("New Office", "02. Feb 20.jpg.jpeg"),
      galleryImage("New Office", "03. Mar 17.jpg.jpeg"),
      galleryImage("New Office", "07. Jul 22 ChatGPT Image.png"),
    ],
  },
  {
    id: 4,
    title: "New Year Trip",
    category: "Team Activities",
    date: "New year memories",
    description:
      "A team getaway filled with mountain views, shared adventures and a fresh start to the year.",
    cover: galleryImage("New Year TRip", "IMG_7450.jpg"),
    images: [
      galleryImage("New Year TRip", "IMG_7450.jpg"),
      galleryImage("New Year TRip", "IMG_7178.jpg"),
      galleryImage("New Year TRip", "IMG_7263.jpg"),
      galleryImage("New Year TRip", "IMG_7335.jpg"),
      galleryImage("New Year TRip", "New-Year-post.jpg.jpeg"),
    ],
  },
  {
    id: 5,
    title: "Our Office Journey",
    category: "Company Events",
    date: "Company milestones",
    description:
      "A look at the spaces, people and milestones that have shaped our growing workplace.",
    cover: galleryImage("Office Building", "03. Mar 03 ChatGPT Image.png"),
    images: [
      galleryImage("Office Building", "03. Mar 03 ChatGPT Image.png"),
      galleryImage("Office Building", "01. Jan 15.jpg.jpeg"),
      galleryImage("Office Building", "01. Jan 19.jpg.jpeg"),
      galleryImage("Office Building", "01. Jan ChatGPT Image.png"),
      galleryImage("Office Building", "01. Jan 15 (2) ChatGPT Image.png"),
      galleryImage("Office Building", "02. Logo ChatGPT Image.png"),
      galleryImage("Office Building", "04. Apr 22 ChatGPT Image (2).png"),
      galleryImage("Office Building", "06. Jun ChatGPT Image.png"),
      galleryImage("Office Building", "07. Jul 15 ChatGPT Image.png"),
      galleryImage("Office Building", "08. Aug 23.jpg.jpeg"),
      galleryImage(
        "Office Building",
        "ChatGPT Image Dec 24, 2025, 01_04_38 PM.png"
      ),
    ],
  },
  {
    id: 6,
    title: "Team Trip",
    category: "Team Activities",
    date: "Team memories",
    description:
      "Time away from the office to explore together, recharge and make lasting team memories.",
    cover: galleryImage("Trip", "IMG_7763.JPG.jpeg"),
    images: [
      galleryImage("Trip", "IMG_7763.JPG.jpeg"),
      galleryImage("Trip", "IMG_7761.JPG.jpeg"),
      galleryImage("Trip", "IMG_7766.JPG.jpeg"),
      galleryImage("Trip", "IMG_7767.JPG.jpeg"),
      galleryImage("Trip", "new-greeting.jpg.jpeg"),
    ],
  },
];

const categories = [
  "All Events",
  "Festivals",
  "Company Events",
  "Team Activities",
];

// All 16:9 landscape images already used in the gallery events above
const heroSlides = [
  {
    src: galleryImage("Christmas", "IMG_6860.JPG.jpeg"),
    label: "Christmas Celebration",
    position: "center 45%",
  },
  {
    src: galleryImage("New Year TRip", "IMG_7450.jpg"),
    label: "New Year Trip",
    position: "center 50%",
  },
  {
    src: galleryImage("New Office", "03. Mar 17.jpg.jpeg"),
    label: "New Office",
    position: "center 45%",
  },
  {
    src: galleryImage("New Year TRip", "IMG_7263.jpg"),
    label: "Team Getaway",
    position: "center 50%",
  },
  {
    src: galleryImage("Christmas", "Christmas-2025-col-6.jpg.jpeg"),
    label: "Festive Memories",
    position: "center 40%",
  },
];

export default function Gallery() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Events");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  // Smoothly cycle hero background images
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => clearTimeout(timer);
  }, [activeHeroSlide]);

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
      <SiteNavbar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroSlides} aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.src}
              className={`${styles.heroSlide} ${
                index === activeHeroSlide ? styles.heroSlideActive : ""
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className={styles.heroSlideImage}
                style={{ objectPosition: slide.position }}
              />
            </div>
          ))}
        </div>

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

          <div
            className={styles.heroDots}
            role="tablist"
            aria-label="Hero gallery slides"
          >
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={index === activeHeroSlide}
                aria-label={`Show ${slide.label} image`}
                onClick={() => setActiveHeroSlide(index)}
                className={`${styles.heroDot} ${
                  index === activeHeroSlide ? styles.heroDotActive : ""
                }`}
              />
            ))}
          </div>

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
          Great teams are built
          <br />
          <i>through moments they share.</i>
        </h2>
        <p>
          Every celebration, milestone and team adventure becomes part of our story.
        </p>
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
