const mongoose = require("mongoose")

const connectDB = async () => {
    try {
        let res = mongoose.connect(process.env.MONGO_URI)
        if(res){
            console.log("Mongo DB connected successfully--!")
        }
    } catch (error) {
        console.log("error in connecting DB-->",error)
    }
}

module.exports = connectDB;