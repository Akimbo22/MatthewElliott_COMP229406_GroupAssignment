import { useState } from "react";
import { getFullURL, saveToken } from "./auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'

export default function Signout() {
    const [error, setError] = useState("");
    const from =location.state?.from?.pathname || "/";
    const navigate = useNavigate()

    async function handleSignoutFormSubmission() {
        try {
            localStorage.clear();
            alert("You have been signed out!");
            
            navigate(from, {replace: true})
        }catch(error) {
            setError(error.message || "Sign Out Failed!")
        }
    }

    return (
        <div>
            <nav className="nav">
                        <ul>
                            <li>
                                <Link to="/"><img src={projectLogo} width="25%" /></Link>
                            </li>
                            <li>
                                <p><Link to="/signup">Sign Up</Link></p>
                            </li>
                            <li>
                                <p><Link to="/login">Sign In</Link></p>
                            </li>
                            <li>
                                <p><Link to="/posts">Post Hub</Link></p>
                            </li>
                            <li>
                                <p><Link to="/profile">My Profile</Link></p>
                            </li>
                            <li>
                                <p><Link to="/signout">Sign Out</Link></p>
                            </li>
                        </ul>
                    </nav>
            <h2>Sign Out:</h2>
            <p><Link to="/">Home</Link></p>
            <form onSubmit={handleSignoutFormSubmission}>
                

                <button type="submit">Sign Out?</button>


                
            </form>
        </div>
    )
}