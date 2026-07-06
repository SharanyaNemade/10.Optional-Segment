import { Link, NavLink } from "react-router";

function UserList()
{

    const userData = [
        {id:1, name:'Anil'},
        {id:2, name:'Sam'},
        {id:3, name:'Sidhu'},
        {id:4, name:'Peter'},
        {id:5, name:'Bruce'},
        {id:6, name:'Zack'},

    ]

    return(
        <div style={{marginLeft: 20}}>
  <h1>UserList Page</h1>

  {
    userData.map((item) => (
    <div key={item.id}>
      <h3><Link to={"/users/" + item.id}>{item.name}</Link></h3>
      
    </div>
  ))}




    {/* Optional Segment */}

    
  <h1>UserList Page with Name in URL</h1>

  {
    userData.map((item) => (
    <div key={item.id}>
      <h3><Link to={"/users/" + item.id + "/" + item.name}>{item.name}</Link></h3>
      
    </div>
  ))}


</div>
    )
}






export default UserList;