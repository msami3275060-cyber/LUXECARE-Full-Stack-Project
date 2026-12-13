
import SectionHeading from "../components/SectionHeading";
import { gallery } from "../data";

export default function Gallery() {
    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <span className="eyebrow eyebrow-light">
                        A VISUAL NOTEBOOK
                    </span>

                    <h1>
                        The details<span>.</span>
                    </h1>

                    <p>
                        A glimpse into the world of considered care and personal style.
                    </p>
                </div>
            </section>

            <section className="section-pad">
                <div className="container">
                    <SectionHeading
                        eyebrow="THE LUXECARE EDIT"
                        title="Beautiful things, thoughtfully cared for."
                    />

                    <div className="gallery-grid">
                        {gallery.map((src, i) => (
                            <div
                                className={`gallery-item gallery-${i + 1}`}
                                key={src}
                            >
                                <img
                                    src={src}
                                    alt={`LUXECARE editorial gallery ${i + 1}`}
                                    loading="lazy"
                                />

                                <div className="gallery-overlay">
                                    <span>THE LUXECARE EDIT</span>
                                    <h3>Timeless Elegance</h3>
                                    <i className="bi bi-arrow-up-right"></i>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
