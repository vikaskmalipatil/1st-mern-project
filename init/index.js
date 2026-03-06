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
    await Listing.insertMany(initdata.data);
    console.log("database initialized with sample data");
}
initDB();