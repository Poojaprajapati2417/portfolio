import mongoose from "mongoose"
const DB_NAME="portfolioContacts"


const connectDB=async()=>{
    try {
        const connectioninstance=await mongoose.connect(`${process.env.MONGO_URI}${DB_NAME}`)
        console.log(`MONGODB CONNECT!! DB HOST: ${connectioninstance.connection.host}`)
    } 
    catch (error) {
        console.log(`MongoDB connection error${error}`)
        process.exit(1)
    }}

    

export default connectDB