import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

const Home = () => {
  return (
    <div className="home">
      <header className="home-header">
        <h1>React Blog App</h1>
        <p>React hakkındaki yazılarımızı burada bulabilirsiniz.</p>
      </header>
      <section className="blog-grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </section>
    </div>
  );
};

export default Home;
