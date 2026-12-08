import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <>
      <div className="about-page">

        <section className="about-hero">
          <div className="hero-content">
            <span className="tagline">WELCOME TO ANVORA</span>

            <h1>
              Smart Choices.
              <br />
              <span>Better Shopping.</span>
            </h1>

            <p>
              Discover products you'll love, explore styles that
              match your personality, and enjoy a shopping
              experience designed around you.
            </p>

            <Link to="/adminportal/products" className="shop-btn">
              Explore Products <span>→</span>
            </Link>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-icon">✦</div>
              <h2>ANVORA</h2>
              <p>Your Picks. Your Style.</p>
              <div className="visual-bottom">
                <span>QUALITY</span>
                <span>STYLE</span>
                <span>VALUE</span>
              </div>
            </div>
            <div className="floating-text">SHOP SMART ✦</div>
          </div>
        </section>

        <section className="about-intro">
          <div className="section-label">WHO WE ARE</div>
          <h2>
            More Than Shopping,
            <br />
            It's About <span>Finding Your Perfect Pick.</span>
          </h2>
          <p>
            ANVORA is an online shopping destination built
            to make discovering and purchasing products simple.
            We bring together convenience, variety and value
            in one place, helping you find the right products
            without the hassle.
          </p>
        </section>

        <section className="about-features">
          <div className="section-heading">
            <span>THE ANVORA DIFFERENCE</span>
            <h2>Why Shop With Us?</h2>
          </div>

          <div className="feature-container">
            <div className="feature-card">
              <div className="feature-icon">✧</div>
              <h3>Curated Collection</h3>
              <p>
                Explore a variety of products selected to make
                your shopping experience worthwhile.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">♡</div>
              <h3>Customer First</h3>
              <p>
                Your satisfaction matters. We aim to make every
                shopping experience convenient and enjoyable.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">↗</div>
              <h3>Easy Shopping</h3>
              <p>
                Browse, discover and shop your favourite products
                through a simple and user-friendly platform.
              </p>
            </div>
          </div>
        </section>

        <section className="about-banner">
          <div>
            <span>YOUR NEXT FAVOURITE IS WAITING</span>
            <h2>Find What You Love.<br />Pick What You Deserve.</h2>
          </div>
          <Link to="/products">Start Shopping →</Link>
        </section>

      </div>
    </>
  )
}

export default About
