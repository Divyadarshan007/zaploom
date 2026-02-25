import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesAPI, portfolioAPI, blogsAPI, testimonialsAPI, aboutAPI, settingsAPI, getImageUrl } from '../services/api';
import BlogCard from '../components/features/BlogCard';
import TestimonialCard from '../components/features/TestimonialCard';
import TestimonialSlide from '../components/features/TestimonialSlide';
import PortfolioSlide from '../components/features/PortfolioSlide';
import HomeProjectCard from '../components/features/HomeProjectCard';


function Home() {
  const [data, setData] = useState({
    services: [],
    portfolios: [],
    blogs: [],
    testimonials: [],
    about: null,
    settings: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    Promise.all([
      servicesAPI.getAll().then(res => res.data?.services || res.data || []),
      portfolioAPI.getAll().then(res => res.data?.portfolios || res.data || []),
      blogsAPI.getAll({ limit: 3 }).then(res => res.data?.blogs || res.data || []),
      testimonialsAPI.getAll().then(res => res.data?.testimonials || res.data || []),
      aboutAPI.get().then(res => res.data?.about || res.data || null),
      settingsAPI.get().then(res => res.data)
    ]).then(([services, portfolios, blogs, testimonials, about, settings]) => {
      // Filter by featured keyword for home page
      const featuredServices = services.filter(s => s.featured === true || s.showOnHomePage === true);
      const featuredPortfolios = portfolios.filter(p => p.featured === true);
      const featuredTestimonials = testimonials.filter(t => t.featured === true || t.showOnHomePage === true);

      setData({
        services: featuredServices.slice(0, 6),
        portfolios: featuredPortfolios.slice(0, 6).map(p => ({
          ...p,
          id: p._id,
          link: `/portfolio/${p._id}`,
          image: getImageUrl(p.image)
        })),
        blogs: blogs.map(b => ({
          ...b,
          id: b._id,
          link: `/blog/${b.slug}`,
          excerpt: b.excerpt || b.description || '',
          image: getImageUrl(b.featuredImage || b.image) || '/assets/img/bg-img/7.jpg',
          date: b.publishedAt || b.createdAt
        })),
        testimonials: featuredTestimonials.map(t => ({
          id: t._id,
          name: t.name,
          role: t.designation || t.company || '',
          content: t.content,
          mediaType: t.mediaType || 'image',
          mediaUrl: getImageUrl(t.image || t.video) || '/assets/img/bg-img/7.jpg',
        })),
        about,
        settings
      });
      setLoading(false);
    }).catch(err => {
      console.error('Error fetching home data:', err);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading && data.about && window.$ && window.$.fn.owlCarousel) {
      setTimeout(() => {

        if (window.$('.portfolio-sildes').length > 0) {
          const portfolioSlider = window.$('.portfolio-sildes');
          if (portfolioSlider.data('owl.carousel')) portfolioSlider.trigger('destroy.owl.carousel');
          portfolioSlider.owlCarousel({
            items: 4,
            margin: 50,
            loop: data.portfolios.length > 4,
            autoplay: true,
            smartSpeed: 1500,
            dots: true,
            responsive: {
              0: { items: 1 },
              576: { items: 2 },
              992: { items: 3 },
              1400: { items: 4 }
            }
          });
        }

        // Testimonial slider removed - showing as cards now

        if (window.$('.trusted-by-slides').length > 0) {
          const trustedSlider = window.$('.trusted-by-slides');
          if (trustedSlider.data('owl.carousel')) trustedSlider.trigger('destroy.owl.carousel');
          trustedSlider.owlCarousel({
            items: 6,
            margin: 50,
            loop: true,
            autoplay: true,
            autoplayTimeout: 0,
            smartSpeed: 8000,
            slideTransition: 'linear',
            autoplayHoverPause: false,
            dots: false,
            nav: false,
            responsive: {
              0: { items: 2 },
              480: { items: 3 },
              768: { items: 4 },
              992: { items: 6 }
            }
          });
        }
      }, 300);
    }
  }, [loading, data]);

  if (loading) return null;

  const aboutData = data.about || {};
  const heroImgUrl = getImageUrl(aboutData.heroImage) || "/assets/img/bg-img/1.png";

  const renderHeroTitle = (title) => {
    if (!title) {
      return (<span>Uza makes your <br /> biz <span>greater</span></span>);
    }
    const words = title.split(' ');
    if (words.length <= 1) return title;

    const lastWord = words.pop();
    const mainTitle = words.join(' ');

    return (
      <>
        {mainTitle} <span>{lastWord}</span>
      </>
    );
  };

  return (
    <>
      <section className="welcome-area">
        <div className="welcome-slides">
          <div className="single-welcome-slide">
            <div className="background-curve">
              <img src="/assets/img/core-img/curve-1.png" alt="" />
            </div>
            <div className="welcome-content h-100">
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-12 col-md-6">
                    <div className="welcome-text">
                      <h2>
                        {renderHeroTitle(aboutData.heroTitle)}
                      </h2>
                      <h5>
                        {aboutData.heroDescription || "We love to create \"cool\" things on Digital Platforms"}
                      </h5>
                      <Link
                        to={aboutData.heroButtonLink || "/about"}
                        className="btn uza-btn btn-2"
                      >
                        {aboutData.heroButtonText || "Start Exploring"}
                      </Link>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="welcome-thumbnail">
                      <img
                        src={heroImgUrl}
                        alt="Hero"
                        onError={(e) => { e.target.src = "/assets/img/bg-img/1.png"; }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="uza-trusted-by-area section-padding-80">
        <div className="container-fluid" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <div className="row pb-3">
            <div className="col-12">
              <div className="section-heading text-center">
                <h2>Trusted by Clients</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="trusted-by-slides owl-carousel">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="trusted-logo">
                    <img src="/assets/img/core-img/logo.png" alt={`Client ${i}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="uza-about-us-area section-padding-80">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-5">
              <div className="about-us-thumbnail mb-80">
                <img src={getImageUrl(data.about?.missionImage) || "/assets/img/bg-img/2.jpg"} alt="" />
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <div className="section-heading mb-5 pt-4">
                <h2>{data.about?.missionTitle || "Our Mission"}</h2>
                <p className="text-muted">Driving digital transformation through innovation</p>
              </div>
              <div className="about-us-content mb-80">
                <div className="about-tab-content">
                  <div className="tab-content" id="mona_modelTabContent">
                    <div className="tab-pane fade show active" id="tab-1" role="tabpanel" aria-labelledby="tab1">
                      <div className="tab-content-text">
                        <p>{data.about?.missionDescription || "To empower businesses with innovative digital solutions — from intelligent AI integrations and scalable web platforms to stunning UI/UX design and data-driven marketing strategies — enabling our clients to thrive in an ever-evolving digital landscape."}</p>
                        <Link to="/contact" className="btn uza-btn mt-30">Get In Touch</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="about-bg-pattern">
          <img src="/assets/img/core-img/curve-2.png" alt="" />
        </div>
      </section>

      <section className="uza-services-area section-padding-80-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-heading d-flex align-items-center">
                <h2>Our Services</h2>
                <Link to="/services" className="btn uza-btn btn-2 ms-auto">
                  View All Services <i className="fa fa-arrow-right ml-2" />
                </Link>
              </div>
            </div>
          </div>
          <div className="row">
            {data.services.map((service, idx) => {
              const getServiceIcon = (title, icon) => {
                if (icon) return icon;
                const t = title.toLowerCase();
                if (t.includes('ai') || t.includes('integration')) return 'fa fa-microchip';
                if (t.includes('web')) return 'fa fa-laptop';
                if (t.includes('mobile') || t.includes('app')) return 'fa fa-mobile';
                if (t.includes('design') || t.includes('ui') || t.includes('ux')) return 'fa fa-paint-brush';
                if (t.includes('cloud') || t.includes('devops')) return 'fa fa-cloud';
                if (t.includes('seo') || t.includes('marketing')) return 'fa fa-line-chart';
                return 'fa fa-cog';
              };

              return (
                <div key={idx} className="col-12 col-lg-4">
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
            {!data.services.length && (
              <p className="col-12 text-center text-muted">No featured services available.</p>
            )}
          </div>
        </div>
      </section>

      <section className="uza-portfolio-area section-padding-80">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-heading d-flex align-items-center">
                <h2>Our Portfolio</h2>
                <Link to="/portfolio" className="btn uza-btn btn-2 ms-auto">
                  View All Portfolio <i className="fa fa-arrow-right ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="portfolio-sildes owl-carousel">
              {data.portfolios.map((project) => (
                <PortfolioSlide key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
        <div className="portfolio-bg-curve">
          <img src="/assets/img/core-img/curve-3.png" alt="" />
        </div>
      </section>

      <section className="uza-testimonials-area section-padding-80-0 bg-gray">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-heading text-center">
                <h2>What Our Clients Say</h2>
                <p>We're proud to have helped these companies achieve their digital goals.</p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            {data.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="col-12 col-md-6 col-lg-4 mb-4">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
            {!data.testimonials.length && (
              <p className="text-center text-muted col-12">No featured success stories available.</p>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="border-line" />
      </div>

      <section className="uza-blog-area section-padding-80-0 pb-5">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-heading d-flex align-items-center">
                <h2>Our Latest Blogs</h2>
                <Link to="/blog" className="btn uza-btn btn-2 ms-auto">
                  View All Blogs <i className="fa fa-arrow-right ml-2" />
                </Link>
              </div>
            </div>
          </div>
          <div className="row">
            {data.blogs.map(blog => (
              <div key={blog.id} className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch">
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="border-line" />
    </>
  );
}

export default Home;
