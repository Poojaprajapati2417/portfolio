import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv"
import connectDB from "./db.js";
import contactRoutes from "./routes/contactRoute.js"
dotenv.config();


const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// app.get("/",(req,res)=>{
//     res.send ("hello backend")
// })


app.use("/portfolio", contactRoutes)

connectDB()
.then(()=>{
  app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}!!!`);
});
})
.catch((error)=>{
    console.log("MONGODB DB CONNECTION FAILED",error);

})

