
import dotenv from "dotenv";
import mongoose from "mongoose";
import Parking from "./src/models/Parking.js";

dotenv.config();

const updateParkingAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected!");

    const result = await Parking.updateOne(
      {
        _id: new mongoose.Types.ObjectId(
          "6b092f1221d79d2ba4126acf"
        )
      },
      {
        $set: {
          managedBy: new mongoose.Types.ObjectId(
            "6b0905ac71256bd28902842e"
          )
        }
      }
    );

    console.log("Matched:", result.matchedCount);
    console.log("Modified:", result.modifiedCount);

  } catch (error) {
    console.error("Update error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

updateParkingAdmin();
