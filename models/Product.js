const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: [String],
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    inStock: {
      type: Boolean,
      default: true,
    },

    bestSeller: {
      type: Boolean,
      default: false,
    },
    onSale: {
      type: Boolean,
      default: false,
    },
    salePrice: {
      type: Number,
      required: false,
    },
    newArrival: {
      type: Boolean,
      default: false,
    },

    colors: [
      {
        color: {
          type: String,
          required: true,
        },

        images: {
          type: [String],
          required: true,
        },

        inStock: {
          type: Boolean,
          default: true,
        },
      },
    ],

    availableWeights: [
      {
        type: String,
        enum: [
          "one size",
          "50-80 kg",
          "80-120 kg",
          "Up to 80 kg (Bust: 105)",
          "Up to 110 kg (Bust: 120)",
          "one size (Bust: 125)",
          "Up to 110 kg",
          "Bust 108",
          "Bust 118",
        ],
      },
    ],

    availableLengths: [
      {
        type: String,
        enum: ["100", "105", "110", "143", "150"],
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
