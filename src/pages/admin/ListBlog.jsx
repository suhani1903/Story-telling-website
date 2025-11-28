import React, { useState, useEffect } from 'react'
import { blog_data } from '../../assets/assets'
import BlogTableItem from '../../components/admin/BlogTableItem'

const ListBlog = () => {
  const [blogs, setBlogs] = useState([])

  const fetchBlogs = async () => {
    setBlogs(blog_data)
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-primary-50/50'>
      <h1 className='text-2xl font-semibold mb-4'>All Stories</h1>

      <div className='relative max-w-full shadow-md rounded-lg bg-white'>
        {/* Scrollable container with fixed height */}
        <div className='max-h-[600px] overflow-y-auto'>
          <table className='w-full text-sm text-gray-600 border-collapse'>
            <thead className='bg-gray-100 text-gray-700 text-xs uppercase sticky top-0 z-10'>
              <tr className='text-left'>
                <th className='px-4 py-2 w-12 align-middle'>#</th>
                <th className='px-4 py-2 min-w-[200px] align-middle'>Story Title</th>
                <th className='px-4 py-2 hidden sm:table-cell align-middle'>Date</th>
                <th className='px-4 py-2 hidden sm:table-cell align-middle'>Status</th>
                <th className='px-4 py-2 align-middle'>Action</th>
              </tr>
            </thead>
            <tbody>
              {blogs.length > 0 ? (
                blogs.map((blog, index) => (
                  <BlogTableItem
                    key={blog._id}
                    blog={blog}
                    fetchBlogs={fetchBlogs}
                    index={index + 1} // Serial number starts from 1
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className='text-center py-4 text-gray-500'>
                    No stories available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ListBlog
