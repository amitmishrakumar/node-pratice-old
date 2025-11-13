import { useState } from "react"

export default function Toggle() {
    const [name, setname] = useState(true)
    return (
        <>
            <h1>toggle  </h1>
            {
                name?<h1>hello amit toggle </h1>:"" 
            }
            <button onClick={()=>setname(!name)}>click me with toggle </button>
        </>
    )

}