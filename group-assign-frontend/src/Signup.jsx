import { useState } from "react";
import { getFullURL, saveToken } from "./auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");
    const from =location.state?.from?.pathname || "/login";
    const navigate = useNavigate()

    async function handleSigninFormSubmission(e) {
        e.preventDefault();
        setError(null);
        try {
            const res = await fetch(getFullURL("/signup"), {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({email, password, username})
            })

            if(! res.ok) {
                throw new Error (await res.json() || "Sign up Failed!")
            }

            
            navigate(from, {replace: true})
        }catch(error) {
            setError(error.message || "Sign Up Failed!")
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
            <h2>Sign Up:</h2>
            <p><Link to="/">Home</Link></p>
            <form onSubmit={handleSigninFormSubmission}>
                <label>
                    Email <br />
                    <input 
                    required 
                    value={email} 
                    onChange={ (e) => setEmail(e.target.value)} />
                </label>
                <br />

                <label>
                    Password <br />
                    <input 
                    required 
                    value={password} 
                    onChange={ (e) => setPassword(e.target.value)} />
                </label>
                <br />

                <label>
                    Username <br />
                    <input 
                    required 
                    value={username} 
                    onChange={ (e) => setUsername(e.target.value)} />
                </label>


                <br />
                <br />

                <button type="submit">Sign Up!</button>


                
            </form>
        </div>
    )
}