import { useState } from "react"

export default function Derived_State() {
    const [users, setusers] = useState([]);
    const [user, setuser] = useState("");
    const handlebutton = () => {
        setusers([...users, user]);
    }

    const total = users.length;
    const lastUser = users[users.length - 2]
    const uniqe = [...new Set(users)].length


    return (

        <>
            <h1> Derived state in react 19 </h1>
            <h2>total user ={total}</h2>
            <h2>Last user:{lastUser}</h2>
            <h2>Uniqe user:{uniqe}</h2>
            <input type="text" placeholder="enter user" value={user}
                onChange={(e) => setuser(e.target.value)} />
            <button onClick={handlebutton}>add user</button>
            <button onClick={() => setuser("")}>clear</button>

            {
                users.map((item, index) => (
                    <h4 key={index}>{item}</h4>
                ))
            }


        </>
    )
}