
import mongoose from "mongoose";
import cart from "../model/CartModle.js";
import cartService from "../service/CartService.js";


export const addToCart = async(req,res)=>{
    const  {userId, productId, price} = req.body;
    console.log(price,"price");
    

   
    try{
        
    

    const userExist = await cart.findOne({userId:userId, productId:productId});
    if(userExist){
        
        return res.status(400).json({message:"You have already added your product to cart", success:true,});
    }

    if(userId && productId){
        const cart1 = await cartService.addToCart(userId,productId,price);
        
        return res.status(200).json({message:"Product added to cart successfully", success:true, data:{cart1}});

    }
    else{
        return res.status(400).json({message:"Product not added to cart", success:false});
    }
    }
    catch(err){
        
    }
}


export const updateCart = async(req,res)=>{
    const {quantity} = req.body;

    console.log(quantity,"quantity");

    
    
    const id = req.params.id;
    const cart = await cartService.updateCart(id,quantity);
    if(cart){
        return res.status(200).json({message:"Cart updated successfully", success:true, data:{cart}});
    }
    else{
        return res.status(400).json({message:"Cart not updated", success:false});
    }

}

export const getUserCart = async(req,res)=>{

     const {_id} = req?.user;
     
     

     const cart = await cartService.getUserCart(_id);
         
    if(cart){
        return res.status(200).json({message:"Cart fetched successfully", success:true, data:{cart}});
    }
    else{
        return res.status(400).json({message:"Cart not fetched", success:false});
    }

}

export const getUserCart_User = async(req,res)=>{
    const {userId} = req.query;
    const cart1 = await cartService.getUserCart_User(userId) ;
    console.log(cart1,"Helllooooooooooooooooooo")
    if(!cart1){
        return res.status(500).json({
            message:"Internal server Error"
        })
    }
    return res.status(200).json({
        messagge:"data fetched successfully",
        data:{cart1}
    })

    

}

export const deleteFromCart = async(req, res)=>{

    
    const {_id} = req?.user;
    const id = req.params.id;
    

    try{
        if(!_id){
            
            return res.status(400).json({message:"User not found", success:false});
        }
        const cart = await cartService.deleteFromCart(id);
        
        

        
        if(!cart){
            return res.status(400).json({message:"Product not deleted from cart", success:false});
        }
        res.status(200).json({message:"Product deleted from cart successfully", success:true, data:{cart}});

        

    }catch(err){
        
    }
    

}


export const getSubtotal = async(req,res)=>{
    const {_id} = req?.user;
    console.log(_id,"userid");
    const subtotal = await cartService.getSubtotal(_id);

    if(subtotal){
        
        const totalRevenue = await cart.aggregate([
            {
               $match:{userId: new mongoose.Types.ObjectId(_id)}
            },
            
            
            {
                $group:{
                    _id:null,
                    subtotal:{$sum:{
                        $multiply:["$price","$quantity"]
                    }}
                }
            },
            {
                $unwind:"$subtotal"
            },
            { $project: { _id: 0, subtotal: 1 } },

        ])
        const subtotal = totalRevenue[0]?.subtotal ?? 0;
        
        return res.status(200).json({message:"Subtotal fetched successfully", success:true, data:{ subtotal}});
    }
    else{
        return res.status(400).json({message:"Subtotal not fetched", success:false});
    }
   
}





export const getUserCartlength = async(req, res)=>{
    console.log("Hello i am cart length")
    const cartItemLength = await cart.find({userId:req.user?._id}).countDocuments();
    res.status(200).json({message:"Cart length fetched successfully", success:true, data:{cartItemLength}});
}






export default {
    addToCart,
    getUserCart,
    deleteFromCart,
    getUserCartlength,
    updateCart,
    getSubtotal,
    getUserCart_User
}