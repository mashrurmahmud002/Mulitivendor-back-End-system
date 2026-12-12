import { Router } from "express";

import { protectRouter } from "../middleWare/protect.js";
import cartController from "../controller/cartController.js";

const router = Router();


router.post('/add-to-cart',  cartController.addToCart);
router.get('/get-user-cart', protectRouter ,cartController.getUserCart);
router.delete('/delete-from-cart/:id', protectRouter ,cartController.deleteFromCart);
router.get('/get-cart-length', protectRouter ,cartController.getUserCartlength);
router.put('/update-cart-product-quantity/:id', protectRouter ,cartController.updateCart);
router.get('/get-subtotal', protectRouter, cartController.getSubtotal);
router.get('/get-user-cart-user', protectRouter, cartController.getUserCart_User);








export default router;