import React from 'react'
import {useState, useEffect} from 'react'
function Home() {
  const [sitInfo, setSiteInfo] = useState(null);

  async function fetchSiteInfo(){
     try {
        const response = await fetch("/data/post.json");
        const postsData = await response.json();
        setSiteInfo(postsData.siteInfo);
        console.log(postsData.siteInfo);
      } catch {
       console.error("Failed to load site info");
      }
  }

  useEffect(() => {
    fetchSiteInfo();
  }, []);

  return (
    <>
     <div className='flex flex-col items-center justify-center h-screen text-white gap-8'>
      <span className="bg-orange-500 p-1 px-4 border-1 rounded-full m-2 opacity-30">مرحباً بك في {sitInfo?.name}</span>
      <h1 className="text-5xl font-bold">اكتشف <span className="text-orange-500"> فنٍ</span></h1>
      <h1 className="text-5xl font-bold">
        {sitInfo?.tagline}
        </h1>
        <h5 className="text-xl font-light text-center text-gray-500">
          {sitInfo?.description}
        </h5>
<div className='flex gap-4'>
  <button className='bg-orange-500 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full text-2xl'>استكشف مقالاتنا
</button>
<button className='bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-8 py-3 rounded-full text-2xl'>انضم إلى مجتمعنا
</button>

</div>
     </div>
    </>
  )
}

export default Home