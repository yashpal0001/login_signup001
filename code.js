

const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const url = "mongodb://127.0.0.1:27017";
const dbName = "login_signup";

let db;

MongoClient.connect(url)
  .then((client) => {
    db = client.db(dbName);
    console.log("MongoDB Connected");
  })
  .catch((err) => console.log(err));


app.post("/signup", async (req, res) => {
  try {
    const { name, email, contact, password , confirmpassword} = req.body;

 if (password !== confirmpassword) {
      return res.status(401).json({ message: "Invalid password" });
    }


    const existingUser = await db.collection("accounts").findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    
    await db.collection("accounts").insertOne({
      name,
      email,
      contact,
      password,
      confirmpassword,
      createdAt: new Date(),
    });

    res.json({ message: "Signup successful ✅" });

    if (user.password !== confirmpasswordpassword) {
      return res.status(401).json({ message: "Invalid password" });
    }

  

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.post("/Login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.collection("accounts").findOne({ email });
     

    if(!email){
      return res.status(404).json({message:"please enter e-mail"})
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({ message: "Login successful 🎉" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
-
app.post("/forgotpassword",async(req,res)=>{
   try{
       const { email, password } = req.body;
 
      const user = await db.collection("accounts").updateOne(
   { email },             // condition
   { $set: { password } }  // new value

   
 );

     const olduser = await db.collection("accounts").findOne({ email });
     if (!olduser) {
      return res.status(404).json({ message: "User not found" });
    }
    if(!email){
    return res.status(404).json({message:"please enter email"})
    }


    
    res.json({ message: "Password reset successful 🎉" });

   console.log("Matched:", result.matchedCount);
   console.log("Modified:", result.modifiedCount);
   console.log(user)
   }catch (err) {
    res.status(500).json({ error: err.message });
  }
})

;





