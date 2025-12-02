import { Link } from "react-router-dom"


const BlogCard = ({blog}) => {

    const {id, title, summary, content, author, image, date, category} = blog
  return (
    <div className="blog-card">
        <img src={image} alt={title} title={title} className="blog-card-image"/>
        <div className="blog-card-content">
        <span className="blog-card-category">{category}</span>
        <h2>{title}</h2>
        <p>{summary}</p>
        <div className="blog-card-meta">
            <span>✍️ {author}</span>
            <span>📅 {date}</span>
        </div>
        <Link to={`/blog/${id}`} className="read-more">Devamını Oku</Link>

        </div>


    </div>
  )
}

export default BlogCard