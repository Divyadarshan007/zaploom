import React from 'react';
import { Link } from 'react-router-dom';

const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    if (isNaN(d.getTime())) return date;
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
};

const BlogCard = ({ blog }) => {
    const dateStr = typeof blog.date === 'object' && blog.date !== null && blog.date.day
        ? `${blog.date.day} ${blog.date.month}, ${blog.date.year}`
        : formatDate(blog.date);

    return (
        <div className="uza-blog-card h-100 mb-50">
            {/* Post Thumbnail */}
            <div className="blog-thumbnail">
                <Link to={blog.link}>
                    <img
                        src={blog.image}
                        alt={blog.title}
                    />
                </Link>
            </div>
            {/* Post Content */}
            <div className="blog-content">
                <span className="blog-date">
                    {dateStr}
                </span>
                <Link to={blog.link} className="blog-title">
                    <h4>{blog.title}</h4>
                </Link>
                <p className="blog-excerpt">
                    {blog.excerpt}
                </p>
                <Link to={blog.link} className="read-more-btn">
                    Read More <i className="fa fa-angle-right" />
                </Link>
            </div>
        </div>
    );
};

export default BlogCard;
