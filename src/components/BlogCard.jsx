import { Link } from "react-router-dom"

function BlogCard({ blog }) {
  return (
    <Link to={`/blogs/${blog.id}`} className="overflow-hidden rounded-lg bg-gray-800 text-white shadow-md">
    <article  dir="rtl" className="overflow-hidden rounded-lg bg-gray-800 text-white shadow-md">
     <div className="relative">
      <img
        src={blog.image}
        alt={blog.title}
        className="h-48 w-full object-cover"
      />

      <span className="absolute top-2 right-2 rounded-full bg-black px-3 py-1 text-sm text-white shadow">
        {blog.category}
      </span>
    </div>
      <div className="p-4">
        <div>
           <span className="text-sm text-gray-400">{blog.date}</span>
           <span className="mx-2 text-sm text-gray-400">|</span>
           <span className="text-sm text-gray-400">{blog.readTime} دقيقة قراءة</span>

        </div>
         
        <h3 className="mt-2 mb-2 text-lg font-semibold text-white">{blog.title}</h3>
        <p className="mb-4 text-gray-400">{blog.excerpt}</p>
        <hr className="my-4" />
        <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center gap-2">

                <img src={blog.author.avatar} alt={blog.author.name} className="h-10 w-10 rounded-full" />
                <div className="flex flex-col items-start">
                  <span className="ml-2 text-sm text-white">{blog.author.name}</span>
                <span className="text-sm text-gray-500">{blog.author.role}</span>

                </div>
                
            </div>
             <button className="mt-4 rounded text-orange-500 hover:bg-orange-600">
                اقرأ المزيد
              </button>
        </div>
        
      </div>
    </article>
    </Link>
  )
}

export default BlogCard