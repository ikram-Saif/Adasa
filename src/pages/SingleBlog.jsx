import { useState ,useEffect } from "react";
import { useParams } from "react-router-dom";

function SingleBlog() {
  const { id } = useParams();
  const [blogData, setBlog] = useState(null);

async function fetchBlogs() {
      try {
        const response = await fetch("/data/post.json");
        const postsData = await response.json();
        const blog = postsData.posts.find((post) => post.id == id);
        setBlog(blog);
        console.log(blog)
      } catch {
       console.error("Failed to load blogs");
      }
    }
  useEffect(() => {

    fetchBlogs();
  }, [id]);

  return (
   <>
        {blogData && (
          <div  dir="rtl" className="overflow-hidden rounded-lg bg-gray-800 text-white shadow-md p-8 position-relative">
            <img
              src={blogData.image}
              alt={blogData.title}
              className="w-full h-auto rounded-lg mb-4"
            />
            <div className="flex flex-row items-center gap-4 mb-4 position-absolute top-4 right-4">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {blogData.category}
                </span>
                <span className="text-sm text-gray-400">{blogData.date}</span>
                <span className="mx-2 text-sm text-gray-400">{blogData.readTime}</span>
            </div>
            <p className="text-lg leading-relaxed">{blogData.content}</p>
          </div>        
        ) }
        </>
  );
}

export default SingleBlog;