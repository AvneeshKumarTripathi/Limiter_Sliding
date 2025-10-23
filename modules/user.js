import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
  name: {
    type: String,
    unique: true,   
    minlength: [3, "Name must be at least 3 characters long"],
    trim: true,
  },
  email: {
    type: String,
     unique: true,
    required: [true, "Email is required"],
    match: [/.+\@.+\..+/, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
  },
});

const User = mongoose.model("User", userSchema);
export default User;
