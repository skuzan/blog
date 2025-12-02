import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import blogs from "../data/blogs";

const BlogDetails = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const foundBlog = blogs.find((b) => b.id === parseInt(id));

    setTimeout(() => {
      setBlog(foundBlog);
      setLoading(false);
    }, 300);
  }, [id]);

  if (loading) {
    return (
      <div className="blog-detail-loading">
        <div className="spinner"></div>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-not-found">
        <h2>😕 Blog Bulunamadı</h2>
        <p>Aradığınız blog yazısı mevcut değil.</p>
        <p>ID: {id}</p>
        <Link to="/" className="back-button">
          ← Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-detail">
      <button className="back-button" onClick={()=>navigate(-1)}>Geri</button>
      <article>
        <img src={blog.image} alt={blog.title} />
        <h1>{blog.title}</h1>
        <div className="blog-card-meta">
          <span>✍️ {blog.author}</span>
          <span>📅 {blog.date}</span>
        </div>
        <p>{blog.content}</p>
      </article>
      <section className="other-blogs">
        <h3>📖 Diğer Yazılar</h3>
        <div className="other-blogs-list">
          {blogs
            .filter((b) => b.id !== parseInt(id))
            .slice(0, 5)
            .map((b) => (
              <Link key={b.id} to={`/blog/${b.id}`} className="other-blog-link">
                {b.title}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
