import { NavLink } from "react-router";
import User_Add from "./User_Add";
import UserList from "./UserList";
import { Routes, Route } from "react-router";
import Edit_Page from "./Edit_Page";

export default function App_Api() {

    return (
        <>
            <div className=" text-3xl ">
                <NavLink className="p-5" to={'/'}>User_List</NavLink>
                <NavLink className="p-10" to={'useradd'}> Add user</NavLink>
            </div>
            <Routes>


                <Route path="/" element={<UserList />} />
                <Route path="/useradd" element={<User_Add />} />
                  <Route path="/Edit_Page/:id" element={<Edit_Page/>} />
            </Routes>
        </>
    )
}