import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from "react-router";
import App from './App.jsx'
import {About} from "./pages/About.jsx";
import {Arts} from "./pages/Arts.jsx";
import {Contacts} from "./pages/Contacts.jsx";
import {Art, artLoader} from "./pages/Art";

const router = createBrowserRouter([
    {
        path: "/patsko-portfolio", Component: App,
        children:[
            { path: "", Component: Arts },
            { path: "about", Component: About },
            { path: "contacts", Component: Contacts },
            { path: "arts/:artIndex", element: <Art />, loader: artLoader}
        ]
    },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
