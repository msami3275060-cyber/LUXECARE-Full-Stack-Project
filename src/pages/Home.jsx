
import { Link } from "react-router-dom";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Autoplay,
    Navigation,
    Pagination,
    EffectFade
} from "swiper/modules";

import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data";

// Reliable fallback image
const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90";

// Image component with automatic fallback
function SafeImage({ src, alt, className = "" }) {
    const [imageSrc, setImageSrc] = useState(src);

    return (
        <img
            src={imageSrc}
            alt={alt}
            className={className}
            loading="lazy"
            onError={() => setImageSrc(FALLBACK_IMAGE)}
        />
    );
}

// HERO SLIDES
const heroSlides = [
    {
        eyebrow: "A NEW STANDARD IN GARMENT CARE",
        title: <>Because the <em>details</em> matter.</>,
        description:
            "Exceptional care for the pieces you love. A thoughtful touch, at every step.",
        image:
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=90"
    },
    {
        eyebrow: "CARE FOR YOUR MOST PRECIOUS PIECES",
        title: <>Elegance deserves <em>attention.</em></>,
        description:
            "From everyday essentials to delicate occasion wear, discover thoughtful garment care.",
        image:
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=90"
    },
    {
        eyebrow: "CRAFTED WITH PRECISION",
        title: <>A little more <em>luxury.</em></>,
        description:
            "Professional care, expert craftsmanship and a service experience made around you.",
        image:
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=2000&q=90"
    }
];

// WHY CHOOSE US
const benefits = [
    {
        icon: "bi-stars",
        title: "Expert Craftsmanship",
        text: "Specialist attention and thoughtful treatment for every garment."
    },
    {
        icon: "bi-gem",
        title: "Premium Fabric Care",
        text: "Considered cleaning methods for delicate and valuable pieces."
    },
    {
        icon: "bi-clock-history",
        title: "Convenient Service",
        text: "Simple booking and a smoother garment care experience."
    },
    {
        icon: "bi-heart",
        title: "Personal Attention",
        text: "Every item receives care according to its individual needs."
    }
];

// OUR PROCESS
const process = [
    {
        number: "01",
        icon: "bi-calendar2-check",
        title: "Book Your Service",
        text: "Choose your service and submit an appointment request online."
    },
    {
        number: "02",
        icon: "bi-handbag",
        title: "We Care For It",
        text: "Our team handles your garments with attention and expertise."
    },
    {
        number: "03",
        icon: "bi-box-seam",
        title: "Enjoy The Difference",
        text: "Collect your carefully treated items and enjoy the results."
    }
];

// SPECIAL CARE
const specialCare = [
    {
        title: "Bridal & Occasion Wear",
        description:
            "Thoughtful care for the outfits that hold your most special memories.",
        image:
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Luxury Leather & Bags",
        description:
            "Dedicated attention for your favourite accessories and statement pieces.",
        image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Delicate Garments",
        description:
            "Specialist attention for fabrics that deserve a gentler approach.",
        image:
            "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85"
    }
];

// TESTIMONIALS
const testimonials = [
    {
        quote:
            "My favourite pieces have never looked better. The care, communication and attention to detail are exceptional.",
        name: "AMNA R."
    },
    {
        quote:
            "From the first conversation to collection, the whole experience felt thoughtful and personal.",
        name: "HIBA K."
    },
    {
        quote:
            "They treated my bridal outfit with so much care. I could not have asked for a better experience.",
        name: "SARA M."
    }
];

