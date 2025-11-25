const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      addedAt: {
        type: Date,
        default: Date.now,
      },
      // optional snapshot of price at time of adding
      priceAtAdd: {
        type: Number,
      }
    },
  ],
}, { timestamps: true });

// Indexes for performance and uniqueness
wishlistSchema.index({ user: 1 });
wishlistSchema.index({ user: 1, "items.product": 1 }, { unique: true });

// Virtual for item count
wishlistSchema.virtual("itemCount").get(function () {
  return this.items.length;
});

module.exports = mongoose.model("Wishlist", wishlistSchema);