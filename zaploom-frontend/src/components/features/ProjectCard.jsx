import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, index }) => {
    return (
        <div className="uza-project-card mb-50">
            <div className={`row align-items-center ${index % 2 !== 0 ? 'flex-lg-row-reverse' : ''}`}>
                {/* Image Side */}
                <div className="col-12 col-lg-5">
                    <div className="project-thumbnail" style={{ background: '#f8f9fa', borderRadius: '12px', overflow: 'hidden', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee' }}>
                        <img src={project.image} alt={project.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                    </div>
                </div>

                {/* Content Side */}
                <div className="col-12 col-lg-7">
                    <div className="project-content">
                        <h2>{project.title}</h2>
                        <h6>{project.subtitle}</h6>
                        <p>{project.summary}</p>

                        <ul className="project-features-list">
                            {project.points.map((point, index) => (
                                <li key={index}><i className="fa fa-check" /> {point}</li>
                            ))}
                        </ul>

                        <div className="project-btn-group">
                            {project.websiteLink && (
                                <a href={project.websiteLink} className="uza-btn btn-2 btn-sm" title="Website" aria-label="Website" target="_blank" rel="noreferrer">
                                    <i className="fa fa-globe" />
                                </a>
                            )}
                            {project.playStoreLink && (
                                <a href={project.playStoreLink} className="uza-btn btn-2 btn-sm" title="Play Store" aria-label="Play Store" target="_blank" rel="noreferrer">
                                    <i className="fa fa-android" />
                                </a>
                            )}
                            {project.appStoreLink && (
                                <a href={project.appStoreLink} className="uza-btn btn-2 btn-sm" title="App Store" aria-label="App Store" target="_blank" rel="noreferrer">
                                    <i className="fa fa-apple" />
                                </a>
                            )}
                            <Link to={project.link} className="uza-btn btn-sm">
                                Read More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
