import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;
const DB_NAME = "datastack";

export const connectDb = async () => {
    try {
        console.log("Connecting with db...")
        const connection = await mongoose.connect(`${URI}/${DB_NAME}`)
        console.log(`Mongo connecton host - ${connection.connection.host}`);
        
    } catch (error) {
        console.error(error);

    }
}