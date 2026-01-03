import React from 'react'
import './About.css'
import { assets } from '../../assets/assets'

const About = () => {
    return (
        <div className='about-container'>

            {/* Hero Banner */}
            <div className="about-hero">
                <h2>About Us</h2>
                <div className="about-breadcrumb">Home - About Us</div>
            </div>

            {/* Main Content */}
            <div className="about-content-section">
                <div className="about-text">
                    <h3>About Foodoo</h3>
                    <p>
                        Foodoo is your premier destination for fresh, high-quality food delivered right to your doorstep.
                        We believe that good food is the foundation of a happy life. That's why we partner with the best
                        local vendors to bring you a wide variety of delicious options, from farm-fresh salads to
                        indulgent desserts.
                    </p>
                    <p>
                        Our mission is to make dining convenient, enjoyable, and accessible for everyone.
                        Whether you're craving a quick lunch or planning a family dinner, Foodoo has you covered
                        with our diverse menu and reliable delivery service.
                    </p>
                    <p>
                        We are committed to sustainability and quality. Our vendors are carefully selected to ensure
                        that every meal you order meets our high standards of taste and hygiene.
                        Join thousands of satisfied customers who trust Foodoo for their daily meals.
                    </p>

                    <div className="about-stats">
                        <div className="stat-item">
                            <h4>0.1k</h4>
                            <p>Vendors</p>
                        </div>
                        <div className="stat-item">
                            <h4>23k</h4>
                            <p>Customers</p>
                        </div>
                        <div className="stat-item">
                            <h4>2k</h4>
                            <p>Products</p>
                        </div>
                    </div>
                </div>
                <div className="about-image">
                    <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Fresh Market" />
                </div>
            </div>

            {/* Features Grid */}
            <div className="about-features">

                <div className="feature-card">
                    <img src={assets.parcel_icon} alt="" /> {/* Using parcel as placeholder for packing */}
                    <h4>Product Packing</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                </div>

                <div className="feature-card">
                    <img src={assets.selector_icon} alt="" /> {/* Placeholder */}
                    <h4>24X7 Support</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                </div>

                <div className="feature-card">
                    <img src={assets.bag_icon} alt="" /> {/* Placeholder */}
                    <h4>Delivery in 5 Days</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                </div>

                <div className="feature-card">
                    <img src={assets.checked} alt="" />
                    <h4>Payment Secure</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                </div>

            </div>

        </div>
    )
}

export default About
