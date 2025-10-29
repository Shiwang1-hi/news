import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import NewsCard from "./Components/NewsCard";
import CategoryFilter from "./Components/CategoryFilter";
import axios from "axios";

// ✅ Your GNews API key
const API_KEY = "8d461105c073920a2531fdcb94fb564a";

// ✅ Proxy URL to bypass CORS on Netlify/Vercel
const PROXY = "https://api.allorigins.win/get?url=";

const App = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);

  const fetchNews = async (query = "") => {
    setLoading(true);
    try {
      // Build target GNews API URL
      const targetUrl = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=in&q=${query}&apikey=${API_KEY}`;

      // Fetch via proxy (works on Netlify, Vercel, localhost)
      const res = await axios.get(PROXY + encodeURIComponent(targetUrl));
      const data = JSON.parse(res.data.contents); // extract JSON from proxy

      setArticles(data.articles || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  return (
    <div>
      <Navbar onSearch={fetchNews} />
      <CategoryFilter onSelect={(cat) => setCategory(cat)} />

      <div className="container my-4">
        {loading ? (
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p>Loading News...</p>
          </div>
        ) : (
          <div className="row">
            {articles.length > 0 ? (
              articles.map((article, index) => (
                <NewsCard key={index} article={article} />
              ))
            ) : (
              <p className="text-center">No news found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
