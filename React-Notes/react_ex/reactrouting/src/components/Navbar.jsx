
import {Link,NavLink} from "react-router"
import "./navbar.css"

export default function Navbar(){
    return (
        <>
            <ul>
                {/* <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/dashboard">Dashboard</a></li> */}
                <li>
                    <NavLink to="/" className={({isActive}) => isActive ? "activeLink" : ""} >Home</NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={({isActive}) => isActive ? "activeLink" : ""} >About</NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard" className={({isActive}) => isActive ? "activeLink" : ""} >Dashboard </NavLink>
                </li>

            </ul>
        </>
    )
}