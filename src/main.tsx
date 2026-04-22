import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'

import Root from './pages/Root.tsx';
import About from './pages/About.tsx';
import Academic from './pages/Academic.tsx';
import StudentLife from './pages/StudentLife.tsx';
import Home from './pages/Home.tsx';
const routes = createBrowserRouter(
  [
    {
    path:"/",
    element:<Root/>,
    children:
    [
      {
         path:"/about",
    element:<About/>
      },
      {
         path:"/academic",
    element:<Academic/>
      },
      {
         path:"/student",
    element:<StudentLife/>
      },
      {
         path:"/",
    element:<Home/>
      },
    ]
  }
  ]
)

createRoot(document.getElementById('root')!).render(
   
      <StrictMode>
        <RouterProvider router={routes}/>

  </StrictMode>
  
  

)
