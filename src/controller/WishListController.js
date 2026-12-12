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

export const getWishListBasedOnUser = async(req,res)=>{
  const {userId} = req.query;
  try{
     const items = await Wishlist.find({userId:userId}).populate("productId", "title price comparePrice imageArray urlSlug status")
      .sort({ createdAt: -1 });
      res.status(200).json({
        message:"data fetched successfully",
        success:true,
        data:{items}
      })
  }catch(err){
     console.log(err)
  }
}


export const removeFromWishlist = async (req, res) => {
  const id = req.params.id;
  console.log(id, "ffrom removeFromWishList")

  try {
    const deleted = await Wishlist.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Wishlist item not found" });
    }

    return res.json({ success: true });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid ID format" });
    }
    return res.status(500).json({ success: false, message: err.message });
  }
};

export default {
    toggleWishlist,
     getWishlist,
     removeFromWishlist,
     getWishListBasedOnUser


}