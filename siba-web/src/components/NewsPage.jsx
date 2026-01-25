import React, { useState, useEffect } from "react";
import API_BASE_URL from "../api";

const NewsPage = ({ onNavigate }) => {
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/news`);
      const data = await res.json();
      setAllNews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const latestNews = allNews.slice(0, 5); // Sidebar latest news

  return (
    <div className="bg-[#fcfaf7] min-h-screen pt-28 pb-16 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <span
            onClick={() => onNavigate && onNavigate("home")}
            className="cursor-pointer hover:text-red-600"
          >
            Trang chủ
          </span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-bold">Tin tức & Sự kiện</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cột trái: Danh sách tin */}
          <div className="lg:w-3/4">
            <h1 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tight">
              Tin tức & Sự kiện
            </h1>

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allNews.map((news) => (
                  <div
                    key={news._id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img
                        src={news.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                        alt={news.title}
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-red-600 transition-colors cursor-pointer text-lg">
                        {news.title}
                      </h3>
                      <p className="text-gray-500 text-sm line-clamp-3 mb-4 flex-1">
                        {news.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                        <span className="text-gray-400 text-xs flex items-center">
                          <i className="far fa-calendar-alt mr-2" />
                          {new Date(news.createdAt).toLocaleDateString("vi-VN")}
                        </span>
                        <button className="text-orange-500 text-xs font-bold px-3 py-1.5 rounded hover:bg-orange-50 transition border border-transparent hover:border-orange-200">
                          Xem chi tiết{" "}
                          <i className="fas fa-arrow-right ml-1"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {allNews.length === 0 && (
                  <div className="col-span-full py-20 text-center text-gray-400">
                    <i className="far fa-newspaper text-5xl mb-4"></i>
                    <p>Chưa có tin tức nào.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cột phải: Sidebar tin nổi bật */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-32">
              <h2 className="font-bold text-gray-900 mb-6 border-b-2 border-red-100 pb-2 uppercase text-sm tracking-wider flex items-center gap-2">
                <i className="fas fa-bolt text-red-500"></i> Mới nhất
              </h2>
              <div className="space-y-6">
                {latestNews.map((news) => (
                  <div
                    key={news._id}
                    className="flex gap-4 group cursor-pointer items-start"
                  >
                    <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={news.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        alt={news.title}
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 line-clamp-2 group-hover:text-red-600 transition mb-1 leading-snug">
                        {news.title}
                      </h4>
                      <span className="text-xs text-gray-400 block">
                        {new Date(news.createdAt).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
