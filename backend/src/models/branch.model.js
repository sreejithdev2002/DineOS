import { Schema } from "mongoose";

const branchSchema = new Schema(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    address: {
      addressLine1: {
        type: String,
        required: true,
        trim: true,
      },

      addressLine2: {
        type: String,
        trim: true,
        default: null,
      },

      city: {
        type: String,
        required: true,
      },

      district: {
        type: String,
        default: null,
      },

      state: {
        type: String,
        required: true,
      },

      postalCode: {
        type: String,
        required: true,
      },

      country: {
        type: String,
        default: "India",
      },
    },

    contact: {
      phone: {
        type: String,
        required: true,
        trim: true,
      },

      email: {
        type: String,
        lowercase: true,
        trim: true,
        default: null,
      },
    },

    registrations: {
      gstin: {
        type: String,
        uppercase: true,
        trim: true,
        default: null,
      },

      fssaiNumber: {
        type: String,
        trim: true,
        default: null,
      },
    },

    settings: {
      qrOrderingEnabled: {
        type: Boolean,
        default: true,
      },

      waiterOrderingEnabled: {
        type: Boolean,
        default: true,
      },

      sharedDiningEnabled: {
        type: Boolean,
        default: true,
      },

      onlinePaymentEnabled: {
        type: Boolean,
        default: false,
      },

      counterPaymentEnabled: {
        type: Boolean,
        default: true,
      },

      requireWaiterApproval: {
        type: Boolean,
        default: true,
      },

      requireKitchenApproval: {
        type: Boolean,
        default: true,
      },
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "SUSPENDED"],
      default: "ACTIVE",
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
    collection: "branches",
  },
);

branchSchema.index(
  {
    restaurantId: 1,
    code: 1,
  },
  {
    unique: true,
  },
);

branchSchema.index({
  restaurantId: 1,
  status: 1,
});

export default mongoose.model("Branch", branchSchema);
