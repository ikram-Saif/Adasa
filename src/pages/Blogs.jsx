import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import Filter from "../components/Filter";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
   const [posts, setPosts] = useState([]);


   async function fetchBlogs() {
      try {
        const response = await fetch("/data/post.json");
        const postsData = await response.json();
        setBlogs(postsData.posts);
        setPosts(postsData.posts);
      } catch {
       console.error("Failed to load blogs");
      }
    }
  useEffect(() => {
   

    fetchBlogs();
  }, []);

function handleCategoryChange(category) {
  const filteredPosts = posts.filter(
    (post) => post.category === category
  );

  setBlogs(filteredPosts);
}
  function showAllBlogs() {
    setBlogs(posts);
  }

  return (
    <>
    
      <div className="flex flex-col items-center justify-center p-8 text-center gap-6">
       
       
      <span className="bg-orange-500 opacity-30 px-8 py-2 rounded-full text-white">مدونتنا</span>
      <h2 className="text-5xl font-bold">
        استكشف <span className="text-orange-500">مقالاتنا</span>
      </h2>
      <p className="text-gray-200 text-2xl">
        اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
      </p>
    </div>
    <div className="flex flex-row items-start justify-start gap-4 m-2 p-4">
          <Filter onCategoryChange={handleCategoryChange} />
           <button className='bg-gray-900  opacity-75 hover:bg-orange-700 text-gray-300 px-4 py-2 rounded-full text-sm' onClick={showAllBlogs}>
            جميع المقالات
          </button>
        </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
    </>
  );
}
