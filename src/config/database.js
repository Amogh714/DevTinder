const mongoose= require("mongoose");
const connectDB= async ()=>{
    await mongoose.connect("mongodb+srv://asdhi");
};

module.exports={connectDB};
