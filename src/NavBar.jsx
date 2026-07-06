import { Link, Outlet } from "react-router";
import "./header.css";

function NavBar() {
  return (
    <div>
      <div className="header">
        <div>
          <Link className="link" to="/Home">
            <h2>Logo</h2>
          </Link>
        </div>

        <div>
          <ul>
            <li>
              <Link className="link" to="/Home">
                Home
              </Link>
            </li>

            <li>
              <Link className="link" to="/in/user/Login">
                Login
              </Link>
            </li>

            <li>
              <Link className="link" to="/in/user/About">
                About
              </Link>
            </li>

            <li>
              <Link className="link" to="/College">
                College
              </Link>
            </li>

            <li>
                <Link className="link" to="/users">
                Users
              </Link>
            </li>

            <li>
                <Link className="link" to="/users/list">
                List
              </Link>
            </li>

          </ul>
        </div>
      </div>

      <Outlet />   
    </div>
  );
}

export default NavBar;
