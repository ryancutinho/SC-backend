import mongoose from "mongoose"; 
import {DB_NAME} from "./constants.js"

const mongoConnection = async()=>{
    try {
        const mongo_url = process.env.mongoUrl;
        await mongoose.connect(`${mongo_url}/${DB_NAME}`);
        console.log("Database connected!");
    } catch (error) {
        console.log("error in connection");
        console.log(error)
    }
}

export default mongoConnection;