// import { Children } from "react";

export default function Wrapper({ children }) {
    console.log(children);

    return (
        <>
            <div style={{color:"green", border:"5px solid green", width:"300px", margin:"10px"}}>
               {children}
            </div>
            
        </>
    )
}