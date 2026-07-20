const mongoose = require('mongoose');
const initdata=require('./data.js');
const Listing = require('../models/listing.js');



async function main(){
    await mongoose.connect("mongodb://localhost:27017/wanderlust");
}
main()
.then(()=>{
    console.log("connected to mongodb");
})
.catch((err)=>{
    console.log("error connecting to mongodb",err);
})


const initDB=async()=>{
    await Listing.deleteMany({});
    initdata.data=initdata.data.map((obj)=>({...obj,owner:"6a5a21f5592a49778c6e65f1"}));
    await Listing.insertMany(initdata.data);
    console.log("database initialized with sample data");
}
initDB();