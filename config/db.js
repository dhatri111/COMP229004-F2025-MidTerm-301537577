require('dotenv').config()
const mongoose = require('mongoose');
let ConnectionString = "mongodb+srv://jd25:Dj%400104@cluster0.sgepacz.mongodb.net/Midterm?retryWrites=true&w=majority&appName=Cluster0"

module.exports = function(){

    mongoose.connect(ConnectionString);

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', ()=>{
        console.log('====> Connected to MongoDB.');
    })

    return mongodb;
}
