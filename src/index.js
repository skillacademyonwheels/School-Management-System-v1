import dotenv from "dotenv";
import app from "./app.js"

//db Connection
import connectDB from "./db/database-connect.js"

dotenv.config({
    path: "./.env",
});
const port = process.env.PORT || 3000;
// const port = 3000;


const startServer = async () => {
    try {
        await connectDB();   // 👈 wait for DB first

        const app = express();

        app.get("/", (req, res) => {
            res.send("Server is running 🚀");
        });

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.error("Server failed to start ❌", error);
        process.exit(1);
    }
};

startServer();



console.log("Start of BackEnd today");

