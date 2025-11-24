const express=requuire("express");
const express=require("cors");
const axios=require("axios");
const mongoose=require("mongoose");
const Weather=require("./models/Weather");


const app=express();

app.use(express.json());
app.use(cors());

mongoose.connect("-----").then(()=>console.log("connected")).catch(()=>console.log(err));

const API_KEY="";

app.get("/",(req,res)=>{
    res.send("API IS WORKING");
})

app.get("/weather/:city",async(req,res)=>{
    const {city}=req.params.city;
    const r=await axios.get(`https://api.openweather.org/data/2.5/weather?q=${city}&appid=${API_KEY}`);
    const data=r.data;
    const weather=await Weather.create({
        city:data.name,
        description:data.weather[0].description,
        temp:data.main.temp,
        humidity:data.main.humidity,
        wind:data.wind.speed
    });
    
    res.json(data);

})

app.listen(5000,()=>console.log("Running"));
