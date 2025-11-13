function Map_Loop() {


    const userData = [
        {
            name: 'Anil',
            age: '29',
            email: "anil@test.com",
            id: 1
        },
        {
            name: 'sam',
            age: '34',
            email: "sam@test.com",
            id: 2
        },
        {
            name: 'peter',
            age: '20',
            email: "peter@test.com",
            id: 3
        },
        {
            name: 'bruce',
            age: '50',
            email: "bruce@test.com",
            id: 4
        }
    ]
    return (
        <>

            <h1>loop with map </h1>
            <br />


            {/* {
                <div>
                  <h1>  {userData[0].name} </h1> 
                  <h1>  {userData[0].age}</h1>
                </div>
            } */}




            {/* return statement use  */}

            {/* {
                userData.map((item) => {
                    return <p>{item.name }</p>
                })
            } */}





            {
                
                userData.map(item =>
                    <div key={item.name}>
                    <p>{item.name}</p>
                        <p>{item.age}</p>
                         </div>
                    )
                   
            }
        </>
    )
}

export default Map_Loop;