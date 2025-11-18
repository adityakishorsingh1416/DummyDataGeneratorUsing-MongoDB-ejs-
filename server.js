import express from "express";
import mongoose from "mongoose";

const app = express()
const port = 3000

app.use(express.json())  // parse json
app.use(express.urlencoded({ extended: true })) // parse from data
app.set("view engine", "ejs")  // set ejs
app.set("views", "./views")
app.use(express.static("public"))  // Serve JS/CSS from public folder

mongoose.connect("mongodb://127.0.0.1:27017/dummy")
    .then(() => console.log("MongoDB Connected 🚀"))
    .catch((err) => console.log(err))

const userSchema = new mongoose.Schema({
    userName: String,
    userId: Number,
})

const user = mongoose.model("user", userSchema)

app.get('/', (req, res) => {
    res.render("index")
})

app.post("/dummy", async (req, res) => {
  const dummyUsers = [
    { userName: "Aditya", userId: 123 },
    { userName: "Rohan", userId: 456 },
    { userName: "Priya", userId: 789 },
    { userName: "Neha", userId: 321 },
    { userName: "Karan", userId: 975 }
  ];

  await user.insertMany(dummyUsers);
  res.json({ message: "Dummy Data Created ✔" });
});

app.delete('/delete', async (req, res) => {
    await user.deleteMany({})
    res.json({ message: "Dummy Data Deleted ❌"})
})


app.listen(port, () => {
    console.log(`✅ Server running on port ${port}`)
})