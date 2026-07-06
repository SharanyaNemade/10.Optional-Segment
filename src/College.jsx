import { Link, Links, NavLink, Outlet } from "react-router";

function College()
{
    return(
        <div className="college" style={{textAlign:"center"}}>
            <h1>College Page</h1>
            <h3><Link to="/Home">Go back to Home Page</Link></h3>
            <NavLink className="link" to="">Student</NavLink>
            <NavLink className="link" to="department">Department</NavLink>
            <NavLink className="link" to="details">College Details</NavLink>


        {/* <Outlet /> is a placeholder where child pages are displayed. */}
        
            <Outlet />
        </div>
    )
}

export default College;