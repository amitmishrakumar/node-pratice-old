import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";


export default function UserList() {
    const [getdata, setgetdata] = useState([]);
    const [loading, setloading] = useState(false);
  const navigate=  useNavigate();
    useEffect(() => {
        setloading(true)
        getUserData();

    }, []);

    async function getUserData() {
        const url = 'http://localhost:3000/users';
        let response = await axios.get(url);
        setgetdata(response.data);
        setloading(false)

    }

    const deleteUser = async (id) => {

        const url = 'http://localhost:3000/users';
        let resp = await axios.delete(url + "/" + id);
        if (resp) {
            alert("item deleted")
            getUserData()
        }
    }

    const editbut = (id) => {
        navigate("/Edit_Page/"+id);
}

    return (
        <> <div>
            <h1 className=" text-center">this is user list data  </h1>
            <ul className=" flex justify-around border-1 border-r-amber-50 m-0 p-4 font-bold ">
                <li >name</li>
                <li >email</li>
                <li  >age</li>
                <li>Action</li>
            </ul>
        </div>
            {!loading ?
                getdata.map((item, index) => (
                    <ul key={index} className=" flex justify-around border-1 border-r-amber-50 m-0 p-3">
                        <li >{item.name}</li>
                        <li >{item.email}</li>
                        <li  >{item.age}</li>
                        <li> <button onClick={() => deleteUser(item.id)} className=" bg-amber-300 rounded-md">Delete</button>
                         <button onClick={()=>editbut(item.id)} className=" bg-blue-500 rounded-md">Edit</button>
                        </li>
                    </ul>
                )) : <h1 className=" size-3">loading.....</h1>
            }
        </>
    )
}