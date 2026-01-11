import { createBrowserRouter } from "react-router";

const routes = createBrowserRouter([
    {
        path:'/',
        element:<></>,
        children:[
            {
                path:'/',
                element:<></>
            }
        ]
        
    }
])

export default routes