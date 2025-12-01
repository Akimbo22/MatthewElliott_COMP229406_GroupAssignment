import { useEffect, useState } from "react"
import { authFetch, getFullURL } from "./auth"
import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'

export default function Posts() {
    const [data, setData] = useState("");
    useEffect(()=>{
        authFetch(getFullURL("/userAuth"))
        .then( async (r)=>r.json())
        .then(res => console.log(res))
    }, [])

    const [userMessage, setMessage] = useState("");
    const [error, setError] = useState("");
    const [userID, setID] = useState("");

    async function handlePostFormSubmission(e) {
            e.preventDefault();
            setError(null);
            const postDate = Date();
            try {
                const res = await fetch(getFullURL("/posts"), {
                    method: "POST",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify({userMessage, postDate})
                })
    
                if(! res.ok) {
                    throw new Error (await res.json() || "Cannot Create Post!")
                }
    
                
                // Creating a post:
                const postTable = document.createElement("table");
                const postTR = document.createElement("tr");
                const newPost = document.createElement("td");
                newPost.innerHTML = userMessage + "<br/>" + postDate + "<br/> Post ID: ";
                postTR.append(newPost);
                postTable.append(postTR);

                document.getElementById("postDiv").append(postTable);

            }catch(error) {
                setError(error.message || "Post Failed!")
            }
        }
    
    async function handleDeleteFormSubmission(e) {
        e.preventDefault();
            setError(null);
        try{
            const res = await fetch(getFullURL("/posts/" + userID), {
                    method: "DELETE",
                    headers: {"Content-type": "application/json"}
                })
    
                if(! res.ok) {
                    throw new Error (await res.json() || "Cannot Delete Post!")
                }
                alert("Message has been deleted!");
        }
        catch(error){
            setError(error.message || "Deletion Failed!")
        }

    }

    async function handleEditFormSubmission(e) {
        e.preventDefault();
            setError(null);
        const postDate = Date();
        try{
            const res = await fetch(getFullURL("/posts/" + userID), {
                    method: "PUT",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify({userMessage, postDate})
                })
    
                if(! res.ok) {
                    throw new Error (await res.json() || "Cannot Edit Post!")
                }
                alert("Message has been updated!");
        }
        catch{
            setError(error.message || "Edit Failed!")
        }

    }

    return (
        <>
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
        <h2>Post Hub</h2>
        <p><Link to="/">Home</Link></p>

        <br />

            <form id="createPost" onSubmit={handlePostFormSubmission}>
                
                <label>
                    What's Happening? <br />
                    <input 
                    required 
                    value={userMessage} 
                    onChange={ (e) => setMessage(e.target.value)} />
                </label>
                <br />
                <br />

                <button type="submit">Make Post</button>
   
            </form>
            <br />
            <br />

            <form id="deletePost" onSubmit={handleDeleteFormSubmission}>

                <lable>
                    Post ID:
                    <br />
                    <input 
                    required 
                    value={userID} 
                    onChange={ (e) => setID(e.target.value)} />
                </lable>
                <br />
                <br />

                <button type="submit">Delete Post</button>

            </form>
            <br />
            <br />

            <form id="deletePost" onSubmit={handleEditFormSubmission}>

                <lable>
                    Post ID:
                    <br />
                    <input 
                    required 
                    value={userID} 
                    onChange={ (e) => setID(e.target.value)} />
                </lable>
                <br />

                <lable>
                    New Message:
                    <br />
                    <input 
                    required 
                    value={userMessage} 
                    onChange={ (e) => setMessage(e.target.value)} />
                </lable>

                <br />
                <br />

                <button type="submit">Update Post</button>

            </form>

            <br />
            <div id="postDiv">

            </div>
            
            <p id="test"></p>

        </>
    )
}