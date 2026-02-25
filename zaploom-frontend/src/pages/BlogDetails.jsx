import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogsAPI, getImageUrl } from '../services/api';
import BlogCard from '../components/features/BlogCard';


const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    blogsAPI.getBySlug(slug)
      .then(res => {
        // res is already r.data from axios, backend returns { success, message, data: blog }
        const blogData = res.data || res;
        setBlog(blogData);
        return blogsAPI.getAll({ limit: 5 });
      })
      .then(res => {
        // res.data is { blogs: [...], ...pagination }
        const allBlogs = res.data?.blogs || res.blogs || res.data || [];
        const filtered = Array.isArray(allBlogs)
          ? allBlogs
            .filter(b => b.slug !== slug)
            .slice(0, 3)
            .map(b => ({
              ...b,
              id: b._id,
              link: `/blog/${b.slug}`,
              excerpt: b.excerpt || b.description || '',
              image: getImageUrl(b.featuredImage || b.image) || '/assets/img/bg-img/7.jpg',
              date: b.publishedAt || b.createdAt,
            }))
          : [];
        setRelatedBlogs(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching blog details:', err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return null;
  if (!blog) return (
    <div className="text-center py-5" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      <h2>Blog post not found</h2>
      <Link to="/blog" className="btn uza-btn mt-3">Back to Blog</Link>
    </div>
  );

  const publishDate = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const DEFAULT_BLOG_IMG = '/assets/img/bg-img/7.jpg';
  const featuredImg = getImageUrl(blog.featuredImage || blog.image) || DEFAULT_BLOG_IMG;

  // author may be a populated object { name, email } or a plain string
  const authorName = blog.author
    ? (typeof blog.author === 'object' ? blog.author.name : blog.author)
    : null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-area">
        <div className="container h-100">
          <div className="row h-100 align-items-end">
            <div className="col-12">
              <div className="breadcumb--con">
                <h2 className="title">Blog Details</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/"><i className="fa fa-home" /> Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/blog">Blog</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">{blog.title}</li>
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

      {/* Blog Details */}
      <section className="blog-details-area section-padding-80">
        <div className="container">
          <div className="row justify-content-center">

            {/* Main Content */}
            <div className="col-12 col-lg-8">
              <div className="blog-details-content">

                {/* Published Date and Category Above Title */}
                <div className="text-center mb-2">
                  <span className="text-primary" style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>
                    {publishDate}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-center mb-4" style={{ fontWeight: 700, lineHeight: 1.3 }}>{blog.title}</h1>

                {/* Featured Image */}
                <div className="blog-featured-img mb-5 text-center" style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', maxWidth: '800px', margin: '0 auto' }}>
                  <img
                    src={featuredImg}
                    alt={blog.title}
                    className="img-fluid"
                    style={{ maxHeight: '400px', objectFit: 'cover', display: 'block', margin: '0 auto', width: 'auto' }}
                    onError={(e) => { e.target.src = DEFAULT_BLOG_IMG; }}
                  />
                </div>

                {/* Meta Info Below Image */}
                <div className="d-flex flex-wrap align-items-center justify-content-center mb-4" style={{ gap: '16px' }}>
                  <span className="badge badge-primary px-3 py-2" style={{ fontSize: '0.78rem', fontWeight: 600, borderRadius: '20px' }}>
                    {blog.category || 'General'}
                  </span>
                  {authorName && (
                    <span className="text-muted" style={{ fontSize: '0.88rem' }}>
                      <i className="fa fa-user mr-1" /> {authorName}
                    </span>
                  )}
                  {blog.readTime && (
                    <span className="text-muted" style={{ fontSize: '0.88rem' }}>
                      <i className="fa fa-clock-o mr-1" /> {blog.readTime}
                    </span>
                  )}
                </div>

                {/* Excerpt / Subtitle */}
                {(blog.excerpt || blog.description) && (
                  <p className="lead mb-5" style={{ color: '#555', fontSize: '1.1rem', fontStyle: 'italic', borderLeft: '4px solid #007bff', paddingLeft: '16px' }}>
                    {blog.excerpt || blog.description}
                  </p>
                )}

                {/* Full Content */}
                <div
                  className="blog-full-content mb-5"
                  style={{ fontSize: '1rem', lineHeight: 1.9, color: '#444' }}
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="d-flex flex-wrap mb-4" style={{ gap: '8px' }}>
                    {blog.tags.map((tag, i) => (
                      <span key={i} className="badge badge-light px-3 py-2" style={{ borderRadius: '20px', border: '1px solid #dee2e6', fontWeight: 500 }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Share */}
                <div className="d-flex align-items-center justify-content-between flex-wrap mb-5 pt-4 border-top" style={{ gap: '12px' }}>
                  <div className="post-categories d-flex flex-wrap" style={{ gap: '8px' }}>
                    <span className="badge badge-secondary px-3 py-2" style={{ borderRadius: '20px', fontWeight: 500 }}>
                      #{blog.category || 'General'}
                    </span>
                  </div>
                  <div className="uza-post-share d-flex align-items-center" style={{ gap: '10px' }}>
                    <h6 className="mb-0 mr-2" style={{ fontWeight: 600 }}>Share:</h6>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
                      target="_blank" rel="noreferrer"
                      style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#1877f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px' }}>
                      <i className="fa fa-facebook" aria-hidden="true" />
                    </a>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(blog.title)}`}
                      target="_blank" rel="noreferrer"
                      style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#1da1f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px' }}>
                      <i className="fa fa-twitter" aria-hidden="true" />
                    </a>
                    <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(blog.title)}`}
                      target="_blank" rel="noreferrer"
                      style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#0a66c2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px' }}>
                      <i className="fa fa-linkedin" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="d-flex align-items-center justify-content-between mb-5">
                  <Link to="/blog" className="btn uza-btn btn-3">
                    <i className="fa fa-angle-left mr-2" /> Back to Blog
                  </Link>
                  <Link to="/contact" className="btn uza-btn">
                    Contact Us
                  </Link>
                </div>

              </div>
            </div>

            {/* Sidebar */}
            <div className="col-12 col-lg-4">
              <div className="sidebar-area">
                {/* About Author */}
                {authorName && (
                  <div className="sidebar-widget mb-4 p-4" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                    <h5 className="mb-3" style={{ fontWeight: 700, color: '#333' }}>
                      <i className="fa fa-user-circle mr-2 text-primary" />About Author
                    </h5>
                    <p style={{ color: '#666', marginBottom: 0, fontSize: '0.95rem' }}>{authorName}</p>
                  </div>
                )}

                {/* Category */}
                <div className="sidebar-widget mb-4 p-4" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <h5 className="mb-3" style={{ fontWeight: 700, color: '#333' }}>Category</h5>
                  <span style={{
                    display: 'inline-block',
                    background: '#eef2ff',
                    color: '#4f46e5',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    border: '1px solid #e0e7ff'
                  }}>
                    {blog.category || 'General'}
                  </span>
                </div>

                {/* Published Date */}
                <div className="sidebar-widget mb-4 p-4" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <h5 className="mb-3" style={{ fontWeight: 700, color: '#333' }}>Published On</h5>
                  <p style={{ color: '#666', marginBottom: 0, fontSize: '0.95rem' }}>
                    <i className="fa fa-calendar mr-2 text-primary" />
                    {publishDate}
                  </p>
                </div>

                {/* Related Posts in Sidebar */}
                {relatedBlogs.length > 0 && (
                  <div className="sidebar-widget p-4" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                    <h5 className="mb-4" style={{ fontWeight: 700, color: '#333' }}>Related Posts</h5>
                    {relatedBlogs.map(item => (
                      <div key={item.id} className="d-flex mb-3 pb-3 border-bottom last-child-no-border" style={{ gap: '12px', alignItems: 'flex-start' }}>
                        <Link to={item.link} style={{ flexShrink: 0 }}>
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: '70px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                            onError={(e) => { e.target.src = '/assets/img/bg-img/7.jpg'; }}
                          />
                        </Link>
                        <div>
                          <Link to={item.link} className="related-post-link" style={{ fontWeight: 600, fontSize: '0.9rem', color: '#333', display: 'block', lineHeight: 1.4 }}>
                            {item.title}
                          </Link>
                          <small className="text-muted">
                            {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>


    </>
  );
};

export default BlogDetails;
