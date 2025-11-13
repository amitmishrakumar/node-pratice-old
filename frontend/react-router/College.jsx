import { Link, NavLink, Outlet } from "react-router";

export default function College() {
    return (
        <div className=" text-center text-3xl">
            <h1 className="p-6"> college  page  </h1>
            <h3><Link to="/">Go_Back_to_Home</Link></h3>
            {/* <NavLink className="m-3 p-3" to={"Student"}>Student</NavLink> */}
            <NavLink className="m-3 p-3" to={""}>Student</NavLink>
            <NavLink className="m-3 p-4" to={"Department"}>Department</NavLink>
            <NavLink className="m-3 p-4" to={'Details'}>college Details</NavLink>
            <Outlet />

        </div>
    )
}