import { useState } from "react";
import { getFullURL, saveToken } from "./auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const from =location.state?.from?.pathname || "/posts";
    const navigate = useNavigate()

    async function handleSigninFormSubmission(e) {
        e.preventDefault();
        setError(null);
        try {
            const res = await fetch(getFullURL("/signin"), {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({email, password})
            })

            if(! res.ok) {
                throw new Error (await res.json() || "Sign In Failed!")
            }

            const data = await res.json();
            const token = data.token;
            console.log("token: ", token);
            saveToken(token);
            navigate(from, {replace: true})
        }catch(error) {
            setError(error.message || "Sign In Failed!")
        }
    }

    return (
        <div>
            <h2>Sign In:</h2>
            <p><Link to="/">Home</Link></p>
            <form onSubmit={handleSigninFormSubmission}>
                <label>
                    email <br />
                    <input 
                    required 
                    value={email} 
                    onChange={ (e) => setEmail(e.target.value)} />
                </label>
                <br />

                <label>
                    password <br />
                    <input 
                    required 
                    value={password} 
                    onChange={ (e) => setPassword(e.target.value)} />
                </label>
                <br />

                <button type="submit">Log in</button>


                
            </form>
        </div>
    )
}