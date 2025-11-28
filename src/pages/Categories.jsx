import React, { useState, useEffect, useMemo } from "react";
import { blogCategories, blog_data } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Menu, X } from "lucide-react";
import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";

const Categories = () => {
  const navigate = useNavigate();

  // Remove duplicate categories
  const uniqueCategories = useMemo(
    () =>
      Array.from(
        new Set((blogCategories || []).map((c) => (c ? c.toString().trim() : c)))
      ),
    [blogCategories]
  );

  const [selectedCategory, setSelectedCategory] = useState(
    uniqueCategories[0] || ""
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const handle = (e) => {
      setIsDesktop(e.matches);
      setSidebarOpen(e.matches); // keep sidebar open on desktop
    };
    setIsDesktop(mql.matches);
    setSidebarOpen(mql.matches);
    mql.addEventListener("change", handle);
    return () => mql.removeEventListener("change", handle);
  }, []);

  // Filter stories by selected category
  const filteredStories = selectedCategory
    ? blog_data.filter(
        (story) =>
          story?.category &&
          story.category.toLowerCase().trim() ===
            selectedCategory.toLowerCase().trim()
      )
    : blog_data;

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      {/* Navbar */}
      <Navbar />

      <div className="flex flex-1 relative">
        {/* Mobile toggle button */}
        <button
          onClick={() => setSidebarOpen((s) => !s)}
          className="fixed top-20 left-4 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-md bg-white/90 md:hidden"
        >
          {sidebarOpen ? (
            <X size={20} className="text-black" />
          ) : (
            <Menu size={20} className="text-black" />
          )}
        </button>

        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 h-full w-64 z-40 transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
          style={{ backgroundColor: "transparent" }}
        >
          <div className="h-full p-6 flex flex-col">
            {/* Back button */}
            <button
              onClick={() => navigate("/")}
              className="mb-14 w-8 h-8 rounded-full flex items-center justify-center shadow-md 
                         bg-white/95 text-primary transition-colors duration-300
                         hover:bg-primary hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            <h2 className="text-2xl font-bold text-primary mb-6">Categories</h2>

            <nav className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent pr-2">
              <div className="space-y-2">
                {uniqueCategories.map((item, idx) => {
                  const isSelected =
                    selectedCategory &&
                    item.toLowerCase().trim() ===
                      selectedCategory.toLowerCase().trim();
                  return (
                    <button
                      key={`${item}-${idx}`}
                      onClick={() => {
                        setSelectedCategory(item);
                        if (!isDesktop) setSidebarOpen(false); // close sidebar on mobile
                      }}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 font-medium
                        ${
                          isSelected
                            ? "bg-primary/20 text-primary"
                            : "hover:bg-black/5 text-black"
                        }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main
          className="flex-1 p-6 transition-all duration-300"
          style={{ marginLeft: isDesktop && sidebarOpen ? "16rem" : 0 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
            {selectedCategory ? `${selectedCategory} Stories` : "All Stories"}
          </h1>

          {filteredStories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStories.slice(0, 8).map((story) => (
                <div
                  key={story._id}
                  className="scale-95 hover:scale-100 transition-transform duration-300"
                >
                  <BlogCard blog={story} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
              <p className="text-2xl font-semibold text-primary text-center">
                No stories available in this category
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Categories;
