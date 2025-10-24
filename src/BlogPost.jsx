import React from 'react';

const BlogPost = ({ post }) => {
  return (
    <article className="blog-post">
      <img src={post.image} alt={post.title} className="blog-post-image" />
      <div className="blog-post-content">
        <h2>{post.title}</h2>
        <p className="post-meta">By {post.author} on {post.date}</p>
        <p>{post.content}</p>
      </div>
    </article>
  );
};

export default BlogPost;