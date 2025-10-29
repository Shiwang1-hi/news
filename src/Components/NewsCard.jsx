import React from "react";

const NewsCard = ({ article }) => {
  // fallback image if no image from API
  const fallbackImage = "https://via.placeholder.com/400x200?text=No+Image+Available";

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={article.image || fallbackImage}
          alt={article.title}
          className="card-img-top"
          onError={(e) => (e.target.src = fallbackImage)} // fallback if broken
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{article.title}</h5>
          <p className="card-text text-muted" style={{ flexGrow: 1 }}>
            {article.description || "No description available."}
          </p>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-auto"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
