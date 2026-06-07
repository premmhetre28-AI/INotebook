const mongoose=require('mongoose');
const mongoURI='mongodb://localhost:27017/firstdb';
const connectToMongo=async ()=>{
    await mongoose.connect(mongoURI)
    console.log("database is connected")     
}
module.exports =connectToMongo