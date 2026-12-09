import React from 'react'
import { useState, useEffect } from 'react'

function Filter({ onCategoryChange }) {

     const [category, setCategory] = useState(null);
    
      async function fetchCategories(){
         try {
            const response = await fetch("/data/post.json");
            const postsData = await response.json();
            setCategory(postsData.categories);
            console.log(postsData.categories);
          } catch {
           console.error("Failed to load site info");
          }
      }
    
      useEffect(() => {
        fetchCategories();
      }, []);
    
  return (
    <>
    {category?.map((category) => (
      <button key={category.id} className='bg-gray-900  opacity-75 hover:bg-orange-700 text-gray-300 px-4 py-2 rounded-full text-sm' onClick={() => onCategoryChange(category.name)}>
        {category.name}
      </button>
    ))}
    

   
    
    </>
  )
}

export default Filter