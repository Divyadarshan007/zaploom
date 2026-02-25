import React, { useState, useRef } from 'react';

const TestimonialCard = ({ testimonial }) => {
    const { name, role, content, mediaType, mediaUrl } = testimonial;
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef(null);

    // Helper to extract YouTube ID and handle Shorts
    const getYouTubeId = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const youtubeId = getYouTubeId(mediaUrl);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    if (mediaType === 'video') {
        return (
            <div className="testimonial-card video-card" onClick={!youtubeId ? togglePlay : undefined}>
                <div className="testimonial-card-bg-container">
                    {youtubeId ? (
                        <iframe
                            className="testimonial-card-bg"
                            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0&rel=0&modestbranding=1`}
                            title={name}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <>
                            <video
                                ref={videoRef}
                                className="testimonial-card-bg"
                                src={mediaUrl}
                                loop
                                playsInline
                            />
                            <div className="testimonial-overlay"></div>
                            <div className={`testimonial-play-btn ${isPlaying ? 'playing' : ''}`}>
                                <i className={`fa ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="testimonial-card image-card">
            <div className="testimonial-card-bg-container">
                <img className="testimonial-card-bg" src={mediaUrl} alt={name} />
            </div>

            <div className="testimonial-info-content">
                <h5>{name}</h5>
                <span>{role}</span>
                <p className="testimonial-desc">{content}</p>
            </div>
        </div>
    );
};

export default TestimonialCard;
