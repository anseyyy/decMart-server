const Wishlist = require("../models/wishlistModel");

exports.addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    if (!userId || !productId) {
      return res.status(400).json({ success: false, message: "userId and productId are required" });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: userId },
      { $addToSet: { items: { product: productId } } },
      { new: true, upsert: true }
    ).populate("items.product");

    res.status(200).json({ success: true, message: "Product added to wishlist", data: wishlist });
  } catch (error) {
    console.error("Add to wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    if (!userId || !productId) {
      return res.status(400).json({ success: false, message: "userId and productId are required" });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: userId },
      { $pull: { items: { product: productId } } },
      { new: true }
    ).populate("items.product");

    if (!wishlist) return res.status(404).json({ success: false, message: "Wishlist not found" });

    res.status(200).json({ success: true, message: "Product removed from wishlist", data: wishlist });
  } catch (error) {
    console.error("Remove wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;
    const wishlist = await Wishlist.findOne({ user: userId }).populate("items.product");
    if (!wishlist) return res.status(404).json({ success: false, message: "Wishlist not found" });

    res.status(200).json({ success: true, message: "Wishlist fetched successfully", data: wishlist });
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};