import { useState } from "react"

export default function Checkbox() {
    const [skill, setskill] = useState([]);
    const HandleData = (e) => {
        
        console.log(e.target.value, e.target.checked);
        if (e.target.checked) {
            setskill([...skill, e.target.value])
        } else {
            setskill([...skill.filter((item)=>item!=e.target.value)])
        }
         
      }

    return ( 

      
        <>
            <h1>check box handle  </h1>
            <input type="checkbox" onChange={HandleData} id="java" value="java" /> 
            <label htmlFor="java"> java</label> <br />

            <input type="checkbox" onChange={HandleData} id="php" value="php" />
            <label htmlFor="php"> PHP</label>

             <br />
            <input  type="checkbox" onChange={HandleData} id="js" value="JS" />
            <label htmlFor="js">JS</label>
            <br />
         
            <input  type="checkbox" onChange={HandleData} id="node" value="node" />
            <label htmlFor="node">Node</label>
            <br />
            <br />
            <h1> Skill:{skill.join(",") }</h1> 
        </>
    )
}