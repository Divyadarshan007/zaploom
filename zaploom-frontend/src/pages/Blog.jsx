import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogsAPI, getImageUrl } from '../services/api';
import BlogCard from '../components/features/BlogCard';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    blogsAPI.getAll()
      .then((res) => {
        const data = res.data?.blogs || res.data || [];
        if (Array.isArray(data) && data.length > 0) {
          // Map API fields to match the existing BlogCard component expectations
          const mapped = data.map((b) => ({
            id: b._id,
            link: `/blog/${b.slug}`,
            title: b.title,
            excerpt: b.excerpt || b.description || '',
            image: getImageUrl(b.featuredImage || b.image) || '/assets/img/bg-img/7.jpg',
            category: b.category || 'General',
            readTime: b.readTime || '5 min read',
            date: b.publishedAt || b.createdAt,
          }));
          setBlogs(mapped);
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
                <h2 className="title">Blog</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/"><i className="fa fa-home" /> Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Blog</li>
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

      {/* ***** Blog Area Start ***** */}
      <div className="uza-blog-area section-padding-80">
        <div className="container">
          <div className="row">
            {blogs.map(blog => (
              <div key={blog.id} className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch pb-5">
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
          <div className="row">
            <div className="col-12 text-center">
              <a href="#" className="btn uza-btn btn-3">Load More</a>
            </div>
          </div>
        </div>
      </div>
      {/* ***** Blog Area End ***** */}
      <div className="border-line" />
    </>
  );
};

export default Blog;

