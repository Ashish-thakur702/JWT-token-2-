// setup my server (express, jsonwebtoken , environmental variable )
// const express=require("express");
// const jwt=require("jsonwebtoken");

// require("dotenv").config();// in which we store the environmental file or data 

// const app=express();
// const PORT=process.env.PORT;
// const SECRET = process.env.SECRET;

// //it will keep data in req.body
// app.use(express.json());

// //middlewaree for verrifying token 
// function tokenVerify(req,res,next){
//     const tokenHeader=req.header.authorization;
//     // 
//     tokenHeader.split(" ")[1];
//     try{
//         const decode=jwt.verify(token,SECRET);
//         req.user=decode;
//         next();

//     }
//     catch(err){
//         res.json({message:"Invalid Token"})
//     }
// }
// //authCheck verification for the faculty admin or student 
// function authCheck(){
//     const roles=Array.from(arguments); // all argument will be printed in this object (argument)
//     //["admin ","faculty"]

//     return (req,res,next)=>{
//         if(roles.includes(req.user.role)){
//             res.json({message:"Unauthrized"})

//         }
//         next();
//     }
// }

// // dummy database
// const user = {
//     id:1,
//     username:"ashish",
//     password:"12345"
// }
// app.post("/login",(req,res)=>{
//     const{username,password}=req.body;
//     if(username===user.username && password===user.password){
//         const token=jwt.sign(
//             {
//                 id:user.id,
//                 username:user.username,
//                 role:user.roles

//             },
//             SECRET,
//             {
//                 expiresIn:"1h"
//             }
//         )
//         return res.json({token});
//     }
//     res.json({message:"username or password is incorrect"})

// app.get("/faculty",tokenVerify,authCheck("admin","faculty"),(req,res)=>{
//     res.send("Hello faculty");
// })


// app.get("/student",tokenVerify,authCheck("student","faculty"),(req,res)=>{
//     res.send("hello students ");
// })

// app.listen(PORT, () => {
//     console.log("Server is listening on " + PORT);
// });
// Login Route (Client -> Username and password)
//if correct -> create token  -> send it to the client 
// protected - Routes  (/faculty - only faculty allowed )
// protected - Routes  (/student  - only student  allowed )
// Middle ware for tokenVerification and autherization 
const express = require("express");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT;
const SECRET = process.env.SECRET;

app.use(express.json());

// middleware for verifying token 
function tokenVerify(req, res, next) {
    const tokenHeader = req.headers.authorization; // ✅ fixed

    const token = tokenHeader.split(" ")[1]; // ✅ fixed (stored token)

    try {
        const decode = jwt.verify(token, SECRET);
        req.user = decode;
        next();
    } catch (err) {
        return res.json({ message: "Invalid Token" }); // ✅ added return
    }
}

// authCheck verification
function authCheck() {
    const roles = Array.from(arguments);

    return (req, res, next) => {
        if (!roles.includes(req.user.role)) { // ✅ fixed condition
            return res.json({ message: "Unauthrized" }); // ✅ added return
        }
        next();
    }
}

// dummy database
const user = {
    id: 1,
    username: "ashish",
    password: "12345"
};

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === user.username && password === user.password) {
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                role: "student" // ✅ fixed (was user.roles)
            },
            SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.json({ token });
    }

    return res.json({ message: "username or password is incorrect" });
}); 
app.get("/faculty", tokenVerify, authCheck("admin", "faculty"), (req, res) => {
    res.send("Hello faculty");
});

app.get("/student", tokenVerify, authCheck("student", "faculty"), (req, res) => {
    res.send("hello students ");
});

app.listen(PORT, () => {
    console.log("Server is listening on " + PORT);
});