require("dotenv").config()
const cookieParser = require("cookie-parser")
const express = require("express")
const connectDB = require("./src/config/db")
const userRoutes = require("./src/routes/auth.routes")
const productRoutes = require("./src/routes/product.routes")
const adminRoutes = require("./src/routes/admin.routes")
const cacheInstance = require("./src/services/cache.service")
const path = require("path")
const cors = require("cors")

connectDB()

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));

cacheInstance.on("connect",()=>{
    console.log("redis connected succesfully")
})

cacheInstance.on("error",(error)=>{
    console.log("Error in connecting redis",error)
})


app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true,               
  }));

app.use("/api/auth",userRoutes)
app.use("/api/products",productRoutes)
app.use("/api/admin",adminRoutes)




app.listen(3000,()=>{
    console.log("your server is running on port 3000")
})