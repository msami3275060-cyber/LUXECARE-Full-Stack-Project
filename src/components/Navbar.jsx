
import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const links = [
    ["Home", "/"],
    ["Services", "/services"],
    ["Our Story", "/about"],
    ["Gallery", "/gallery"],
    ["Contact", "/contact"]
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu after navigation
    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    return (
        <header className="site-header premium-header">

            <div className="topline">
                <span>THE ART OF PREMIUM CARE</span>
                <span className="topline-right">
                    A little more care. A lot more considered.
                </span>
            </div>

            <nav className="navbar navbar-expand-lg luxe-nav">
                <div className="container">

                    <Link
                        className="brand"
                        to="/"
                        onClick={() => setOpen(false)}
                    >
                        LUXECARE
                        <span>EST. WITH CARE</span>
                    </Link>

                    <button
                        className={`navbar-toggler ${open ? "menu-open" : ""}`}
                        aria-label="Toggle navigation"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`}></i>
                    </button>

                    <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>

                        <div className="navbar-nav mx-auto">
                            {links.map(([label, path]) => (
                                <NavLink
                                    key={path}
                                    to={path}
                                    end={path === "/"}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? "active" : ""}`
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}
                        </div>

                        <div className="nav-actions">

                            <Link
                                to="/track-order"
                                className="track-link"
                                onClick={() => setOpen(false)}
                            >
                                Track an order
                            </Link>

                            <Link
                                to="/booking"
                                className="btn btn-dark-luxe"
                                onClick={() => setOpen(false)}
                            >
                                Book a service
                                <i className="bi bi-arrow-up-right"></i>
                            </Link>

                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
