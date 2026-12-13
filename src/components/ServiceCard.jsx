
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
    return (
        <article className="service-card">
            <Link
                to="/booking"
                className="service-image-wrap"
            >
                <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                />

                <span className="service-arrow">
                    <i className="bi bi-arrow-up-right"></i>
                </span>

                <span className="service-image-overlay"></span>
            </Link>

            <div className="service-card-body">
                <span className="service-category">
                    {service.category}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-card-bottom">
                    <span>{service.price}</span>

                    <Link to="/booking" className="service-discover">
                        DISCOVER
                        <i className="bi bi-arrow-right"></i>
                    </Link>
                </div>
            </div>
        </article>
    );
}
