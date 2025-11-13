// export default function User({name}) {
//     console.log(name);

//     return (
//         <>
//         <h1> user data {name} </h1>
//         </>
//     )
// }



// export default function User({ user1 }) {
//     console.log(user1);

//     return (
//         <>
//             <h1> user data {user1.name} </h1>
//             <h1> user data {user1.age} </h1>
//         </>
//     )
// }


export default function User({ students }) {
    console.log(students);

    return (
        <>
            <h1> user data {students[0]} </h1>
            <h1> user data {students[1]} </h1>
             <h1> user data {students[2]} </h1>
            <h1> user data {students[3]} </h1>
        </>
    )
}