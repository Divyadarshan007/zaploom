import React from 'react';
import { Link } from 'react-router-dom';

const HomeProjectCard = ({ project }) => {
    return (
        <div className="uza-blog-card bg-img mb-80" style={{ height: '100%' }}>
            {/* Project Image */}
            <div className="blog-thumbnail" style={{ background: '#f8f9fa', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <Link to="/portfolio" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={project.image ? project.image : "null"} alt={project.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                </Link>
            </div>
            {/* Project Content */}
            <div className="blog-content">
                <Link to="/portfolio" className="post-title">
                    {project.title}
                </Link>
                <p>{project.summary}</p>
                <Link to="/portfolio" className="read-more-btn">
                    Read More <i className="arrow_right" />
                </Link>
            </div>
        </div>
    );
};

export default HomeProjectCard;
