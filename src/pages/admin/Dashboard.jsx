import React, { useState, useEffect } from 'react'
import { assets, dashboard_data } from '../../assets/assets'
import BlogTableItem from '../../components/admin/BlogTableItem'

const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: []
  })

  // Fetch dashboard data
  const fetchDashboard = async () => {
    // Ensure recentBlogs includes all blogs from assets
    setDashboardData({
      blogs: dashboard_data.blogs,
      comments: dashboard_data.comments,
      drafts: dashboard_data.drafts,
      recentBlogs: dashboard_data.recentBlogs  // should contain all blogs
    })
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  return (
    <div className='flex-1 p-4 md:p-10 bg-blue-50/50'>

      {/* Dashboard Stats */}
      <div className='flex flex-wrap gap-6 mb-8'>
        {[
          { icon: assets.dashboard_icon_1, value: dashboardData.blogs, label: 'Blogs' },
          { icon: assets.dashboard_icon_2, value: dashboardData.comments, label: 'Comments' },
          { icon: assets.dashboard_icon_3, value: dashboardData.drafts, label: 'Drafts' },
        ].map((item, idx) => (
          <div 
            key={idx} 
            className='flex items-center gap-4 bg-white p-5 min-w-[200px] rounded-lg shadow hover:scale-105 transition-all cursor-pointer'
          >
            <img src={item.icon} alt={item.label} className='w-10 h-10' />
            <div className='flex flex-col'>
              <p className='text-xl font-semibold text-gray-700'>{item.value}</p>
              <p className='text-gray-400 font-medium'>{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Blogs Table */}
      <div className='mb-6'>
        <div className='flex items-center gap-2 mb-4'>
          <img src={assets.dashboard_icon_4} alt="Latest Blogs" className='w-6 h-6' />
          <p className='text-lg font-semibold text-gray-700'>Latest Stories</p>
        </div>

        <div className='relative max-w-full overflow-x-auto shadow-md rounded-lg bg-white'>
          <table className='w-full text-sm text-gray-600 border-collapse'>
            <thead className='bg-gray-100 text-gray-700 text-xs uppercase'>
              <tr className='text-left'>
                <th className='px-4 py-2 w-12 align-middle'>#</th>
                <th className='px-4 py-2 min-w-[200px] align-middle'>Story Title</th>
                <th className='px-4 py-2 hidden sm:table-cell align-middle'>Date</th>
                <th className='px-4 py-2 hidden sm:table-cell align-middle'>Status</th>
                <th className='px-4 py-2 align-middle'>Action</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentBlogs.map((blog, index) => (
                <BlogTableItem 
                  key={blog._id} 
                  blog={blog} 
                  fetchBlogs={fetchDashboard} 
                  index={index + 1}  // Serial number starts from 1
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Dashboard
