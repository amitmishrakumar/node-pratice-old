import {Link, useParams } from "react-router"


export default function UserDetails() {


    const paramsData= useParams();
    


     return <div style={{ marginLeft: 20, textAlign:"center"}} >
        <h1>User Detail Page</h1>
        <h2>User id is :{paramsData.id}</h2>
        <h3 className=" underline"><Link to="/users">Back</Link></h3>
    
    </div>
}
