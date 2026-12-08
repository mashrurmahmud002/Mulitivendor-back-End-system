import productUpload from "../model/ProductUploadModel.js";
import Wishlist from "../model/WishListModel.js";


export const toggleWishlist = async (req, res) => {
  try {
    const userId = req.user._id; // তোমার auth middleware থেকে
    const { productId } = req.body;

    const existing = await Wishlist.findOne({ userId, productId });
    if (existing) {
      await existing.deleteOne();
      return res.json({ success: true, wishlisted: false });
    }

    const product = await productUpload.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    await Wishlist.create({ userId, productId, priceWhenAdded: product.price });
    res.status(201).json({ success: true, wishlisted: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({ userId: req.user._id })
      .populate("productId", "title price comparePrice imageArray urlSlug status")
      .sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export const removeFromWishlist = async (req, res) => {
  try {
    await Wishlist.deleteOne({ userId: req.user._id, productId: req.params.productId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export default {
    toggleWishlist,
     getWishlist,
     removeFromWishlist


}