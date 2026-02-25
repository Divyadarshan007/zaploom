import { useEffect, useState } from 'react';
import { portfolioAPI, getImageUrl } from '../services/api';
import ProjectCard from '../components/features/ProjectCard';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    portfolioAPI.getAll()
      .then((res) => {
        const data = res.data?.portfolios || res.data || [];
        if (Array.isArray(data) && data.length > 0) {
          // Map API fields to match the existing ProjectCard component expectations
          const mapped = data.map((p) => ({
            link: `/portfolio/${p._id}`,
            title: p.title,
            subtitle: p.subtitle,
            summary: p.summary,
            points: p.points || [],
            image: getImageUrl(p.image),
            playStoreLink: p.playStoreLink || '#',
            appStoreLink: p.appStoreLink || '#',
            readMoreLink: p.readMoreLink || '#',
            websiteLink: p.websiteLink || '#',
          }));
          setProjects(mapped);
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
                <h2 className="title">Portfolio</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="#"><i className="fa fa-home" /> Home</a></li>
                    <li className="breadcrumb-item active" aria-current="page">Portfolio</li>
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

      {/* ****** Portfolio Area Start ****** */}
      <section className="uza-portfolio-area section-padding-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>
        <div className="border-line" />
      </section>
      {/* ****** Portfolio Area End ****** */}
    </>
  );
};

export default Portfolio;
