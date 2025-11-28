import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Sidebar = () => {
  return (
    <div className="flex flex-col border-r border-gray-200 min-h-screen pt-6 bg-white shadow-md">
      <NavLink
        end
        to="/admin"
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer 
          transition-all duration-200 rounded-r-full
          hover:bg-primary/5 hover:translate-x-1 
          ${isActive ? "bg-primary/10 border-r-4 border-primary font-semibold text-primary shadow-sm" : ""}`
        }
      >
        <img src={assets.home_icon} className="min-w-4 w-5" alt="home" />
        <p className="hidden md:inline-block">Dashboard</p>
      </NavLink>

      <NavLink
        end
        to="/admin/addBlog"
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer 
          transition-all duration-200 rounded-r-full
          hover:bg-primary/5 hover:translate-x-1 
          ${isActive ? "bg-primary/10 border-r-4 border-primary font-semibold text-primary shadow-sm" : ""}`
        }
      >
        <img src={assets.add_icon} className="min-w-4 w-5" alt="add blog" />
        <p className="hidden md:inline-block">Add Blogs</p>
      </NavLink>

      <NavLink
        end
        to="/admin/listBlog"
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer 
          transition-all duration-200 rounded-r-full
          hover:bg-primary/5 hover:translate-x-1 
          ${isActive ? "bg-primary/10 border-r-4 border-primary font-semibold text-primary shadow-sm" : ""}`
        }
      >
        <img src={assets.list_icon} className="min-w-4 w-5" alt="blog list" />
        <p className="hidden md:inline-block">Blog List</p>
      </NavLink>

      <NavLink
        end
        to="/admin/comments"
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer 
          transition-all duration-200 rounded-r-full
          hover:bg-primary/5 hover:translate-x-1 
          ${isActive ? "bg-primary/10 border-r-4 border-primary font-semibold text-primary shadow-sm" : ""}`
        }
      >
        <img src={assets.comment_icon} className="min-w-4 w-5" alt="comments" />
        <p className="hidden md:inline-block">Comments</p>
      </NavLink>
    </div>
  )
}

export default Sidebar
