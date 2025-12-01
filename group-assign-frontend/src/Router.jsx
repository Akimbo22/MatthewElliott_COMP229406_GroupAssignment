import { createBrowserRouter } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import ProtectedRoute from "./protectedRoute";
import Posts from "./Posts";
import Signup from "./Signup";
import Profile from "./Profile";
import Signout from "./Signout";

const router = createBrowserRouter([
     { path: "/", element: <Home />},
     { path: "/login", element: <Login />},
     {path: "/signup", element: <Signup />},
     {
        element: <ProtectedRoute />,
        children: [
            {path: "/posts", element: <Posts />},
            {path: "/profile", element: <Profile />},
            {path: "/signout", element: <Signout />}
        ]
     }
])

export default router;