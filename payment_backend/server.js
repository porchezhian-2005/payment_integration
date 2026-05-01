import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.get('/api',(req, res)=>{
    res.status(200).send({message : 'Payment API is running'})
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`);
    
})