import Home from '../pages/Home';
import Blogs from '../pages/Blogs';
import About from '../pages/About';
import MainLayout from '../layout/MainLayout';
import { createBrowserRouter } from 'react-router-dom';
import SingleBlog from '../pages/SingleBlog';

    const router = createBrowserRouter([
  {
    path: "/",element: <MainLayout   />,children: [
       { index :true ,element: <Home   />},
       { path: "blogs", element: <Blogs />},
       {path: "blogs/:id", element: <SingleBlog />},
       {path: "about", element: <About />},


    ]
  },

]);


export default router