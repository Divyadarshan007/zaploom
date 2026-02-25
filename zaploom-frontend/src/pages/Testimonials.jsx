import React, { useEffect, useState } from 'react';
import { testimonialsAPI, getImageUrl } from '../services/api';
import TestimonialCard from '../components/features/TestimonialCard';

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        window.scrollTo(0, 0);
        testimonialsAPI.getAll()
            .then((res) => {
                const data = res.data?.testimonials || res.data || [];
                if (Array.isArray(data) && data.length > 0) {
                    // Map API fields to match the existing TestimonialCard component expectations
                    const mapped = data.map((t) => ({
                        id: t._id,
                        name: t.name,
                        role: t.designation || t.company || '',
                        content: t.content,
                        mediaType: t.mediaType || 'image',
                        mediaUrl: getImageUrl(t.image || t.video) || '/assets/img/bg-img/7.jpg',
                    }));
                    setTestimonials(mapped);
                }
            })
            .catch(() => { /* keep static data */ });
    }, []);

    return (
        <>
            {/* ***** Breadcrumb Area Start ***** */}
            <div className="breadcrumb-area">
                <div className="container h-100">
                    <div className="row h-100 align-items-end">
                        <div className="col-12">
                            <div className="breadcumb--con">
                                <h2 className="title">Testimonials</h2>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><a href="/"><i className="fa fa-home" /> Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Testimonials</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Background Curve */}
                <div className="breadcrumb-bg-curve">
                    <img src="/assets/img/core-img/curve-5.png" alt="" />
                </div>
            </div>
            {/* ***** Breadcrumb Area End ***** */}

            <div className="uza-testimonials-page section-padding-80">
                <div className="container">
                    <div className="row">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-50">
                                <TestimonialCard testimonial={testimonial} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Testimonials;

