import express from 'express';
const app = express();
app.set("view engine", "ejs");

// app.get("/", (req, resp) => {
//     resp.render('home', {
//         name: "amit kumar mishra ",
//         ytName: "code step by amit ",
//         age:24
//     })
// })
app.use(express.urlencoded({extended:false}))
app.get("/", (req, resp) => {
    resp.render('add_user')
})
app.post("/submitForm", (req, resp) => {
    console.log(req.body);
    resp.render('submit',req.body)
})




app.listen(3000, () =>
    console.log("server is running port 3000")
);
