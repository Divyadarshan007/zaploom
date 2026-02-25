import './Loader.css';

function Loader() {
    return (
        <div className="zaploom-loader-overlay">
            <div className="zaploom-loader-container">
                {/* Animated rings */}
                <div className="zaploom-loader-ring zaploom-ring-1"></div>
                <div className="zaploom-loader-ring zaploom-ring-2"></div>
                <div className="zaploom-loader-ring zaploom-ring-3"></div>

                {/* Center logo */}
                <div className="zaploom-loader-logo">
                    <img src="/assets/img/Zaploom-logo.png" alt="Zaploom" />
                </div>

                {/* Floating particles */}
                <div className="zaploom-particles">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            {/* Brand text */}
            <div className="zaploom-loader-text">
                <span>L</span>
                <span>o</span>
                <span>a</span>
                <span>d</span>
                <span>i</span>
                <span>n</span>
                <span>g</span>
            </div>
        </div>
    );
}

export default Loader;
