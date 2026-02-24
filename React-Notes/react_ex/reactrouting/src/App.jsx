
import { createBrowserRouter, RouterProvider } from 'react-router'
import {Home,Dashboard,About,Navbar, Parmams,Notfound,New,Courses} from "./components"

let Router = createBrowserRouter([
  {
    path : "/",
    element : 
      <div>
        <Navbar />
        <Home />
      </div>
    
  },
  {
     path : "/about",
    element : 
      <div>
        <Navbar />
        <About />
      </div>
  },
   {
     path : "/dashboard",
    element : 
      <div>
        <Navbar />
        <Dashboard />
      </div>,
    
    children : [
      {
        path : "new",
        element : <New />
      },
      {
        path : "courses",
        element : <Courses />
      }
    ]
  },
  {
     path : "/dashboard/:id",
    element : 
      <div>
        <Navbar />
        <Parmams />
      </div>
  },
  {
    path : "*",
    element : <Notfound />
  }


  
])



function App() {
  

  return (
    <>
      <RouterProvider router={Router} />
    </>
  )
}

export default App
