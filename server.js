const express = require("express");
const mongoose = require("mongoose");

// connected with database-----
const connectDb = async () => {
  try {
    let res = await mongoose.connect("mongodb://0.0.0.0/workshop");
    if (res) {
      console.log("mongodb connected");
    }
  } catch (error) {
    console.log("error in mongodb", error);
  }
};
connectDb();

// create a schema-------
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: Number,
  password: String,
});

// create a model-------
let UserModel = mongoose.model("users", userSchema);

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index.ejs");
});

// render login page-------
app.get("/login", (req, res) => {
  res.render("login.ejs");
});

// render register page------
app.get("/register", (req, res) => {
  res.render("register.ejs");
});

// get data from register page--------
app.post("/register-data", async (req, res) => {
  let data = req.body;

  let newUser = await UserModel.create({
    name: data.name,
    email: data.email,
    mobile: data.mobile,
    password: data.password,
  });

  res.send(newUser);
});

// get data from login page------
app.post("/login-data", (req, res) => {
  let data = req.body;
  console.log("data->", data);
  res.send("ok");
});

// get all users from database--------
app.get("/users", async (req, res) => {
  let users = await UserModel.find();

  res.send(users);
});

// delete a user with name--------
app.delete("/user-del", async (req, res) => {
  let deluser = await UserModel.findOneAndDelete({
    name: "manish",
  });

  res.send("manish bhai deleted");
});

// update a user-----
app.put("/update-user", async (req, res) => {
  let updatedUser = await UserModel.findOneAndUpdate(
    { name: "shivam" },
    { mobile: 9876543210 },
    {
      new: true,
    }
  );

  res.send("shivam bhai updated");
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
