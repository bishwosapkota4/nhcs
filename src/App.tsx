import { useState } from 'react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <img src="/favicon.svg" alt="NHCS Nepal Logo" className="logo-image" />
              <span className="logo-text">NHCS Nepal</span>
            </div>
            <div className="nav-links">
              <a href="#services">Services</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#testimonials">Testimonials</a>
              <button className="cta-button">Download App</button>
            </div>
            <button 
              className="mobile-menu-button" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="mobile-menu">
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
              <button className="cta-button" onClick={() => setMobileMenuOpen(false)}>Download App</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Quality Care at <span className="highlight">Your Doorstep</span>
              </h1>
              <p className="hero-subtitle">
                Nepal's trusted homecare service connecting you with certified caregivers 
                for your loved ones. Professional care, whenever you need it.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  App Store
                </button>
                <button className="btn-secondary">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  Google Play
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Certified Caregivers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Happy Families</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support Available</span>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="app-preview">
                    <div className="app-header">
                      <div className="app-logo">
                        <img src="/favicon.svg" alt="NHCS" className="app-logo-img" />
                      </div>
                      <div className="app-menu">⋮</div>
                    </div>
                    <div className="app-search">
                      <span>🔍 Find a caregiver...</span>
                    </div>
                    <div className="app-cards">
                      <div className="service-card">
                        <div className="service-icon">👨‍⚕️</div>
                        <div className="service-name">Nursing Care</div>
                      </div>
                      <div className="service-card">
                        <div className="service-icon">👵</div>
                        <div className="service-name">Elderly Care</div>
                      </div>
                      <div className="service-card">
                        <div className="service-icon">💉</div>
                        <div className="service-name">Medical Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-items">
            <div className="trust-item">
              <div className="trust-icon">✓</div>
              <h3>Certified Caregivers</h3>
              <p>Trained and vetted professionals</p>
            </div>
            <div className="trust-item">
              <div className="trust-icon">🕐</div>
              <h3>24/7 Support</h3>
              <p>We're here whenever you need us</p>
            </div>
            <div className="trust-item">
              <div className="trust-icon">📱</div>
              <h3>Easy Scheduling</h3>
              <p>Book care in just a few taps</p>
            </div>
            <div className="trust-item">
              <div className="trust-icon">💰</div>
              <h3>Transparent Pricing</h3>
              <p>No hidden fees or surprises</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Getting care for your loved ones is simple</p>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Download & Register</h3>
                <p>Create your account in minutes with our easy registration process</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Choose Your Care</h3>
                <p>Select from our range of services and certified caregivers</p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get Quality Care</h3>
                <p>Professional care delivered to your home at your convenience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive care tailored to your needs</p>
          <div className="service-grid">
            <div className="service-box">
              <div className="service-icon-large">🏥</div>
              <h3>Medical Care</h3>
              <p>Professional nursing and medical support for post-surgery, chronic conditions, and recovery</p>
            </div>
            <div className="service-box">
              <div className="service-icon-large">👴</div>
              <h3>Elderly Care</h3>
              <p>Compassionate daily assistance for seniors including companionship and personal care</p>
            </div>
            <div className="service-box">
              <div className="service-icon-large">♿</div>
              <h3>Disability Support</h3>
              <p>Specialized care for individuals with physical or cognitive disabilities</p>
            </div>
            <div className="service-box">
              <div className="service-icon-large">💊</div>
              <h3>Medication Management</h3>
              <p>Ensure proper medication schedules and health monitoring</p>
            </div>
            <div className="service-box">
              <div className="service-icon-large">🍽️</div>
              <h3>Daily Living Support</h3>
              <p>Help with meals, bathing, dressing, and household tasks</p>
            </div>
            <div className="service-box">
              <div className="service-icon-large">🩺</div>
              <h3>Health Monitoring</h3>
              <p>Regular vital signs checks and health status reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2 className="section-title">What Families Say</h2>
          <p className="section-subtitle">Real stories from our community</p>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "NHCS has been a blessing for our family. The caregiver they provided for my mother is professional, caring, and reliable. We finally have peace of mind."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">R</div>
                <div>
                  <div className="author-name">Rajesh Shrestha</div>
                  <div className="author-location">Kathmandu</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "The app makes it so easy to schedule and manage care. The caregivers are well-trained and genuinely care about their patients. Highly recommended!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div>
                  <div className="author-name">Sita Poudel</div>
                  <div className="author-location">Lalitpur</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "After my surgery, I needed professional care at home. NHCS connected me with an excellent nurse who helped me recover comfortably. Thank you!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div>
                  <div className="author-name">Anil Gurung</div>
                  <div className="author-location">Pokhara</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Find the Perfect Care?</h2>
            <p className="cta-text">Join thousands of families who trust NHCS Nepal for their homecare needs</p>
            <div className="cta-buttons">
              <button className="btn-cta-light">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                Download on App Store
              </button>
              <button className="btn-cta-light">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                Get it on Google Play
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>NHCS Nepal</h3>
              <p>Quality homecare services across Nepal</p>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Medical Care</a></li>
                <li><a href="#services">Elderly Care</a></li>
                <li><a href="#services">Disability Support</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 National Homecare Services Nepal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
