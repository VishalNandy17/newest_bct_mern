let express = require("express");
let app = express()
let { MongoClient } = require("mongodb")
let url = "mongodb://localhost:27017"
let DbName = "jis";
let client = new MongoClient(url)

// connection(mongpdb-->nodejs) data get in your console

// async function connection() {
//     await client.connect()
//     let db = client.db(DbName)
//     let col = db.collection("batch1");
//     let getData = await col.find().toArray()
//     console.log(getData);
// }
// connection()

// get data form api
app.get("/getApiData", async (req, res) => {
    await client.connect()
    let db = client.db(DbName)
    let col = db.collection("batch1");
    let getData = await col.find().toArray()
    res.send(getData)
})

//  data view in ejs template in server responce
//  ?? 

// set ejs template engine
app.set("view engine","ejs")

app.get("/input-user",(req,res)=>{
  res.render("input-user")
})
// get input value using bulti-in middleware 
app.use(express.urlencoded({extended:true}))
app.post("/submit",async(req,res)=>{
    await client.connect()
    let db = client.db(DbName)
    let col = db.collection("batch1");
    let storeData = req.body
    let postDate = await col.insertOne(storeData)
    console.log(postDate);   
})

app.listen(4200)