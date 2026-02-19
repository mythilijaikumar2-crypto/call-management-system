const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("✅ MongoDB Connected Successfully");
    console.log(`   Host:     ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    console.log(`   Port:     ${conn.connection.port}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    // Listen for connection events
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️  MongoDB disconnected");
    });

    mongoose.connection.on("reconnected", () => {
      console.log("🔄 MongoDB reconnected");
    });
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    console.error(
      "   Make sure MongoDB is running or your Atlas URI is correct.",
    );
    console.error(
      "   Current URI:",
      process.env.MONGO_URI?.replace(/:([^@]+)@/, ":****@"),
    );
    process.exit(1);
  }
};

module.exports = connectDB;
