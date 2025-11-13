
import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router";
import { useParams } from "react-router";


export default function Edit_Page() {
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [age, setage] = useState('');
    const { id } = useParams();
     const navigate=  useNavigate();
    const url = "http://localhost:3000/users/" + id;
    useEffect(() => {
        updateUser();
    }, []);


    const updateUser = async () => {

        console.log(name, email, age);

        let response = await axios.get(url);
        const result = response.data
        console.log(result);
        setname(result.name);
        setemail(result.email);
        setage(result.age);
    }


    const updateUserData = async () => {

        console.log(name, email, age);

        let response = await axios.put(url ,{
            name: name,
            email: email,
            age: age
        });
        const result = response.data
        console.log(result);
        if (result) {
            alert("update data ")
            navigate('/')
        }
        // setname(result.name);
        // setemail(result.email);
        // setage(result.age);
    }

    return (
        <>



            <div className=" text-center">
                <h1>Update user </h1>
                <input type="text" value={name} onChange={(e) => setname(e.target.value)} placeholder="enter name " />
                <br />
                <input type="text" value={email} onChange={(e) => setemail(e.target.value)} placeholder="enter  email" /> <br />

                <input type="text" value={age} onChange={(e) => setage(e.target.value)} placeholder="enter age " /> <br />

                <button onClick={() => updateUserData()} className="bg-amber-300 border-1 rounded" >Update</button>

            </div>

        </>
    )
}