export default function Home() {
    return (
        <>
            {/* HERO CAROUSEL */}
            <section className="hero hero-premium">
                <Swiper
                    modules={[
                        Autoplay,
                        Navigation,
                        Pagination,
                        EffectFade
                    ]}
                    effect="fade"
                    speed={1000}
                    autoplay={{
                        delay: 5500,
                        disableOnInteraction: false
                    }}
                    navigation
                    pagination={{ clickable: true }}
                    loop
                    className="hero-swiper"
                >
                    {heroSlides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="hero-slide">

                                <SafeImage
                                    src={slide.image}
                                    alt="Luxury fashion and garment care"
                                    className="hero-background-image"
                                />

                                <div className="hero-shade"></div>

                                <div className="container hero-content">
                                    <span className="eyebrow eyebrow-light">
                                        {slide.eyebrow}
                                    </span>

                                    <h1>{slide.title}</h1>

                                    <p>{slide.description}</p>

                                    <div className="hero-buttons">
                                        <Link
                                            to="/booking"
                                            className="btn btn-gold"
                                        >
                                            BOOK YOUR EXPERIENCE
                                            <i className="bi bi-arrow-up-right"></i>
                                        </Link>

                                        <Link
                                            to="/services"
                                            className="text-link light-link"
                                        >
                                            EXPLORE OUR SERVICES
                                            <i className="bi bi-arrow-right"></i>
                                        </Link>
                                    </div>
                                </div>

                                <div className="hero-caption">
                                    <span>0{index + 1} / 03</span>
                                    <span>THE ART OF GARMENT CARE</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* TRUST BAR */}
            <section className="luxury-trust-bar">
                <div className="container">
                    <div className="row g-3 text-center">
                        <div className="col-6 col-lg-3">
                            <i className="bi bi-patch-check"></i>
                            <span>Expert Care</span>
                        </div>

                        <div className="col-6 col-lg-3">
                            <i className="bi bi-gem"></i>
                            <span>Premium Quality</span>
                        </div>

                        <div className="col-6 col-lg-3">
                            <i className="bi bi-shield-check"></i>
                            <span>Careful Handling</span>
                        </div>

                        <div className="col-6 col-lg-3">
                            <i className="bi bi-calendar-heart"></i>
                            <span>Easy Booking</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="intro-section section-pad">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="intro-image">
                                <SafeImage
                                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90"
                                    alt="Thoughtfully curated fashion"
                                />

                                <span className="image-note">
                                    THE LUXECARE APPROACH
                                </span>
                            </div>
                        </div>

                        <div className="col-lg-6 intro-copy">
                            <span className="eyebrow">
                                A MORE CONSIDERED KIND OF CARE
                            </span>

                            <h2>
                                Some things are
                                <br />
                                <em>worth looking after.</em>
                            </h2>

                            <p className="lead-copy">
                                Your wardrobe tells a story. We're here to help
                                every piece look and feel its best, with expert
                                hands, considered methods and a genuine love
                                for the details.
                            </p>

                            <p>
                                From everyday essentials to once-in-a-lifetime
                                pieces, our specialists bring care, craft and a
                                personal touch to everything we do.
                            </p>

                            <Link to="/about" className="underlined-link">
                                GET TO KNOW US
                                <i className="bi bi-arrow-up-right"></i>
                            </Link>
                        </div>

                    </div>
                </div>
            </section>

            {/* FEATURED SERVICES */}
            <section className="services-section section-pad">
                <div className="container">

                    <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-5">
                        <SectionHeading
                            eyebrow="THE LUXECARE EDIT"
                            title="Care for every kind of favourite."
                            text="Specialist services, thoughtfully tailored to your most-loved pieces."
                        />

                        <Link
                            to="/services"
                            className="underlined-link mb-2"
                        >
                            VIEW ALL SERVICES
                            <i className="bi bi-arrow-right"></i>
                        </Link>
                    </div>

                    <div className="row g-4">
                        {services.slice(0, 3).map(service => (
                            <div
                                className="col-md-6 col-lg-4"
                                key={service.id}
                            >
                                <ServiceCard service={service} />
                            </div>
                        ))}
                    </div>

                    <div className="services-bottom-link">
                        <Link
                            to="/services"
                            className="btn btn-outline-dark-luxe"
                        >
                            DISCOVER ALL SERVICES
                            <i className="bi bi-arrow-up-right"></i>
                        </Link>
                    </div>

                </div>
            </section>

            {/* BRAND STATEMENT */}
            <section className="statement-band">
                <div className="container">
                    <span className="eyebrow eyebrow-light">
                        OUR PROMISE
                    </span>

                    <h2>
                        Not just cleaned.
                        <br />
                        <em>Beautifully cared for.</em>
                    </h2>

                    <p>
                        Every fabric has a story. Every detail deserves attention.
                    </p>

                    <Link
                        to="/services"
                        className="btn btn-outline-light-luxe"
                    >
                        THE WAY WE CARE
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="benefits-section section-pad">
                <div className="container">

                    <SectionHeading
                        eyebrow="THE LUXECARE DIFFERENCE"
                        title="The details make the difference."
                        text="A thoughtful experience built around the care your favourite pieces deserve."
                        centered
                    />

                    <div className="row g-4 mt-4">
                        {benefits.map((item, index) => (
                            <div
                                className="col-md-6 col-lg-3"
                                key={item.title}
                            >
                                <div className="benefit-card">

                                    <span className="benefit-number">
                                        0{index + 1}
                                    </span>

                                    <div className="benefit-icon">
                                        <i className={`bi ${item.icon}`}></i>
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* SPECIAL CARE COLLECTION */}
            <section className="special-care-section section-pad">
                <div className="container">

                    <SectionHeading
                        eyebrow="SPECIALIST ATTENTION"
                        title="Some pieces need something special."
                        text="Discover considered care for the garments and accessories you treasure most."
                    />

                    <div className="row g-4 mt-4">
                        {specialCare.map((item, index) => (
                            <div
                                className="col-md-6 col-lg-4"
                                key={item.title}
                            >
                                <article className="special-care-card">

                                    <div className="special-care-image">
                                        <SafeImage
                                            src={item.image}
                                            alt={item.title}
                                        />

                                        <span>0{index + 1}</span>
                                    </div>

                                    <div className="special-care-content">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>

                                        <Link
                                            to="/services"
                                            className="underlined-link"
                                        >
                                            EXPLORE CARE
                                            <i className="bi bi-arrow-up-right"></i>
                                        </Link>
                                    </div>

                                </article>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* OUR PROCESS */}
            <section className="process-section section-pad">
                <div className="container">

                    <SectionHeading
                        eyebrow="SIMPLE BY DESIGN"
                        title="Your care journey, made easy."
                        text="From booking to collection, enjoy a straightforward experience."
                        centered
                    />

                    <div className="row g-4 mt-4">
                        {process.map(item => (
                            <div
                                className="col-md-4"
                                key={item.number}
                            >
                                <div className="process-card">

                                    <span className="process-number">
                                        {item.number}
                                    </span>

                                    <i className={`bi ${item.icon}`}></i>

                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>

                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5">
                        <Link to="/booking" className="btn btn-gold">
                            START YOUR BOOKING
                            <i className="bi bi-arrow-up-right"></i>
                        </Link>
                    </div>

                </div>
            </section>

            {/* CRAFTSMANSHIP */}
            <section className="craft-section section-pad">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-5">
                            <SectionHeading
                                eyebrow="OUR CRAFT"
                                title="A little more care. A lot more considered."
                                text="We believe great care is personal. It begins with listening, continues with craftsmanship and ends with the confidence of knowing your pieces are in good hands."
                            />

                            <div className="promise-list">

                                <div>
                                    <span>01</span>
                                    <p>
                                        <b>Expert hands</b>
                                        <small>
                                            Skilled specialists who understand the finer details.
                                        </small>
                                    </p>
                                </div>

                                <div>
                                    <span>02</span>
                                    <p>
                                        <b>Considered methods</b>
                                        <small>
                                            Care chosen for the fabric, finish and story.
                                        </small>
                                    </p>
                                </div>

                                <div>
                                    <span>03</span>
                                    <p>
                                        <b>Personal attention</b>
                                        <small>
                                            Every item treated as if it were our own.
                                        </small>
                                    </p>
                                </div>

                            </div>

                            <Link to="/about" className="underlined-link">
                                WHY LUXECARE
                                <i className="bi bi-arrow-right"></i>
                            </Link>
                        </div>

                        <div className="col-lg-7">
                            <SafeImage
                                className="craft-image"
                                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=90"
                                alt="Fashion craftsmanship and garment care"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="testimonial-section section-pad">
                <div className="container">

                    <SectionHeading
                        eyebrow="KIND WORDS"
                        title="Care that speaks for itself."
                        centered
                    />

                    <Swiper
                        modules={[Autoplay, Navigation, Pagination]}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false
                        }}
                        navigation
                        pagination={{ clickable: true }}
                        loop
                        className="testimonial-swiper"
                    >
                        {testimonials.map(item => (
                            <SwiperSlide key={item.name}>
                                <div className="quote-mark">“</div>

                                <blockquote>
                                    {item.quote}
                                </blockquote>

                                <span>
                                    {item.name} — LUXECARE CLIENT
                                </span>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </section>

            {/* FINAL BOOKING CTA */}
            <section className="booking-cta">
                <div className="container">

                    <div>
                        <span className="eyebrow eyebrow-light">
                            YOUR PIECES DESERVE THE BEST
                        </span>

                        <h2>
                            Ready for a little
                            <br />
                            <em>LUXECARE?</em>
                        </h2>

                        <p>
                            Give your favourite pieces the attention they deserve.
                        </p>
                    </div>

                    <Link to="/booking" className="btn btn-gold">
                        MAKE AN APPOINTMENT
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>

                </div>
            </section>
        </>
    );
}
