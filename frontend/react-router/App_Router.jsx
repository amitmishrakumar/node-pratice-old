import { Routes, Route, Link, NavLink, Navigate } from "react-router";
import About from "./About";
import Home from "./Home";
import NavBar from "./NavBar";
import Logout from "./Logout";
import Login from "./Login";
import Page_not_found from "./Page_not_found";
import College from "./College";
import Department from './Department'
import Details from "./Details";
import Student from "./Student"
import Layout from "./Layout";
import UserList from "./UserList";
import UserDetails from "./UserDetails";
export default function App_Router() {
    return (
        <>
            {/* navbar means Links  */}
            {/* <NavBar /> */}


            {/* layout use like permisition  */}

            









            <Routes>


                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path='/users/list?' element={<UserList />} />
                      <Route path='/users/:id/:name?' element={<UserDetails />} />
                    

                    <Route path="in">
                        <Route path="/in/user">
                            <Route path='/in/user/about' element={<About />} />
                            <Route path='/in/user/login' element={<Login />} />
                        </Route>
                    </Route>

                </Route>





                {/* <Route path="/" element={<Home />} /> */}
                {/* <Route path='/about' element={<About />} /> */}
                {/* <Route path='/login' element={<Login />} /> */}
                <Route path='/logout' element={<Logout />} />



                <Route path='/college' element={<College />}>

                    <Route index element={<Student />} />
                    <Route path='Department' element={<Department />} />
                    <Route path='Details' element={<Details />} />

                </Route>

                <Route path='/*' element={<Navigate to={'/'} />} />

            </Routes>
        </>
    )
}