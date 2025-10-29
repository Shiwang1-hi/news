import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import NewsCard from "./Components/NewsCard";
import CategoryFilter from "./Components/CategoryFilter";
import axios from "axios";

const API_KEY = "8d461105c073920a2531fdcb94fb564a"; // your GNews key
const BASE_URL = "https://gnews.io/api/v4/top-headlines";

const App = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);

  const fetchNews = async (query = "") => {
    setLoading(true);
    try {
      const res = await axios.get(BASE_URL, {
        params: {
          category,
          lang: "en",
          country: "in",
          q: query || undefined,
          apikey: API_KEY,
        },
      });
      setArticles(res.data.articles);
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
          <div className="text-center">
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
