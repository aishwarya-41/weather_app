import { NavLink} from "react-router-dom";
import logo from '../assets/logo.png'
const NavBar = () =>
{
    const linkClass = ({isActive})=>isActive?'navbar-links':'navbar-links-not';
    return (
        <>
            <div className="navbar">
                <img src={logo} alt='logo' className="navbar-img"/>
                <div>
                    <NavLink to='/' className={linkClass}>Home</NavLink>
                    <NavLink to='/dashboard' className={linkClass}>Dashboard</NavLink>
                </div>
            </div> 
        </>
    );
}

export default NavBar;