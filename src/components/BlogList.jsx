import React, { useState } from "react";
import { blog_data, blogCategories } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ correct import
import BlogCard from "./BlogCard";

const Blog = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState("All");
  const homeCategories = blogCategories.slice(1, 5);
  const shortLabel = (name) => name.split(" ")[0];

  const handleClick = (name) => {
    if (name === "More") {
      navigate("/categories");
    } else {
      setActive(name);
    }
  };

  const activeClass = "bg-primary text-white border-primary";
  const inactiveClass =
    "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";

  return (
    <div className="w-full flex flex-col items-center mt-6">
      {/* Category buttons */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap justify-center gap-3 mb-10"  // ✅ added spacing
      >
        <button
          onClick={() => handleClick("All")}
          className={`px-4 py-1.5 rounded-full text-sm border transition ${
            active === "All" ? activeClass : inactiveClass
          }`}
        >
          All
        </button>

        {homeCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`px-4 py-1.5 rounded-full text-sm border transition ${
              active === cat ? activeClass : inactiveClass
            }`}
          >
            {shortLabel(cat)}
          </button>
        ))}

        <button
          onClick={() => handleClick("More")}
          className="px-3 py-1.5 rounded-full text-sm border border-primary text-primary hover:bg-primary/10 transition"
        >
          More
        </button>
      </motion.div>

      {/* Blog cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40"
      >
        {blog_data
          .filter((blog) =>
            active === "All" ? true : blog.category === active
          )
          .slice(0, 6) // ✅ show only 6 stories
          .map((blog) => (
            <motion.div
              key={blog._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BlogCard blog={blog} />
            </motion.div>
          ))}
      </motion.div>

      {/* View All Button */}
      <button
        onClick={() => navigate("/blogs")}
        className="px-6 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition"
      >
        View All Stories
      </button>
    </div>
  );
};

export default Blog;
