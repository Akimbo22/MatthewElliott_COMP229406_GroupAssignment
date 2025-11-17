import { createBrowserRouter } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import ProtectedRoute from "./protectedRoute";
import Posts from "./Posts";

const router = createBrowserRouter([
     { path: "/", element: <Home />},
     { path: "/login", element: <Login />},
     {
        element: <ProtectedRoute />,
        children: [
            {path: "/posts", element: <Posts />}
        ]
     }
])

export default router;