import React from 'react';
import { Link } from 'react-router-dom';

const PortfolioSlide = ({ project }) => {
    return (
        <div className="single-portfolio-slide card-style-portfolio">
            <div className="portfolio-img">
                <Link to={project.link}>
                    <img src={project.image} alt={project.title} />
                </Link>
            </div>
            <div className="portfolio-content">
                <Link to={project.link}>
                    <h4>{project.title}</h4>
                </Link>
                <p>{project.summary || project.description}</p>
                <Link to={project.link} className="read-more-btn">
                    Read More <i className="fa fa-angle-right" />
                </Link>
            </div>
        </div>
    );
};

export default PortfolioSlide;
