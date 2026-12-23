const express = require("express");
const userModel = require("./models/user.model")
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.send("server Homepage");
});

//CRUD
// Create
app.get("/create", async(req, res) => {
    let createUser = await userModel.create({
        username: "Designer",
        fullname: "Ui Designer",
        email: "uidesigner@gmail.com",
        isActive: true})

        res.json(createUser)
});

//Read
//all user
app.get("/all", async(req, res)=>{
    let allUsers = await userModel.find();
    res.json(allUsers);
});

// specific user
app.get("/active", async (req, res) => {
    let activeUser = await userModel.findOne({ isActive: true});
    res.json(activeUser);
})

// Update
app.get("/update", async(req, res)=>{
    let updateUser = await userModel.findOneAndUpdate(
        {username: "tester"}, // find user
        {username: "Tester", email: "heavytester@gmail.com"}, // update user data
        { new: true},  // update completed
    );

    res.send(updateUser);
});


//delete
app.get("/delete", async(req, res)=> {
    await userModel.findOneAndDelete({username: "Tester"});
    res.redirect("/all");
})

app.get("/disactive", async (req, res) => {
    let activeUser = await userModel.findOne({ isActive: false});
    res.json(activeUser);
})

app.listen(3000, () => {
    console.log("server is running on port 3000")
});