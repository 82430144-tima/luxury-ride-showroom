import React from "react";
import {Link} from 'react-router-dom';
import '../styles/Home.css';

function Home() {
    return(
        <div className="home-page">
            <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <div className="hero-slide" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/pics/lamborghinin-huracan.jpg')`}}>
                                <div className="hero-content text-center">
                                    <p className="hero-badge">🏆 World's Finest Collection</p>
                                    <h1 className="hero-title">Lamborghini <span className="gold-text">Huracán</span></h1>
                                    <p className="hero-subtitle">630 HP . 0-100 in 2.9s . Top Speed 325 km/h </p>
                                    <div className="hero-buttons">
                                        <Link to="/gallery" className="btn btn-gold me-3">Explore Gallery</Link>
                                        <Link to="/compare" className="btn btn-outline-gold">Compare Cars</Link>
                                    </div>
                                </div>
                            </div>
                    </div>
                    <div className="carousel-item">
                        <div className="hero-slide" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/pics/yell.jpg')`}}>
                                <div className="hero-content text-center">
                                    <p className="hero-badge">👑 Ultimate Luxury</p>
                                    <h1 className="hero-title">Bently <span className="gold-text">Continental GT</span></h1>
                                    <p className="hero-subtitle">626 HP . Hand-Crafted Excellence . 333 km/h </p>
                                    <div className="hero-buttons">
                                        <Link to="/gallery" className="btn btn-gold me-3">Explore Gallery</Link>
                                        <Link to="/compare" className="btn btn-outline-gold">Compare Cars</Link>
                                    </div>
                                </div>
                            </div>
                    </div>
                    <div className="carousel-item">
                        <div className="hero-slide" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/pics/Amazing ferrari.gif')`}}>
                                <div className="hero-content text-center">
                                    <p className="hero-badge">🔥 Pure Performance</p>
                                    <h1 className="hero-title">Ferrari <span className="gold-text">488 GTB</span></h1>
                                    <p className="hero-subtitle">660 HP . Italian Masterpiece . 330 km/h </p>
                                    <div className="hero-buttons">
                                        <Link to="/gallery" className="btn btn-gold me-3">Explore Gallery</Link>
                                        <Link to="/compare" className="btn btn-outline-gold">Compare Cars</Link>
                                    </div>
                                </div>
                            </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>
            <section className="stats-section">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-6 col-md-3 mb-4">
                            <div className="stat-card">
                                <h3 className="stat-number">50+</h3>
                                <p className="stat-label">Luxury Cars</p>
                            </div>
                        </div>
                        <div className="col-6 col-md-3 mb-4">
                            <div className="stat-card">
                                <h3 className="stat-number">8</h3>
                                <p className="stat-label">Top Brands</p>
                            </div>
                        </div>
                        <div className="col-6 col-md-3 mb-4">
                            <div className="stat-card">
                                <h3 className="stat-number">500+</h3>
                                <p className="stat-label">Happy Clients</p>
                            </div>
                        </div>
                        <div className="col-6 col-md-3 mb-4">
                            <div className="stat-card">
                                <h3 className="stat-number">10+</h3>
                                <p className="stat-label">Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-section">
                <div className="container">
                    <h2 className="section-title text-center">featured<span className="gold-text">Cars</span></h2>
                    <p className="section-subtitle text-center">Handpicked luxury vehicles for the most discenering drivers</p>
                    
                    <div className="row mt-4">
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <img src="/pics/mclaren.jpg"
                                alt="McLaren 720S" className="feature-img"
                                />
                                <div className="feature-info">
                                    <h5 className="feature-name">McLaren 720S</h5>
                                    <p className="feature-price">$299,000</p>
                                    <Link to="/gallery" className="btn btn-gold-sm">View Details</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <img src="/pics/rolls royce.jpg"
                                alt="Rolls-Royce Phantom" className="feature-img"
                                />
                                <div className="feature-info">
                                    <h5 className="feature-name">Rolls-Royce Phantom</h5>
                                    <p className="feature-price">$500,000</p>
                                    <Link to="/gallery" className="btn btn-gold-sm">View Details</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <img src="/pics/Aston Martin.jpg"
                                alt="Aston Martin DBS" className="feature-img"
                                />
                                <div className="feature-info">
                                    <h5 className="feature-name">Aston Martin DBS</h5>
                                    <p className="feature-price">$316,000</p>
                                    <Link to="/gallery" className="btn btn-gold-sm">View Details</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-3">
                        <Link to="/gallery" className="btn btn-gold">View ALL Cars</Link>
                    </div>
                </div>
            </section>

            <section className="why-section">
                <div className="container">
                    <h2 className="section-title text-center">Why Choose <span className="gold-text">LuxuryRide</span></h2>
                    <div className="row mt-4">
                        <div className="col-md-4 mb-4 text-center">
                            <div className="why-card">
                                <div className="why-icon">🏆</div>
                                <h5 className="why-title">Premium Selection</h5>
                                <p>Only the Finest vehicles from the World's most prestigious brands. </p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4 text-center">
                            <div className="why-card">
                                <div className="why-icon">💰</div>
                                <h5 className="why-title">Flexible Financing</h5>
                                <p>Calculate your monthly payments instantly with our smart calculator. </p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4 text-center">
                            <div className="why-card">
                                <div className="why-icon">🔑</div>
                                <h5 className="why-title">Test Drive Booking</h5>
                                <p>Book your test drive experience with just a few clicks. </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;