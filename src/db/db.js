const mongoose = require("mongoose")


async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGOOSE)
        console.log("Connected to DB")
        
    } catch (error) {
        console.log("Error occured while connecting to DataBase", error);
        
    }

}


module.exports = connectDB;
