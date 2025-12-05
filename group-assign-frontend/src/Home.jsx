import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'
import { useEffect, useState } from "react";
import { getFullURL } from "./auth";

export default function Home() {
    const [error, setError] = useState("");

    
    async function loadMessages() {
        try {
            const res = await fetch(getFullURL("/posts"), {
                method: "GET"
                })

            if (!res.ok) {
                throw new Error (await res.json() || "Cannot Load Messages!");
            }

            const messages = res.json();

            messages.then(function(result){
                for (var i = 0; i < result.length; i++)
                {
                    const message = result[i].userMessage;
                    const date = result[i].createdAt;
                    const messageID = result[i]._id;
                    const messageTable = document.createElement("table");
                    const messageTR = document.createElement("tr");
                    const newMessage = document.createElement("td");
                    newMessage.innerHTML = message + "<br/> Post Date: " + date + "<br/> ID: " + messageID;
                    messageTR.append(newMessage);
                    messageTable.append(messageTR);

                    document.getElementById("allMessages").append(messageTable);
                    document.getElementById("allMessages").innerHTML += "<br />"
                }
            })

            // document.getElementById("loadButton").remove();
            

            
            }catch(error) {
                setError(error.message || "Post Generation Failed!");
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
        <h1>Homepage</h1>

        <br/>
        <br/>
                
        <button id="loadButton" onClick={loadMessages}>Load Messages</button>
        
        <div id="allMessages">

        </div>
        
        </>
    )
}
