import express from "express";
import morgan from "morgan";


const app = express();
app.use(morgan("dev"));



app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello, World!"
    });
})

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        status: "ok"
    });
})



export default app;