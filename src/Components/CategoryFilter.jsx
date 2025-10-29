import React from "react";

const categories = ["general", "technology", "business", "sports", "entertainment", "health", "science"];

const CategoryFilter = ({ onSelect }) => {
  return (
    <div className="d-flex flex-wrap justify-content-center my-3 gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          className="btn btn-outline-secondary"
          onClick={() => onSelect(cat)}
        >
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
