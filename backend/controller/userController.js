import User from "../model/authSchema.js";

export const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");//.select matlab exclude krenge password ko
    if (!user) {
      return res.status(404).json("User not found");
    }
    res
      .status(200)
      .json({ message: "Dashboard data fetched successfully", user });
  } catch (err) {
    res.status(500).json(err);
  }
};
