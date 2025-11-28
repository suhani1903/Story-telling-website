import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { assets, blog_data, comments_data } from "../assets/assets";
import Moment from "moment";
import { ArrowLeft } from "lucide-react";
import Footer from "../components/Footer";

const Blog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({ name: "", content: "" });
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    const blog = blog_data.find((item) => item._id === id);
    setData(blog || null);
    setComments(comments_data);
  }, [id]);

  // ✅ Add Comment Handler
  const addComment = (e) => {
    e.preventDefault();
    if (!newComment.name || !newComment.content) return;

    const newEntry = {
      name: newComment.name,
      content: newComment.content,
      createdAt: new Date(),
    };

    setComments([newEntry, ...comments]);
    setNewComment({ name: "", content: "" });
  };

  // ✅ Toggle Comments
  const toggleComments = () => {
    if (visibleCount === 2) {
      setVisibleCount(comments.length);
    } else {
      setVisibleCount(2);
    }
  };

  // ✅ Social Share Functions
  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(data?.title || "Check out this story!");
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank"
    );
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="relative">
      <Navbar />

      {/* Back button */}
      <button
        onClick={() => navigate("/categories")}
        className="fixed top-40 left-8 z-50 w-9 h-9 rounded-full flex items-center justify-center shadow-md 
                   bg-white/95 text-primary transition-colors duration-300
                   hover:bg-primary hover:text-white"
      >
        <ArrowLeft size={18} />
      </button>

      {/* Header section */}
      <div className="text-center mt-20 text-gray-600 px-4">
        <p className="text-primary py-4 font-medium">
          Published on {Moment(data.createdAt).format("MMMM Do YYYY")}
        </p>
        <h1 className="text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800 mb-10">
          {data.title}
        </h1>
        <p className="inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary">
          {data.author}
        </p>
      </div>

      {/* Blog content */}
      <div className="mx-5 max-w-5xl md:mx-auto my-10 mt-6 flex flex-col items-center text-center">
        {/* Centered & smaller image */}
        <img
          src={data.image}
          alt={data.title}
          className="rounded-2xl mb-6 w-full max-w-2xl object-cover"
        />

        {/* Centered description */}
        <div
          className="prose prose-lg text-gray-700 text-left md:text-center max-w-2xl mx-auto rich-text"
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>

        {/* Comment section */}
        <div className="mt-16 mb-10 max-w-3xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-primary">Comments</h2>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {comments.length}
            </span>
          </div>

          {/* Comments list */}
          <div className="flex flex-col gap-5">
            {comments.slice(0, visibleCount).map((item, index) => (
              <div
                key={index}
                className="bg-transparent border border-gray-400 rounded-2xl p-14
                           text-gray-800 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={assets.user_icon}
                    alt="user"
                    className="w-7 h-7 rounded-full border border-gray-300"
                  />
                  <p className="font-medium text-primary">{item.name}</p>
                </div>
                <p className="text-base leading-relaxed ml-11 text-primary">
                  {item.content.length > 120
                    ? item.content.slice(0, 120) + "..."
                    : item.content}
                </p>
                <p className="mt-3 ml-11 text-xs text-gray-600">
                  {Moment(item.createdAt).fromNow()}
                </p>
              </div>
            ))}
          </div>

          {/* Show More / Show Less button */}
          {comments.length > 2 && (
            <div className="text-center mt-6">
              <button
                onClick={toggleComments}
                className="px-5 py-2 rounded-full bg-primary text-white text-sm font-medium 
                           hover:scale-105 hover:shadow-md transition-all"
              >
                {visibleCount === 2 ? "Show More" : "Show Less"}
              </button>
            </div>
          )}
        </div>

        {/* Add comment section */}
        <div className="max-w-3xl mx-auto px-4 mt-16 w-full">
          <p className="font-semibold mb-4 text-primary text-xl text-left">
            Add your comment
          </p>

          <form onSubmit={addComment} className="flex flex-col gap-5 w-full">
            <input
              type="text"
              placeholder="Your Name"
              value={newComment.name}
              onChange={(e) =>
                setNewComment({ ...newComment, name: e.target.value })
              }
              required
              className="w-full p-3 rounded-lg border border-gray-400 bg-transparent 
                         text-gray-900 placeholder-gray-500 outline-none
                         focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />

            <textarea
              placeholder="Share your thoughts like a story..."
              value={newComment.content}
              onChange={(e) =>
                setNewComment({ ...newComment, content: e.target.value })
              }
              required
              className="w-full h-32 p-3 rounded-lg border border-gray-400 bg-transparent
                         text-gray-900 placeholder-gray-500 outline-none leading-relaxed
                         focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
            />

            <button
              type="submit"
              className="self-start bg-primary text-white rounded-lg py-2 px-6 font-medium
                         hover:scale-105 hover:shadow-md transition-all cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Social media share section */}
        <div className="my-20 max-w-3xl mx-auto text-center">
          <p className="font-semibold text-lg text-gray-800 mb-6">
            Share this story on social media
          </p>

          <div className="flex justify-center gap-6">
            <img
              src={assets.facebook_icon}
              alt="Share on Facebook"
              onClick={shareOnFacebook}
              className="w-12 h-12 cursor-pointer hover:scale-110 transition-transform"
            />
            <img
              src={assets.twitter_icon}
              alt="Share on Twitter"
              onClick={shareOnTwitter}
              className="w-12 h-12 cursor-pointer hover:scale-110 transition-transform"
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
