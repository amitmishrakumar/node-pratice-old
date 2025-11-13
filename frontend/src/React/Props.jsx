// import User from "./User";



// export default function Props() {
// let user1={
//   name:"Anil sidhu",
//   age:29,
//   email:"anil sidhu"
//  }
//     return (
//         <>
//             <h1> data send by props </h1>
//             {/* <User name="amit mishra " /> */}
//             <User user1={user1} />
//         </>
//     )
// }



// import User from "./User";

// export default function Props() {

//    let students=['anil','sam','peter','bruce']

//     return (
//         <>
//             <h1> data send by props </h1>

//             <User students={students} />
//         </>
//     )
// }





import Wrapper from "./Wrapper";

export default function Props() {



    return (
        <>
            <h1> data send by props </h1>
            <Wrapper>
                <h1> Hi,amit </h1>
            </Wrapper>

            <Wrapper>
                <h1> Hello,admin </h1>
            </Wrapper>


                <Wrapper>
                <h1> Hello,HR  </h1>
                <h2 style={{color:"red"}}>name is anil </h2>
            </Wrapper>


        </>
    )
}
