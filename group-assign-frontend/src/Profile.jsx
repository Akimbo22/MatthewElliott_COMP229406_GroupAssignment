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
        </>
    )
}