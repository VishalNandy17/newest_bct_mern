const express = require("express");
const app = express();
const path = require("path");
const { MongoClient, ObjectId } = require("mongodb");

const url = "mongodb://localhost:27017";
const DbName = "JIS";
const client = new MongoClient(url);

let db;

// Connect to MongoDB once at startup
async function connectDB() {
    try {
        await client.connect();
        db = client.db(DbName);
        console.log("Connected to MongoDB successfully");
    } catch (err) {
        console.error("Critical: Could not connect to MongoDB", err);
        process.exit(1);
    }
}

connectDB();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("file"));

// Set EJS view engine
app.set("view engine", "ejs");

// Routes
app.get("/", async (req, res) => {
    try {
        const col = db.collection("batch1");
        const users = await col.find().toArray();
        res.render("index", { users });
    } catch (err) {
        console.error("Database query error on /:", err);
        res.status(500).send("Internal Server Error - Database issue");
    }
});

app.get("/singin", (req, res) => {
    res.render("singin");
});

app.get("/getdata", async (req, res) => {
    try {
        const col = db.collection("batch1");
        const users = await col.find().toArray();
        res.render("getdata", { users });
    } catch (err) {
        console.error("Database query error on /getdata:", err);
        res.status(500).send("Error fetching data");
    }
});


app.get("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const col = db.collection("batch1");
        await col.deleteOne({ _id: new ObjectId(id) });
        console.log("Deleted record with ID:", id);
        res.redirect("/getdata");
    } catch (err) {
        console.error("Database deletion error:", err);
        res.status(500).send("Error deleting data");
    }
});

app.post("/submit", async (req, res) => {

    try {
        const col = db.collection("batch1");
        const userData = req.body;
        
        // Ensure data is inserted
        const result = await col.insertOne(userData);
        console.log("Data inserted successfully:", result.insertedId);
        
        res.render("submit", userData);
    } catch (err) {
        console.error("Database insertion error on /submit:", err);
        res.status(500).send(`Error submitting data: ${err.message}`);
    }
});

const PORT = 4200;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

