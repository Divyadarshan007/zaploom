import { useEffect, useState } from 'react';
import { aboutAPI, settingsAPI, teamAPI, getImageUrl } from '../services/api';


const About = () => {
  const [aboutData, setAboutData] = useState(null);
  const [settings, setSettings] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const socialIconStyle = {
    width: '35px',
    height: '35px',
    background: '#f8f9fa',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#444',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    textDecoration: 'none'
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    Promise.all([
      aboutAPI.get().then(res => res.data?.about || res.data || null),
      settingsAPI.get().then(res => res.data),
      teamAPI.getAll().then(res => res.data?.teamMembers || [])
    ]).then(([about, sets, team]) => {
      setAboutData(about);
      setSettings(sets);
      setTeamMembers(team);
      setLoading(false);
    }).catch(err => {
      console.error('Error fetching about data:', err);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading && window.$ && window.$.fn.owlCarousel) {
      // Re-initialize carousels after data is loaded and DOM is updated
      setTimeout(() => {
        /* Removed Team Carousel initialization to support static card structure and prevent duplication */

        window.$('.testimonial-slides').owlCarousel({
          items: 1,
          margin: 0,
          loop: true,
          autoplay: true,
          smartSpeed: 1500
        });
      }, 500);
    }
  }, [loading, teamMembers]);

  if (loading) return null;

  return (
    <>
      {/* ***** Breadcrumb Area Start ***** */}
      <div className="breadcrumb-area">
        <div className="container h-100">
          <div className="row h-100 align-items-end">
            <div className="col-12">
              <div className="breadcumb--con">
                <h2 className="title">About</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="/"><i className="fa fa-home" /> Home</a></li>
                    <li className="breadcrumb-item active" aria-current="page">About</li>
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

      {/* ***** About Us Area Start ***** */}
      <section className="uza-about-us-area section-padding-80">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-12 col-lg-6">
              <div className="about-us-thumbnail mb-80">
                <img src={getImageUrl(aboutData?.missionImage) || "/assets/img/bg-img/2.jpg"} alt="Mission" />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="section-heading mb-5">
                <h2>{aboutData?.missionTitle || "Our Mission"}</h2>
              </div>
              <div className="about-us-content mb-80">
                <div className="about-tab-content">
                  <div className="tab-content" id="mona_modelTabContent">
                    <div className="tab-pane fade show active" id="tab-1" role="tabpanel" aria-labelledby="tab1">
                      <div className="tab-content-text">
                        <p>{aboutData?.missionDescription || "To empower businesses with innovative digital solutions — from intelligent AI integrations and scalable web platforms to stunning UI/UX design and data-driven marketing strategies — enabling our clients to thrive in an ever-evolving digital landscape."}</p>
                        <ul className="mt-4 mb-4">
                          {(aboutData?.missionPoints?.length > 0
                            ? aboutData.missionPoints
                            : [
                              'Deliver cutting-edge AI-powered solutions that automate and optimize business processes.',
                              'Build robust, scalable web and mobile platforms tailored to your unique needs.',
                              'Create visually stunning UI/UX designs that captivate and convert.',
                              'Drive measurable growth through data-driven SEO and digital marketing.',
                              'Provide end-to-end custom software development for CRM, SaaS, and enterprise systems.',
                            ]
                          ).map((point, idx) => (
                            <li key={idx}><i className="fa fa-check text-primary mr-2" /> {point}</li>
                          ))}
                        </ul>
                        <a href="/contact" className="btn uza-btn mt-30">Get In Touch</a>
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
      {/* ***** About Us Area End ***** */}

      {/* ***** Cool Facts Area Start ***** */}
      <div className="uza-cf-area section-padding-80-0">
        <div className="container">
          <div className="row">
            {aboutData?.stats?.map((stat, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <div className="single-cf-area d-flex align-items-center mb-80">
                  <h2><span className="counter">{stat.value.replace(/[^0-9]/g, '')}</span>{stat.value.replace(/[0-9]/g, '')}</h2>
                  <div className="cf-text">
                    <h6>{stat.label.split(' ')[0]}<br />{stat.label.split(' ').slice(1).join(' ')}</h6>
                  </div>

                </div>
              </div>
            ))}
            {(!aboutData?.stats || aboutData.stats.length === 0) && (
              <>
                <div className="col-12 col-sm-6 col-lg-3">
                  <div className="single-cf-area d-flex align-items-center mb-80">
                    <h2><span className="counter">90</span></h2>
                    <div className="cf-text"><h6>PROJECTS<br />COMPLETED</h6></div>

                  </div>
                </div>
                <div className="col-12 col-sm-6 col-lg-3">
                  <div className="single-cf-area d-flex align-items-center mb-80">
                    <h2><span className="counter">120</span></h2>
                    <div className="cf-text"><h6>HAPPY<br />CLIENTS</h6></div>

                  </div>
                </div>
                <div className="col-12 col-sm-6 col-lg-3">
                  <div className="single-cf-area d-flex align-items-center mb-80">
                    <h2><span className="counter">50</span></h2>
                    <div className="cf-text"><h6>WEB<br />AWARDS</h6></div>

                  </div>
                </div>
                <div className="col-12 col-sm-6 col-lg-3">
                  <div className="single-cf-area d-flex align-items-center mb-80">
                    <h2><span className="counter">20</span></h2>
                    <div className="cf-text"><h6>OUR<br />EXPERTS</h6></div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {/* ***** Cool Facts Area End ***** */}

      {/* ***** Why Choose Us Area Start ***** */}
      <section className="uza-why-choose-us-area pt-4 pb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-6">
              <div className="choose-us-content mb-80">
                <div className="section-heading mb-4">
                  <h2>{aboutData?.whyChooseUsTitle || "Why Choose Us"}</h2>
                  <p>{aboutData?.whyChooseUsSubtitle || "We're Your Partner in Your Success"}</p>
                </div>
                <ul>
                  {(aboutData?.whyChooseUsPoints && aboutData.whyChooseUsPoints.length > 0
                    ? aboutData.whyChooseUsPoints
                    : [
                      'AI-Driven Innovation: Pioneering intelligent solutions using LLMs and predictive analytics.',
                      'Scalable Ecosystems: Building robust web and mobile platforms that grow with you.',
                      'Data-Driven Intelligence: Transforming complex data into actionable strategic insights.',
                      'Bespoke Software Solutions: Tailoring CRM, SaaS, and ERP systems for your needs.',
                      'Premium Design & UX: Delivering sophisticated aesthetics with seamless engagement.',
                      'Strategic Growth Partnership: Bridging the gap between engineering and growth.',
                    ]
                  ).map((point, idx) => (
                    <li key={idx}><i className="fa fa-check" aria-hidden="true" /> {point}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="choose-us-thumbnail mb-80">
                <img className="w-100" src={getImageUrl(aboutData?.whyChooseUsImage) || "/assets/img/bg-img/22.jpg"} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ***** Team Member Area Start ***** */}
      {teamMembers?.length > 0 && (
        <section className="uza-portfolio-area section-padding-80">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="section-heading text-center">
                  <h2>Team of Experts</h2>
                  <p>We stay on top of our industry by being experts in yours.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row justify-content-center">
              {teamMembers.map((member, idx) => (
                <div key={member._id || idx} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-5">
                  <div className="team-card-premium" style={{
                    background: '#fff',
                    borderRadius: '15px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid #f0f0f0'
                  }}>
                    <div className="member-img-container" style={{
                      position: 'relative',
                      overflow: 'hidden',
                      height: '320px'
                    }}>
                      <img
                        src={getImageUrl(member.image) || `/assets/img/bg-img/${18 + (idx % 4)}.jpg`}
                        alt={member.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    </div>

                    <div className="member-content-premium" style={{
                      padding: '25px 15px',
                      textAlign: 'center',
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}>
                      <h4 style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        marginBottom: '6px',
                        color: '#2b2B2b'
                      }}>{member.name}</h4>

                      <p style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6c5ce7',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '15px'
                      }}>{member.designation}</p>

                      <div className="social-links-premium" style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '10px'
                      }}>
                        {member.socialLinks?.facebook && member.socialLinks.facebook !== '#' && (
                          <a href={member.socialLinks.facebook} style={socialIconStyle}><i className="fa fa-facebook" /></a>
                        )}
                        {member.socialLinks?.twitter && member.socialLinks.twitter !== '#' && (
                          <a href={member.socialLinks.twitter} style={socialIconStyle}><i className="fa fa-twitter" /></a>
                        )}
                        {member.socialLinks?.instagram && member.socialLinks.instagram !== '#' && (
                          <a href={member.socialLinks.instagram} style={socialIconStyle}><i className="fa fa-instagram" /></a>
                        )}
                        {member.socialLinks?.linkedin && member.socialLinks.linkedin !== '#' && (
                          <a href={member.socialLinks.linkedin} style={socialIconStyle}><i className="fa fa-linkedin" /></a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ***** CTA Area Start ***** */}
      <div className="uza-cta-area">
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
                  <a href={`tel:${settings?.phone || "+911234567890"}`} className="btn uza-btn btn-2 ms-auto">
                    Contact us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-line" />
      </div>
    </>
  );
};

export default About;

