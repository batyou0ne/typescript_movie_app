import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import movieRouter from "./routes/movies";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use("/movies", movieRouter);

app.get("/", (req,res)=>{
    res.json({message:"apı calısıo knk"});
});

app.listen(PORT,()=>{
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});

export default app;