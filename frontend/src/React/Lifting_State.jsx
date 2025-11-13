import Add_product from "./Add_product";
import Display_lefting from "./Display_lefting";
import { useState } from "react";
export default function Lifting_State() {
        const [product, setproduct] = useState("");
    return (
        <>
            <h1>lefting state in react 19 </h1>
            <Add_product setproduct={ setproduct} />
            <Display_lefting product={product } />
            
        </>
    )
}