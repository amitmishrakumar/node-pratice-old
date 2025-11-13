// import home from './view/Home.js';
// import Image from './Image.js';
// import express from 'express';
// const app = express();
// app.get("/", (req, resp) => {
//     resp.send("basic node js example ");
// })
// app.get("/home", (req, resp) => {
//     resp.send(home());
// })

// app.get("/about", (req, resp) => {
//     resp.send("this is about page ")
// })

// app.get("/contact", (req, resp) => {
//     resp.send("contact page ....");
// })

// app.get("/image", (req, resp) => {
//     resp.send(Image());
// })


// app.get("/login", (req, resp) => {
//     resp.send(`<form action="/submit" method="post">
// 			<input type="text" placeholder="name">
// 			<br/>
// 			<br/>
// 			<input type="password" placeholder="Enter Password">
// 			<br/>
// 			<br/>
// 			<button>Login</button>
// 			</form>`);
// })

// app.get("/submit", (req, resp) => {
//     resp.send("submited data ....");
// })
// app.listen(3000);


















// html rander


import express from "express";

const app = express();
import path from 'path';
const absPath = path.resolve("view");
app.get("/", (req, resp) => {
    // it is not absolute path
    //   resp.sendFile("view/home.html");


    // const absPath = path.resolve("view");
    resp.sendFile(absPath + "/home.html");

});


app.get("/signup", (req, resp) => {
    const absPath = path.resolve("view/Signup.html");

    resp.sendFile(absPath)
})
app.listen(3000);