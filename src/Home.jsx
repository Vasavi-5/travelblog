import React from 'react';
import BlogPost from './BlogPost';
import posts from './posts';

const Home = () => {
  return (
    <main className="posts-container">
      {posts.map(post => (
        <BlogPost key={post.id} post={post} />
      ))}
    </main>
  );
};

export default Home;