const mongoose = require ("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://lokareesha25_db_user:A2JR8Y2w2FrKqAnm@cluster0.1pnlatv.mongodb.net/creamantraDB?retryWrites=true&w=majority"
    );

    console.log("MongoDB Atlas Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;