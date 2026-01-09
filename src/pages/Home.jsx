import { useState } from "react";
import { Link } from "react-router-dom";
import { isAuth } from "../auth/auth";

export default function Home() {
    const [trackingNumber, setTrackingNumber] = useState("");
    const isAuthenticated = isAuth();

    const handleTrack = (e) => {
        e.preventDefault();
        if (trackingNumber) {
            // Rediriger vers la page de suivi
            window.location.href = `/tracking?code=${trackingNumber}`;
        }
    };

    return (
        <div className="home-page">
            {/* Header */}
            <header className="home-header">
                <nav className="home-nav">
                    <div className="home-logo">
                        <i className="fas fa-shipping-fast"></i>
                        <span>SPEEDO DELIVERY</span>
                    </div>

                    <div className="nav-links">
                        <a href="#services">SERVICES</a>
                        <a href="#how-it-works">COMMENT ÇA MARCHE</a>
                        <a href="#blog">BLOG</a>
                        <a href="#contact">CONTACT</a>
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="btn-login">
                                <i className="fas fa-tachometer-alt"></i>
                                DASHBOARD
                            </Link>
                        ) : (
                            <Link to="/login" className="btn-login">
                                <i className="fas fa-sign-in-alt"></i>
                                SE CONNECTER
                            </Link>
                        )}
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>LIVRAISON RAPIDE & FIABLE</h1>
                    <p>Vos colis livrés en moins de 24 heures dans toute la Tunisie</p>

                    <div className="tracking-box">
                        <h2>
                            <i className="fas fa-box"></i> SUIVI DE VOTRE COLIS
                        </h2>
                        <p>Suivez votre colis en temps réel</p>

                        <form onSubmit={handleTrack} className="track-form">
                            <div className="form-group">
                                <input type="text" placeholder="Entrez votre numéro de suivi" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} required />
                                <button type="submit" className="btn-track">
                                    <i className="fas fa-search"></i> SUIVRE
                                </button>
                            </div>
                        </form>

                        <div className="track-methods">
                            <div className="method">
                                <i className="fas fa-globe"></i>
                                <span>SUR INTERNET</span>
                            </div>
                            <div className="method">
                                <i className="fas fa-mobile-alt"></i>
                                <span>SUR MOBILE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">+300</div>
                            <div className="stat-label">Pickupeurs</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">14</div>
                            <div className="stat-label">Agences</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24H</div>
                            <div className="stat-label">Livraison</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">98%</div>
                            <div className="stat-label">Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works Section */}
            <section id="how-it-works" className="how-it-works">
                <div className="container">
                    <h2 className="section-title">COMMENT ÇA MARCHE ?</h2>
                    <p className="section-subtitle">4 étapes simples pour vos livraisons</p>

                    <div className="steps-grid">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-icon">
                                <i className="fas fa-sign-in-alt"></i>
                            </div>
                            <h3>Connectez-vous</h3>
                            <p>Accédez à votre espace personnel</p>
                        </div>

                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-icon">
                                <i className="fas fa-box-open"></i>
                            </div>
                            <h3>Ajoutez vos colis</h3>
                            <p>Saisissez les informations de livraison</p>
                        </div>

                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-icon">
                                <i className="fas fa-print"></i>
                            </div>
                            <h3>Imprimez vos bordereaux</h3>
                            <p>Générez et imprimez vos étiquettes</p>
                        </div>

                        <div className="step">
                            <div className="step-number">4</div>
                            <div className="step-icon">
                                <i className="fas fa-truck"></i>
                            </div>
                            <h3>Colis ramassés & livrés</h3>
                            <p>Nos livreurs prennent en charge vos colis</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="services-section">
                <div className="container">
                    <h2 className="section-title">NOS SERVICES</h2>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">
                                <i className="fas fa-building"></i>
                            </div>
                            <h3>FIRST ENTERPRISE</h3>
                            <p>Solutions logistiques pour les entreprises</p>
                            <a href="#enterprise" className="service-link">
                                En savoir plus →
                            </a>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">
                                <i className="fas fa-user-tie"></i>
                            </div>
                            <h3>FIRST PARTNER</h3>
                            <p>Devenez partenaire de livraison</p>
                            <a href="#partner" className="service-link">
                                En savoir plus →
                            </a>
                        </div>

                        <div className="service-card">
                            <div className="service-icon">
                                <i className="fas fa-bolt"></i>
                            </div>
                            <h3>FIRST EXPRESS</h3>
                            <p>Livraison express en 24 heures</p>
                            <a href="#express" className="service-link">
                                En savoir plus →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>DEVENIR EXPÉDITEUR</h2>
                        <p>Rejoignez des milliers d'expéditeurs satisfaits</p>
                        {isAuthenticated ? (
                            <Link to="/shipper/deliveries" className="btn-cta">
                                ACCÉDER À MON ESPACE
                            </Link>
                        ) : (
                            <Link to="/login" className="btn-cta">
                                S'INSCRIRE MAINTENANT
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>SPEEDO DELIVERY</h3>
                            <p>Votre partenaire de livraison fiable en Tunisie</p>
                            <div className="social-icons">
                                <a href="#">
                                    <i className="fab fa-facebook"></i>
                                </a>
                                <a href="#">
                                    <i className="fab fa-instagram"></i>
                                </a>
                                <a href="#">
                                    <i className="fab fa-linkedin"></i>
                                </a>
                            </div>
                        </div>

                        <div className="footer-section">
                            <h4>LIENS RAPIDES</h4>
                            <ul>
                                <li>
                                    <a href="#services">Services</a>
                                </li>
                                <li>
                                    <a href="#how-it-works">Comment ça marche</a>
                                </li>
                                <li>
                                    <a href="#pricing">Tarifs</a>
                                </li>
                                <li>
                                    <a href="#blog">Blog</a>
                                </li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>CONTACT</h4>
                            <ul>
                                <li>
                                    <i className="fas fa-phone"></i> +216 70 123 456
                                </li>
                                <li>
                                    <i className="fas fa-envelope"></i> contact@speedo.tn
                                </li>
                                <li>
                                    <i className="fas fa-map-marker-alt"></i> Tunis, Tunisia
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© 2024 Speedo Delivery. Tous droits réservés.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
