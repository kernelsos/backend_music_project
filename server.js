const connectDB  = require("./src/db/db")
const app = require("./src/app")



connectDB();

app.listen(3000, ()=>{
    console.log("The Server is running on PORT 3000")
})