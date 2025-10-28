import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import authRouter from './router/authRouter.js'
import userRouter from './router/userRouter.js'

dotenv.config();
const app = express();

app.use(cors(
    {
        origin: "http://localhost:5173",
        credentials: true
    }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.set('strictQuery', true);

mongoose.connect(process.env.MONGODB_URI,).then(()=>{
    console.log("✅ Connected to MongoDB");
}).catch((err)=>{
    console.log("❌ Error connecting to MongoDB",err);
});

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})

        