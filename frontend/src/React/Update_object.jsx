import { useState } from "react"

export default function Update_object() {
    const [data, setdata] = useState({
        name: 'amit',
        address: {
            city: 'Delhi',
            country: 'India'
        }
    })


    const handleName = (val) => {
         data.name = val;
        setdata({... data })
        console.log(data.name);
        
    }

    const handleCity = (val) => {
        data.address.city = val;
        setdata({... data })
       console.log(data.address.city);
       
   }


    return (
        <div>
            <h1>{data.name}</h1>
            <h1>{data.address.city}</h1>
            <h1>Updating Objects in State</h1>

            <input type="text" placeholder="update name"
                onChange={(event) => handleName(event.target.value)} />
            <input type="text" placeholder="update city"
                onChange={(event) => handleCity(event.target.value)} />
        </div>
    )
}