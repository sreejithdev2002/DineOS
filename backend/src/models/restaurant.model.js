import { Schema } from "mongoose";

const restaurantSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxLength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    legalName: {
      type: String,
      trim: true,
      default: null,
    },
    description: {
      type: String,
      trim: true,
      maxLength: 100,
      default: null,
    },
    logoUrl: {
      type: String,
      default: null,
    },
    contact: {
      email: {
        type: String,
        lowercase: true,
        trim: true,
        default: null,
      },
      phone: {
        type: String,
        trim: true,
        required: true,
      },
      website: {
        type: String,
        trim: true,
        default: null,
      },
    },
    settings: {
      currency: {
        type: String,
        default: "INR",
      },
      timezone: {
        type: String,
        default: "Asia/Kolkata",
      },
      defaultLanguage: {
        type: String,
        default: "en",
      },
    },
    status: {
      type: String,
      enum: ["PENDING", "ACTIVE", "INACTIVE", "SUSPENDED"],
      default: "PENDING",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "restaurants",
  },
);

export default mongoose.model("Restaurant", restaurantSchema);
