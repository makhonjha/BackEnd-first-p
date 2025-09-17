 const mongoose = require('mongoose');
 const dotenv = require('dotenv');
 dotenv.config();

 const connectDB = async () => {
    const atlas = Process.env.ATLAS_URI;
    const local = process.env.LOCAL_MONGO_URI;
    const uri = atlas && atlas .trim() !== '' ? atlas : local;

    if (!uri) throw new error('No MongoDB connection string found in env. Set ATLAS_URI or LOCAL_MONGO_URI')

        await mongoose.connect(uri, {
            // Mongoose 7 uses sensible default; options here are optional
        });

        console.log('MongoDB connected');


        module.export = connectDB;
 }