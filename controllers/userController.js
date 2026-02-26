import User from "../models/User.js";
import nodemailer from "nodemailer";

// ================= REGISTER =================
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, gender } = req.body;

    if (!name || !email || !password || !gender) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await User.create({ name, email, password, gender });

    res.status(201).json({ message: "User Registered", user });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= LOGIN =================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect Password" });
    }

    res.json({ message: "Login Successful", user });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= CHANGE PASSWORD =================
export const changePassword = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOneAndUpdate(
      { email },
      { password },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Password Updated" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= DELETE USER =================
export const deleteUser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOneAndDelete({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User Deleted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= BOOK FREE CLASS + EMAIL =================
// ================= BOOK FREE CLASS + EMAIL =================
export const bookClass = async (req,res)=>{
try{

const {name,email,gender,mobile,exercise,date,time} = req.body;

console.log("Booking Received:", req.body);

// ⭐ EMAIL TRANSPORTER
const transporter = nodemailer.createTransport({
  service:"gmail",
  auth:{
      user:process.env.EMAIL_USER,
  pass:process.env.EMAIL_PASS
  }
});

// ⭐ SEND EMAIL
await transporter.sendMail({
  from:"Iron Paradise <ahmadhammadkhan21112005@gmail.com>",
  to:"ahmadhammadkhan21112005@gmail.com",
  subject:"🔥 New Free Class Booking - Iron Paradise",
  html:`
    <h2>New Booking Received 💪</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Gender:</b> ${gender}</p>
    <p><b>Mobile:</b> ${mobile}</p>
    <p><b>Exercise:</b> ${exercise}</p>
    <p><b>Date:</b> ${date}</p>
    <p><b>Time:</b> ${time}</p>
  `
});

console.log("Email Sent Successfully ✅");

res.json({ message:"Booking received successfully 💪" });

}catch(err){
console.log("EMAIL ERROR:",err);
res.status(500).json({message:"Booking Failed"});
}
};