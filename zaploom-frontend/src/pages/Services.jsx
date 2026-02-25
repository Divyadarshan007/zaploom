import { useEffect, useState } from 'react';
import { servicesAPI } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    servicesAPI.getAll()
      .then((res) => {
        const data = res.data?.services || res.data || [];
        if (Array.isArray(data) && data.length > 0) setServices(data);
      })
      .catch(() => { /* keep fallback data */ });

    if (window.$ && window.$.fn.owlCarousel) {
      window.$('.testimonial-slides').owlCarousel({
        items: 1,
        margin: 0,
        loop: true,
        autoplay: true,
        smartSpeed: 1500
      });
    }
  }, []);

  return (
    <>
      {/* ***** Breadcrumb Area Start ***** */}
      <div className="breadcrumb-area">
        <div className="container h-100">
          <div className="row h-100 align-items-end">
            <div className="col-12">
              <div className="breadcumb--con">
                <h2 className="title">Services</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="#"><i className="fa fa-home" /> Home</a></li>
                    <li className="breadcrumb-item active" aria-current="page">Services</li>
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

      {/* ***** Services Area Start ***** */}
      <section className="uza-services-area section-padding-80-0">
        <div className="container">
          <div className="row">
            {services.map((service) => {
              // Fallback icons based on title if no icon is provided
              const getServiceIcon = (title, icon) => {
                if (icon) return icon;
                const t = title.toLowerCase();
                if (t.includes('web')) return 'fa fa-laptop';
                if (t.includes('mobile') || t.includes('app')) return 'fa fa-mobile';
                if (t.includes('design') || t.includes('ui') || t.includes('ux')) return 'fa fa-paint-brush';
                if (t.includes('cloud') || t.includes('devops')) return 'fa fa-cloud';
                if (t.includes('seo') || t.includes('marketing')) return 'fa fa-line-chart';
                return 'fa fa-cog'; // Default fallback
              };

              return (
                <div key={service._id} className="col-12 col-sm-6 col-lg-4">
                  <div className="single-service-area mb-80">
                    <div className="service-icon">
                      <i className={getServiceIcon(service.title, service.icon)} />
                    </div>
                    <h5>{service.title}</h5>
                    <p>{service.shortDescription || service.description?.replace(/<[^>]*>?/gm, '')}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ***** Services Area End ***** */}

      {/* ***** CTA, Testimonial & CFA Area Start ***** */}
      <section className="cta-testimonial-cfa-area">
        <div className="cta-testimonial-cfa-bg-curve">
          <img src="/assets/img/core-img/curve-6.png" alt="" />
        </div>
        <div className="container">
          <div className="border-bottom" />
        </div>
        {/* ***** CTA Area Start ***** */}
        <div className="uza-cta-area section-padding-80-0">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-12 col-lg-8">
                <div className="cta-content mb-80">
                  <h2>Interested in working with us?</h2>
                  <h6>Hit the button below or give us a call!</h6>
                </div>
              </div>
              <div className="col-12 col-lg-4">
                <div className="cta-content mb-80">
                  <div className="call-now-btn">
                    <a href="tel:+911234567890" className="btn uza-btn btn-2 ms-auto">
                      Contact us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ***** CTA Area End ***** */}
      </section>

    </>
  );
};

export default Services;

