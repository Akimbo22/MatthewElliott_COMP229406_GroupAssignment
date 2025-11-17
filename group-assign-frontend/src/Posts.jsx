import { useEffect, useState } from "react"
import { authFetch, getFullURL } from "./auth"
import { Link } from "react-router-dom";

export default function Posts() {
    const [data, setData] = useState("");
    useEffect(()=>{
        authFetch(getFullURL("/userAuth"))
        .then( async (r)=>r.json())
        .then(res => console.log(res))
    }, [])

    const [userMessage, setMessage] = useState("");
    const [error, setError] = useState("");

    async function handlePostFormSubmission(e) {
            e.preventDefault();
            setError(null);
            try {
                const res = await fetch(getFullURL("/posts"), {
                    method: "POST",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify({userMessage})
                })
    
                if(! res.ok) {
                    throw new Error (await res.json() || "Cannot Create Post!")
                }
    
                const postMessage = await res.json();
                // Creating a post:
                const newPost = document.createElement("p");
                newPost.innerHTML = userMessage;
                document.getElementById("postDiv").append(newPost);

            }catch(error) {
                setError(error.message || "Post Failed!")
            }
        }

    return (
        <>
        <h2>Posts</h2>
        <p><Link to="/">Home</Link></p>

        <br />

            <form onSubmit={handlePostFormSubmission}>
                
                <label>
                    What's Happening? <br />
                    <input 
                    required 
                    value={userMessage} 
                    onChange={ (e) => setMessage(e.target.value)} />
                </label>
                <br />

                <button type="submit">Make Post</button>
   
            </form>
            <br />

            <div id="postDiv">

            </div>

        </>
    )
}