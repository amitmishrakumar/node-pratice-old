import axios from "axios";
import { useState } from "react"

import { useNavigate } from "react-router";

export default function User_Add() {
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [age, setage] = useState('');
     const navigate = useNavigate();
    const CreateUser = async () => {
        console.log(name, email, age);
        const url = "http://localhost:3000/users";
        let response = await axios.post(url, {
            name: name,
            email: email,
            age: age
        });
        if (response) {
            alert("new user added");
           
        }

       navigate('/');
    }

    return (
        <>

            <div className=" text-center">
                <h1>New user add</h1>
                <input type="text" onChange={(e) => setname(e.target.value)} placeholder="enter name " />
                <br />
                <input type="text" onChange={(e) => setemail(e.target.value)} placeholder="enter  email" /> <br />

                <input type="text" onChange={(e) => setage(e.target.value)} placeholder="enter age " /> <br />

                <button className="bg-amber-300 border-1 rounded" onClick={CreateUser}>User_Add</button>
            </div>

        </>
    )
}