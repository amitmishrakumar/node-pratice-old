import { Link, Outlet } from "react-router";
export default function Layout() {
    return (
        <div>

            <div className=" flex justify-between bg-amber-200 text-2xl bg-w-220">
                <div className="flex ">
                    <Link className="p-3 m-3">Logo</Link>
                </div>
                <div >
                    <ul className=" flex">
                        <li className="m-3 p-3">  <Link to={'/'} >Home</Link></li>
                        <li className="m-3 p-3"> <Link to={'/in/user/about'} >About</Link></li>
                        <li className="m-3 p-3"> <Link to={'/in/user/login'} >Login</Link></li>
                        <li className="m-3 p-3"> <Link to={'/logout'} >Logout</Link></li>
                        <li className="m-3 p-3"> <Link to={'/college'} >College</Link></li>
                     <li className="m-3 p-3"> <Link to={'/users'} >UserList</Link></li>

                    </ul>
                </div>
            </div>

            <Outlet />
        </div>

    )
}