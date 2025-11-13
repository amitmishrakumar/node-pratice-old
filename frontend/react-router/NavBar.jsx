import { Link } from "react-router";

export default function NavBar() {
    return (
        <>
            <div className=" flex justify-between bg-amber-100 text-2xl">
                <div className="flex ">
                    <Link className="p-3 m-3">Logo</Link>
                </div>
                <div >
                    <ul className=" flex">
                        <li className="m-3 p-3">  <Link to={'/'} >Home</Link></li>
                        <li className="m-3 p-3"> <Link to={'/about'} >About</Link></li>
                        <li className="m-3 p-3"> <Link to={'/login'} >Login</Link></li>
                        <li className="m-3 p-3"> <Link to={'/logout'} >Logout</Link></li>
                        <li className="m-3 p-3"> <Link to={'/college'} >College</Link></li>


                    </ul>
                </div>
            </div>
        </>
    )
}