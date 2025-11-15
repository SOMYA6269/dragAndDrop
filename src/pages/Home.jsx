import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Home.css'
import manageVideo from '../assets/images/manage.mp4'

const SOFTWARE_SOLUTIONS = [
  { 
    icon: '📦', 
    name: 'Inventory Management', 
    color: '#3b82f6',
    description: 'Track stock levels, manage suppliers, and optimize inventory in real-time'
  },
  { 
    icon: '🧾', 
    name: 'Billing & Invoicing', 
    color: '#8b5cf6',
    description: 'Generate professional invoices, track payments, and manage billing cycles'
  },
  { 
    icon: '👥', 
    name: 'Customer Management', 
    color: '#06b6d4',
    description: 'Manage customer data, purchase history, and build lasting relationships'
  },
  { 
    icon: '📊', 
    name: 'Analytics & Reports', 
    color: '#10b981',
    description: 'Get insights into sales, profits, and business performance'
  },
  { 
    icon: '🛒', 
    name: 'Point of Sale', 
    color: '#f59e0b',
    description: 'Streamlined POS system for quick and efficient transactions'
  },
  { 
    icon: '💰', 
    name: 'Financial Management', 
    color: '#ef4444',
    description: 'Track expenses, manage accounts, and monitor cash flow'
  },
]

const FEATURES = [
  {
    title: 'Easy to Use',
    description: 'Intuitive interface designed for businesses of all sizes. Get started in minutes, not days.',
    icon: '✨',
  },
  {
    title: 'Powerful Features',
    description: 'Complete software suite with all the tools you need to manage your business efficiently.',
    icon: '🚀',
  },
  {
    title: 'Always Available',
    description: 'Cloud-based solution accessible from anywhere, anytime. Your data is safe and secure.',
    icon: '☁️',
  },
]

export default function Home() {
  return (
    <div className="homepage-new">
      <Navbar />
      <main className="home-main-new">
        {/* Hero Section */}
        <section className="hero-new">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">Complete Business Software Solutions</div>
              <h1 className="hero-title-new">
                <span className="drag-text">Drag</span> your Data &{' '}
                <span className="drop-text">Drop</span> your Power
              </h1>
              <p className="hero-description-new">
                All-in-one software solution for inventory management, billing, customer relations, and more. 
                Streamline your operations and grow your business with our comprehensive management platform.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">1000+</div>
                  <div className="stat-label">Businesses Trust Us</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">24/7</div>
                  <div className="stat-label">Support Available</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">99.9%</div>
                  <div className="stat-label">Uptime Guarantee</div>
                </div>
              </div>
              <div className="hero-actions-new">
                <Link to="/trial" className="btn-primary-new">
                  Start Free Trial
                </Link>
              </div>
            </div>
            <div className="hero-visual-new">
              <div className="desktop-frame">
                <div className="desktop-screen">
                  <div className="desktop-screen-content">
                    <div className="desktop-top-bar">
                      <div className="desktop-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                      <div className="desktop-url-bar">
                        <span className="url-text">dragdrop.com/dashboard</span>
                      </div>
                    </div>
                    <div className="desktop-video-container">
                      <video 
                        src={manageVideo} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="hero-video"
                        aria-label="Business Management Software Demo"
                      />
                    </div>
                  </div>
                </div>
                <div className="desktop-base"></div>
              </div>
              <div className="hero-video-caption">
                <p className="caption-text">
                  <span className="caption-icon">✨</span>
                  Experience seamless business management with our intuitive dashboard
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container-new">
            <div className="section-header-new">
              <span className="section-badge">Why Choose Us</span>
              <h2>Everything You Need to Run Your Business</h2>
              <p>Comprehensive software solutions designed for modern businesses</p>
            </div>
            <div className="features-grid">
              {FEATURES.map((feature, index) => (
                <div key={feature.title} className="feature-card" style={{ '--delay': `${index * 0.1}s` }}>
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">{feature.icon}</div>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Software Solutions Showcase */}
        <section className="solutions-showcase">
          <div className="container-new">
            <div className="showcase-header">
              <span className="section-badge">Our Solutions</span>
              <h2>Complete Software Suite for Your Business</h2>
              <p>All the tools you need to manage inventory, billing, customers, and more</p>
            </div>
            <div className="solutions-grid">
              {SOFTWARE_SOLUTIONS.map((solution, index) => (
                <div 
                  key={solution.name} 
                  className="solution-card" 
                  style={{ '--accent': solution.color, '--delay': `${index * 0.05}s` }}
                >
                  <div className="solution-card-header">
                    <div className="solution-icon-wrapper" style={{ backgroundColor: `${solution.color}15` }}>
                      <span className="solution-icon" style={{ color: solution.color }}>
                        {solution.icon}
                      </span>
                    </div>
                    <div className="solution-badge" style={{ backgroundColor: `${solution.color}10`, color: solution.color }}>
                      {solution.name}
                    </div>
                  </div>
                  <div className="solution-card-body">
                    <h4>{solution.name}</h4>
                    <p>{solution.description}</p>
                  </div>
                  <div className="solution-card-footer">
                    <span className="solution-link">Explore feature →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section-new">
          <div className="container-new">
            <div className="cta-content-new">
              <h2>Ready to Transform Your Business?</h2>
              <p>Join thousands of businesses using our software solutions</p>
              <div className="cta-buttons">
                <Link to="/trial" className="btn-cta-primary">
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
