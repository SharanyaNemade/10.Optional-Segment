import { Route, Routes, Link, Navigate } from 'react-router'
import './App.css'
import About from './About'
import Login from './Login';
import Home from './Home'
import NavBar from './NavBar';
import PageNotFound from './PageNotFound';
import College from './College';
import Student from './Student';
import Department from './Department';
import Details from './Details';
import UserList from './UserList';
import UserDetails from './UserDetails';




function App() {
  

  return (
    <>



      <Routes>


        <Route element={<NavBar />}>
          <Route path="/Home" element={<Home />}/>

          {/* Optional Segment */}
          <Route path='/users/list?' element={<UserList />}/>
          <Route path='/users/:id?/:name?' element={<UserDetails />}/>

          {/* <Route path='/users/list' element={<UserList />}/> */}


       {/* Route Prefixes */}



          <Route path='in'>
            <Route path='user'>
            <Route path="/in/user/About" element={<About />}/>
            <Route path="/in/user/Login" element={<Login />}/>
            <Route path="/in/user/signup" element={<Login />}/>
            <Route path="/in/user/register" element={<Login />}/>
            </Route>
            
          </Route>

        </Route>




        
        
        <Route path="/College" element={<College />}>
        
          <Route index element={<Student />} />
          <Route path="department" element={<Department />}/>
          <Route path="details" element={<Details />}/>

        </Route>





        <Route path='/*' element={<PageNotFound />}/>

        {/* <Route path="/*" element = {<Navigate to="/Login"/>}/> */}
      </Routes>

      
    </>
  )
}

export default App
