// import {useFormStatus} from 'react-dom'
// function Useform_hook() {
//   const[name,set]
//   const handleSubmit=async ()=>{
//     await new Promise(res=>setTimeout(res,5000));
//     console.log("submit");
    
//   }

//   function CustomerForm(){
//     const {pending} =useFormStatus();
    
    
//     return(
//       <div>
//         <input type="text" placeholder="Enter Name" />
//       <br />
//       <br />
//       <input type="text" placeholder="Enter Password" />
//       <br />
//       <br />
//       <button disabled={pending}>{pending?'Submitting...':'Submit'}</button>

//       </div>
//     )
//   }
//   return (
//    <div>
//     <h1>useFormStatus Hook in React js 19</h1>
//     <form action={handleSubmit} >
//       <CustomerForm />
//     </form>
//    </div>

//   );
// }

// export default Useform_hook;






// import React, { useState } from 'react';
// import { useFormStatus } from 'react-dom';

// function Useform_hook() {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     await new Promise(res => setTimeout(res, 5000));
//     console.log("submit");
//     console.log("Name:", name);
//     console.log("Password:", password);
//   }

  // function CustomerForm() {
  //     const { pending } = useFormStatus();
  //     console.log(pending);
      
    
//     return (
//       <div>
//         <input
//           type="text"
//           placeholder="Enter Name"
//        value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <br />
//         <br />
//         <input
//           type="text" value={password}
//           placeholder="Enter Password"
         
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <br />
//         <br />
//         <button disabled={pending}>{pending ? 'Submitting...' : 'Submit'}</button>
//       </div>
//     )
//   }

//   return (
//     <div>
//       <h1>useFormStatus Hook in React js 19</h1>
//       <form onSubmit={handleSubmit}>
//         <CustomerForm />
//       </form>
//     </div>
//   );
// }





// export default Useform_hook;


 import React, { useState } from 'react';


export default function Useform_hook() {
  // const [name, setName] = useState("");
 
  const [userData, setuserData] = useState({ name: "", password: "" })
  
  function handlechange(value,key) {
    setuserData((prev) => {
      return {
      ...prev, 
    [key]:value
   }
  })
}

  const handlesubmit=()=>{
   console.log(userData.name,userData.password);
   
  }

  return (
    <>
      <input type="text" placeholder='enter name ' value={userData.name}
        onChange={(e) => handlechange(e.target.value,"name")} />
      <br />

      <input type="text" placeholder='password' value={userData.password}
        onChange={(e) => handlechange(e.target.value,"password")} />
      <br />
      <button onClick={handlesubmit}>click me </button>
      <h2>{userData.name}</h2>
      <h2>{userData.password}</h2>
    </>
   
  )
}