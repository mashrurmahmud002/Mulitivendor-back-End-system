import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    // কে উইশলিস্টে রেখেছে (তোমার AuthModel এর নাম "Auth", তাই ref "Auth")
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
      required: true,
      index: true,
    },

    // কোন প্রোডাক্ট (ProductUploadModel এর নাম "ProductUpload")
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductUpload",
      required: true,
    },

    // যোগ করার সময়ের দাম (পরে দাম কমলে/বাড়লে তুলনা করা যাবে)
    priceWhenAdded: {
      type: Number,
      default: 0,
    },

    // ঐচ্ছিক: ইউজারের নিজের নোট
    note: {
      type: String,
      trim: true,
      maxlength: 200,
    },
  },
  {
    timestamps: true,
  }
);

// একই ইউজার একই প্রোডাক্ট দুইবার উইশলিস্টে রাখতে পারবে না
wishlistSchema.index({ userId: 1, productId: 1 }, { unique: true });

const Wishlist = mongoose.model("Wishlist", wishlistSchema, "wishlist");
export default Wishlist;