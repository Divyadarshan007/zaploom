import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();

    useEffect(() => {
        // Initialize ClassyNav
        if (window.$ && window.$.fn.classyNav) {
            window.$('#uzaNav').classyNav();
        }
    }, []);

    // Helper to check if a link is active
    const isActive = (path) => location.pathname === path ? 'current-item' : '';

    return (
        <header className="header-area">
            {/* Main Header Start */}
            <div className="main-header-area">
                <div className="classy-nav-container breakpoint-off">
                    {/* Classy Menu */}
                    <div className="container">
                        <nav className="classy-navbar justify-content-between" id="uzaNav">
                            {/* Logo */}
                            <Link className="nav-brand text-blue-500" to="/"><img src="/public/assets/img/zaploom-logo.png" width="100px" alt="" /></Link>
                            {/* Navbar Toggler */}
                            <div className="classy-navbar-toggler">
                                <span className="navbarToggler"><span /><span /><span /></span>
                            </div>
                            {/* Menu */}
                            <div className="classy-menu">
                                {/* Menu Close Button */}
                                <div className="classycloseIcon">
                                    <div className="cross-wrap"><span className="top" /><span className="bottom" /></div>
                                </div>
                                {/* Nav Start */}
                                <div className="classynav">
                                    <ul id="nav">
                                        <li className={isActive('/')}><Link to="/">Home</Link></li>
                                        <li className={isActive('/about')}><Link to="/about">About</Link></li>
                                        <li className={isActive('/services')}><Link to="/services">services</Link></li>
                                        <li className={isActive('/portfolio')}><Link to="/portfolio">portfolio</Link></li>
                                        <li className={isActive('/blog')}><Link to="/blog">blog</Link></li>
                                        <li className={isActive('/testimonials')}><Link to="/testimonials">Testimonials</Link></li>
                                        <li className={isActive('/contact')}><Link to="/contact">Contact</Link></li>
                                    </ul>
                                </div>
                                {/* Nav End */}
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
