

export default function Add_product({setproduct}) {


    return (
        <>
        <h2>Add product  use legting state in react 19 </h2>
            <br />
            product: <input type="text" placeholder="enter product "
                onChange={(e) => setproduct(e.target.value)} /> <br />
          
        
        </>
    )
}