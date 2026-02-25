import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { settingsAPI } from '../../services/api';

const Footer = () => {
    const [settings, setSettings] = useState(null);

    useEffect(() => {
        settingsAPI.get()
            .then(res => setSettings(res.data))
            .catch(() => { /* use fallback values */ });
    }, []);

    return (
        <footer className="footer-area section-padding-80-0">
            <div className="container">
                <div className="row justify-content-between">
                    {/* Single Footer Widget */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="single-footer-widget mb-80">
                            {/* Widget Title */}
                            <h4 className="widget-title">Contact Us</h4>
                            {/* Footer Content */}
                            <div className="footer-content mb-15">
                                <h3>{settings?.phone || "(+91) 8200923860"}</h3>
                                <p>{settings?.address || "406, Square One Commercial, Bhimrad-Althan Rd, Apcha Nagar, Surat, Gujarat 395017"} <br /> {settings?.email || "info@zaploom.in"}</p>
                            </div>
                            <p className="mb-0">{settings?.officeHours || "Mon - Fri: 9:00 AM - 6:00 PM"} <br />
                                Closed on Weekends</p>
                        </div>
                    </div>
                    {/* Single Footer Widget */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="single-footer-widget mb-80">
                            {/* Widget Title */}
                            <h4 className="widget-title">Quick Link</h4>
                            {/* Nav */}
                            <nav>
                                <ul className="our-link">
                                    <li><Link to="/about">About Us</Link></li>
                                    <li><Link to="/blog">Blog</Link></li>
                                    <li><Link to="/contact">Contact Us</Link></li>
                                    <li><Link to="/services">Services</Link></li>
                                    <li><Link to="/portfolio">Portfolio</Link></li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                    {/* Single Footer Widget */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="single-footer-widget mb-80">
                            {/* Widget Title */}
                            <h4 className="widget-title">Resources</h4>
                            {/* Nav */}
                            <nav>
                                <ul className="our-link">
                                    <li><a href="#">Customer Support</a></li>
                                    <li><a href="#">Privacy</a></li>
                                    <li><a href="#">Media &amp; Press</a></li>
                                    <li><Link to="/about">Our Team</Link></li>
                                    <li><Link to="/contact">Contact</Link></li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                    {/* Single Footer Widget */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <div className="single-footer-widget mb-80">
                            {/* Widget Title */}
                            <h4 className="widget-title">About Us</h4>
                            <p>We build Web, Mobile & AI solutions for startups and businesses. Fast, reliable and scalable development for your digital growth.</p>
                            {/* Copywrite Text */}
                            <div className="copywrite-text mb-30">
                                <p>© Copyright {new Date().getFullYear()} <a href="/">Zaploom</a>.</p>
                            </div>
                            {/* Social Info */}
                            <div className="footer-social-info">
                                <a href={settings?.socialLinks?.facebook || "#"} className="facebook" data-toggle="tooltip" data-placement="top" title="Facebook"><i className="fa fa-facebook" /></a>
                                <a href={settings?.socialLinks?.twitter || "#"} className="twitter" data-toggle="tooltip" data-placement="top" title="Twitter"><i className="fa fa-twitter" /></a>
                                <a href={settings?.socialLinks?.instagram || "#"} className="instagram" data-toggle="tooltip" data-placement="top" title="Instagram"><i className="fa fa-instagram" /></a>
                                <a href={settings?.socialLinks?.linkedin || "#"} className="linkedin" data-toggle="tooltip" data-placement="top" title="LinkedIn"><i className="fa fa-linkedin" /></a>
                                <a href={settings?.socialLinks?.youtube || "#"} className="youtube" data-toggle="tooltip" data-placement="top" title="YouTube"><i className="fa fa-youtube-play" /></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row" style={{ marginBottom: 30 }}>
                    <div className="col-12 text-center">
                        {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                        <p className="mb-0">
                            Copyright © All rights reserved | This template is made with <i className="fa fa-heart-o" aria-hidden="true" /> by <a href="https://colorlib.com" target="_blank">Colorlib</a>
                        </p>
                        {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
