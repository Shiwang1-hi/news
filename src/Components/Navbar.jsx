import React, { useState } from "react";

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand fw-bold text-info" href="#">
        NewsHub
      </a>
      <form className="d-flex ms-auto" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search news..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-outline-info" type="submit">
          Search
        </button>
      </form>
    </nav>
  );
};

export default Navbar;
