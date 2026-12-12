import { Router } from "express";
import { protectRouter } from "../middleWare/protect.js";
import wishListController from "../controller/WishListController.js";


const router = Router();

router.post('/wishlist/toggle', protectRouter, wishListController.toggleWishlist);
router.get('/wishlist', protectRouter, wishListController.getWishlist );
router.delete('/wishlist/:id', protectRouter, wishListController.removeFromWishlist);
router.get('/wishlist/user', protectRouter, wishListController.getWishListBasedOnUser);



export default router