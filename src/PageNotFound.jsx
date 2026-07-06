import { Link } from "react-router";

function PageNotFound(){
    return(
        <div style={{textAlign:"center"}}>
            <h1>Page Not Found</h1>
            <h2>404 ERROR</h2>
        <div>
            <Link to="/Home"> Go to Home Page </Link>
        </div>
            
            <img style={{width:"60%"}}src="https://us1.discourse-cdn.com/flex019/uploads/lwpforums/original/3X/7/e/7e62911370d5ae33ccb5aaf631557cb3547d9c4e.png" alt="" />
        </div>
    )
}

export default PageNotFound;