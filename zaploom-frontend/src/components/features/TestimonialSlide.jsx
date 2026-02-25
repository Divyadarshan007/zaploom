import React from 'react';

const TestimonialSlide = ({ testimonial }) => {
    const { name, role, content, mediaUrl } = testimonial;

    return (
        <div className="single-testimonial-slide d-flex align-items-center">
            {/* Testimonial Thumbnail */}
            <div className="testimonial-thumbnail">
                <img src={mediaUrl} alt={name} />
            </div>
            {/* Testimonial Content */}
            <div className="testimonial-content">
                <h4>“{content}”</h4>
                {/* Ratings */}
                <div className="ratings">
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                </div>
                {/* Author Info */}
                <div className="author-info">
                    <h5>{name} <span>- {role}</span></h5>
                </div>
            </div>
        </div>
    );
};

export default TestimonialSlide;
