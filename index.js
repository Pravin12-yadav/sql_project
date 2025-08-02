const express = require("express");
const mysql = require('mysql2');
let methodOverride = require('method-override')
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const { faker } = require('@faker-js/faker');
const app = express();
let port = 8080;

app.listen(port, () => {
  console.log(`server is listening  on ${port}`);
})

app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));



const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'myapp',
  password: "Pravin@98013"
});


let createRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}


app.get("/", (req, res) => {
  let q = `SELECT count(*) FROM user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err
      let ans = result;
      let a = (ans[0]["count(*)"]);
      res.render("all.ejs", { a });
    })
  } catch (err) {
    console.log(err)
  }
});



app.get("/user", (req, res) => {
  let q = "SELECT * FROM user";
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let ans = result;
      res.render("user.ejs", { ans });
    })
  } catch (err) {
    console.log(err);
  }
})

app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let {username:newUseruse}=req.body;
  let q = `UPDATE  user SET username='${newUseruse}' WHERE id='${id}'`;
  try {
    connection.query(q,(err, result) => {
      if(err) throw err;
      console.log(result);
      res.redirect("/user");
    })
  }catch(err){
    console.log(err);
  }
})

app.post("/user", (req, res) => {
  id=uuidv4();
  let{username,email,password}=req.body;
  let q=`INSERT INTO user(id,username,email,password) VALUES('${id}','${username}','${email}','${password}')`;
  try{
  connection.query(q,(err,result)=>{
    if(err) throw err;
    console.log(result);
  })
    }catch(err){
      console.log(err);
    }
  res.redirect("/user");
})

app.delete("/user/:id", (req, res) => {
  let {id} = req.params;
  let q=`DELETE FROM user WHERE id='${id}'`;
  try{
  connection.query(q,(err,result)=>{
    if(err) throw err;
    console.log(result)
  })
    }catch(err){
      console.log(err);
    }
  res.redirect("/user");
});

app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q="SELECT * FROM user WHERE id=?";
  try{
  connection.query(q,id,(err,result)=>{
    if(err) throw err;
  let ans=result[0];
    res.render("updateUser.ejs",{ans})
  })
    }catch(err){
      console.log(err);
    }
})

app.get("/user/new",(req,res)=>{
  res.render("new.ejs");
})

// let data=[];

// for(let i=1;i<=100;i++){
//  data.push(createRandomUser());
// }




// let q="INSERT INTO user(id,username,email,password) VALUES ?";

// try{
// connection.query(q,[data],(err,result)=>{
//     if(err) throw err;
//     console.log(result);
// })
// }catch(err){
//     console.log(err)
// }


// console.log(createRandomUser());
