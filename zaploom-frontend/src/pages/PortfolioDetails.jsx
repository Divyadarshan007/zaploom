import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { portfolioAPI, getImageUrl } from '../services/api';


const PortfolioDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    portfolioAPI.getById(id)
      .then(res => {
        setProject(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching portfolio details:', err);
        setLoading(false);
      });
  }, [id]);

  const processHtmlContent = (html) => {
    if (!html) return '';
    // Fix relative image paths by prepending backend URL
    return html.replace(/src="([^"]+)"/g, (match, path) => {
      return `src="${getImageUrl(path)}"`;
    });
  };

  const formatDescription = (text) => {
    if (!text) return '';

    // Split by lines and process
    const lines = text.split('\n');
    let html = '';
    let inList = false;

    lines.forEach(line => {
      const trimmedLine = line.trim();

      // Header detection (Emoji + Text)
      const headerMatch = trimmedLine.match(/^([\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27B7]|🚀|🎯|🧩|🧪|🔧|🧱|⚙️|📈|🎓|🔁|✅)\s+(.*)/);

      if (headerMatch) {
        if (inList) {
          html += '</ul>';
          inList = false;
        }
        html += `<h4 class="mt-4 mb-3" style="color: #1a1a1a; font-weight: 700; border-left: 4px solid #4f46e5; padding-left: 15px; margin-top: 30px !important;">${trimmedLine}</h4>`;
      }
      // List items detection (checkmarks, bullets)
      else if (trimmedLine.startsWith('✅') || trimmedLine.startsWith('•') || trimmedLine.startsWith('-') || trimmedLine.match(/^[📸🧾🤖🟩🔬💯🏷️🧠📡🖼️💾🎨]/)) {
        if (!inList) {
          html += '<ul style="list-style: none; padding-left: 0; margin-bottom: 20px;">';
          inList = true;
        }
        // Remove leading icon if it's already in the list item icon (optional, keeping for now)
        html += `<li style="margin-bottom: 10px; display: flex; align-items: flex-start;">
          <span style="margin-right: 10px;">${trimmedLine.substring(0, 2)}</span>
          <span>${trimmedLine.substring(2).trim()}</span>
        </li>`;
      }
      else if (trimmedLine === '') {
        if (inList) {
          html += '</ul>';
          inList = false;
        }
        html += '<br/>';
      }
      else {
        if (inList) {
          html += '</ul>';
          inList = false;
        }
        html += `<p style="line-height: 1.8; color: #555; margin-bottom: 15px;">${trimmedLine}</p>`;
      }
    });

    if (inList) html += '</ul>';

    return html;
  };

  if (loading) return null;
  if (!project) return <div className="text-center py-5"><h2>Project not found</h2><Link to="/portfolio">Back to Portfolio</Link></div>;

  return (
    <>
      <style>{`
        .description-content {
          text-align: left;
          background: #fff;
          padding: 10px;
        }
        .description-content h4 {
          position: relative;
        }
        .description-content p {
          font-size: 16px;
        }
        .description-content li {
          font-size: 15px;
          color: #444;
        }
        .description-content img {
          max-width: 100%;
          height: auto;
          display: block;
          margin: 20px auto;
          border-radius: 8px;
        }
        .description-content figure {
          margin: 25px 0;
          display: table;
          clear: both;
        }
        .description-content figure.image-style-side {
          float: right;
          margin-left: 20px;
          max-width: 50%;
        }
        .description-content figure.image-style-align-left {
          float: left;
          margin-right: 20px;
          max-width: 50%;
        }
        .description-content figure.image-style-align-right {
          float: right;
          margin-left: 20px;
          max-width: 50%;
        }
        .description-content figure.image-style-block-align-center {
          margin-left: auto;
          margin-right: auto;
        }
        .description-content figcaption {
          display: table-caption;
          caption-side: bottom;
          background: #f8f9fa;
          color: #666;
          padding: 8px 12px;
          font-size: 0.85rem;
          text-align: center;
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
        }
        @media only screen and (max-width: 767px) {
          .description-content figure.image-style-side,
          .description-content figure.image-style-align-left,
          .description-content figure.image-style-align-right {
            float: none;
            margin: 20px auto;
            max-width: 100%;
          }
        }
      `}</style>
      <div className="breadcrumb-area">
        <div className="container h-100">
          <div className="row h-100 align-items-end">
            <div className="col-12">
              <div className="breadcumb--con">
                <h2 className="title">Portfolio Details</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/"><i className="fa fa-home" /> Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/portfolio">Portfolio</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">{project.title}</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg-curve">
          <img src="/assets/img/core-img/curve-5.png" alt="" />
        </div>
      </div>

      <section className="uza-portfolio-single-area section-padding-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="portfolio-details-text text-center mb-50">
                <h2>{project.title}</h2>
                <h6 className="text-muted">{project.category}</h6>
              </div>
            </div>
          </div>

          <div className="row justify-content-between">
            {/* Main Content Side (Image & Description) */}
            <div className="col-12 col-lg-8">
              <div className="portfolio-thumbnail mb-50 text-center" style={{ background: '#f8f9fa', borderRadius: '16px', overflow: 'hidden', border: '1px solid #eee' }}>
                <img
                  src={getImageUrl(project.image) || "/assets/img/bg-img/13.jpg"}
                  alt={project.title}
                  className="img-fluid"
                  style={{ maxHeight: '600px', objectFit: 'contain', width: 'auto', margin: '0 auto' }}
                />
              </div>

              <div className="portfolio-details-text">
                {project.description ? (
                  <div className="description-content">
                    {project.description.includes('<') && (project.description.includes('</') || project.description.includes('/>')) ? (
                      <div dangerouslySetInnerHTML={{ __html: processHtmlContent(project.description) }} />
                    ) : (
                      <div dangerouslySetInnerHTML={{ __html: processHtmlContent(formatDescription(project.description)) }} />
                    )}
                  </div>
                ) : (
                  <p>{project.summary || project.subtitle}</p>
                )}
                {project.points?.length > 0 && (
                  <ul className="mt-4">
                    {project.points.map((p, i) => (
                      <li key={i}><i className="fa fa-check text-primary mr-2" /> {p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Sidebar (Project Info Card) */}
            <div className="col-12 col-lg-4">
              <div className="sticky-sidebar" style={{ position: 'sticky', top: '120px' }}>
                <div className="portfolio-meta p-4" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <h5 className="mb-3" style={{ fontWeight: 700, color: '#333' }}>Project Info</h5>
                  <div className="meta-item mb-2">
                    <h6 className="mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>Client:</h6>
                    <p className="mb-2" style={{ fontWeight: 600, color: '#333' }}>{project.client || "Zaploom Client"}</p>
                  </div>
                  <div className="meta-item mb-3">
                    <h6 className="mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>Category:</h6>
                    <span style={{
                      display: 'inline-block',
                      background: '#eef2ff',
                      color: '#4f46e5',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      border: '1px solid #e0e7ff',
                      marginTop: '4px'
                    }}>
                      {project.category}
                    </span>
                  </div>
                  <div className="portfolio-social-info d-flex align-items-center mt-3 pt-3 border-top flex-wrap" style={{ gap: '12px' }}>
                    {project.websiteLink && (
                      <a href={project.websiteLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary" title="Website" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                        <i className="fa fa-globe" />
                      </a>
                    )}
                    {project.playStoreLink && (
                      <a href={project.playStoreLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-success" title="Play Store" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                        <i className="fa fa-android" />
                      </a>
                    )}
                    {project.appStoreLink && (
                      <a href={project.appStoreLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-info" title="App Store" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                        <i className="fa fa-apple" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="portfolio-pager mt-80 d-flex align-items-center justify-content-between">
                <Link to="/portfolio"><i className="arrow_left" /> Back to Portfolio</Link>
                <Link to="/">Back to home</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="uza-newsletter-area">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-12 col-md-6 col-lg-6">
              <div className="nl-content mb-80">
                <h2>Ready to start your project?</h2>
                <p>Contact us today to discuss how we can help your business grow.</p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-5">
              <div className="nl-form mb-80">
                <Link to="/contact" className="btn uza-btn btn-3">Contact Us Now</Link>
              </div>
            </div>
          </div>
          <div className="border-line" />
        </div>
      </section>
    </>
  );
};

export default PortfolioDetails;
