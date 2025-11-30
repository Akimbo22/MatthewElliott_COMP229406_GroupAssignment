import { Link } from "react-router-dom";
import projectLogo from './assets/comp229Logo.png'

export default function Home() {
    return (
        <>
        <img src={projectLogo}/>
        <h2>Homepage</h2>
        <p><Link to="/login">Sign In</Link></p>
        <p><Link to="/posts">Post Hub</Link></p>
        </>
    )
}