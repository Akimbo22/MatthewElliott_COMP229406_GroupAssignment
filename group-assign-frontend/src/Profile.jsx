import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'

export default function Profile() {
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
        <h1>My Profile</h1>

        <blockquote>Hello! If you are seeing this, then welcome to your account! 
            To get started, you can make a new post in the <b>Post Hub</b>. To view all 
            messages, visit the <b>Homepage!</b>
        </blockquote>
        </>
    )
}