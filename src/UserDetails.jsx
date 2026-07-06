import { Link, NavLink, useParams } from "react-router";

function UserDetails() {

    const paramsData = useParams();


    console.log(paramsData.id);

  return (
    <div style={{ marginLeft: 20 }}>
      <h1>UserDetails Page</h1>
      <h2>User id is : {paramsData.id}</h2>
      <h3><Link to="/users">Back</Link></h3>
    </div>
  );
}

export default UserDetails;
