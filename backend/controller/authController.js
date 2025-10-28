import User from "../model/authSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hash = await bcrypt.hash(req.body.password, 10);
    const newUser = new User({ username, email, password: hash });
    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);
    res.cookie("accessToken", token, { httpOnly: true });
    res.status(201).json({
      message: "User registered successfully",
      user: { username, email },
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json("User not found");
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json("Invalid credentials");
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res
      .cookie("accessToken", token, { httpOnly: true })
      .status(200)
      .json({
        message: "User logged in successfully",
        user:{username:user.username},
      });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const logoutUser = async (req, res) =>{
    res.clearCookie("accessToken").status(200).json("User logged out successfully");
}
