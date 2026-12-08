

import express from "express";

import dotenv from "dotenv";



import cors from "cors";
import categoryRouter from "./Router/CategoryRouter.js";
import mongoose from "mongoose";


import crypto from 'crypto';

import vendorRouter from "./Router/vendorRouter.js";
import subcategoryRouter from "./Router/subcategoryRouter.js";
import productUploadRouter from "./Router/ProductUploadRouter.js";

import authRouter from "./Router/AuthRouter.js";
import cookieParser from "cookie-parser";
import Stripe from "stripe";

import cartRouter from "./Router/cartRouter.js";
import orderRouter from "./Router/OrderRouter.js";
import productUpload from "./model/ProductUploadModel.js";
import cart from "./model/CartModle.js";
import { protectRouter } from "./middleWare/protect.js";
import wishListRouter from "./Router/WishListRouter.js";








const app = express();
dotenv.config();


app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))


const allowedOrigins = [
  'http://localhost:5173',                 // Your local frontend (change port if needed)
      // Your deployed frontend on Render
   process.env.FRONT_END_URL   
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow local requests, postman, or matching origins
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials:true
}));




const generateSkutoken = (prefix="SKu")=>{
    // Generates a random 6-character uppercase alphanumeric string
    const randomCode = crypto.randomBytes(4).toString('hex').toUpperCase();
    // Optional: Add timestamp components for uniqueness
     const timestamp = Date.now().toString().slice(-4);
     return `${prefix}-${randomCode}-${timestamp}`;
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);



app.use("/api/category-box", categoryRouter);
app.use('/api/sub-category', subcategoryRouter);
app.use("/api/vendor-auth", vendorRouter );
app.use('/api/vendor-product-upload', productUploadRouter);
app.use('/api/vendor-product-add-to-cart', cartRouter);

app.use('/api/order-data', orderRouter );

app.use('/api/wishList', wishListRouter );


app.use("/api/auth", authRouter);



// if (mongoose.connection.readyState === 0) {
//   connectDB();
// }


app.get('/', (req,res)=>{
    res.send("Server is healthy")

})


app.post('/create-checkout-session', protectRouter, async (req, res) => {
 

 const {data} = req.body; 


 const product = await cart.aggregate([{
    $lookup:{
        from:"productUpload",
        localField:"productId",
        foreignField:"_id",
        as:"Products"
    },
   

 },
 {
   $unwind:"$Products",
    
 }

 

])
 console.log(product,"product");

 const line_items = product.map((item) => {
  const firstImage = item?.Products?.imageArray?.[0];
  const valid_image = firstImage?.startsWith("http");
  console.log(valid_image,"valid image 123456");
  return {
    price_data: {
      currency: "usd",
      product_data: {
        name: item?.Products?.title,
        images: [item?.Products?.imageArray[0]],
       
      },
      unit_amount: Math.round(Number(item?.price) * 100),
    },
    quantity: Number(item?.quantity),
 }
 }) 

//  const cartdata = data?.data?.data?.cart;
//  if (!Array.isArray(cartdata) || cartdata.length === 0) {
//   return res.status(400).json({ error: "Cart data is empty or invalid" });
// }

//  console.log("I am here sir")

//  const line_items = cartdata.map((item) => ({

//    price_data:{
//      currency: "usd",
//      product_data:{
//        name:item?.productId?.title,
      
       
//        images:[item?.productId?.imageArray?.[0]],
      


//      },
//      unit_amount: Math.round(Number(item?.price) * 100)
//    },
//    quantity:Number(item?.quantity),
   
//  }))
try{
    const session = await stripe.checkout.sessions.create({
    
    mode: 'payment',
   
    line_items,
    success_url: `${process.env.FRONT_END_URL}/success`,
    cancel_url: `${process.env.FRONT_END_URL}/cancel`,
    // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
    
  });

  res.json({ id: session?.url });

}catch(error){
  res.status(500).json({ error: error.message });

}

  
});

// Route to fetch a newly generated SKU
app.get('/api/generate-sku', (req, res) => {

  const newSku = generateSkutoken();
  
  
  res.json({
    success: true,
    sku: newSku
  });
});





export default app;

