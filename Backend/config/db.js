import mongoose from 'mongoose';


const mongodb = process.env.MONGO_URI;
const port = process.env.PORT || 5000;

const connectdb = async () => {
    try {
        await mongoose.connect(mongodb);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};

export { connectdb, port };





/* Example .env
MONGO_URI=mongodb+srv://username:password@cluster0.example.mongodb.net/yourdb?retryWrites=true&w=majority
PORT=5000
*/