const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        minlength:3,
        maxlength:50,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },
     password: {
      type: String,
      required: [true, "Password is required"],
  //      validate: {
  //   validator: function(value) {
  //     return /^(?=.*[A-Z])(?=.*\d).{6,}$/.test(value);
  //   },
  //   message: "Password must be strong"
  // }
    }

})

module.exports = mongoose.model("User",userSchema)