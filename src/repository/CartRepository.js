

import cart from "../model/CartModle.js";

export const addToCart = async(userId,productId,price)=>{
    const cart1 = await cart.create({userId,productId,price});
    console.log(cart1, "Are you hgapp");
    return cart1;
}

export const getUserCart = async()=>{
    const cart1 = await cart.find({}).populate("productId","title imageArray price quantity");
    return cart1;
}

export const getUserCart_User = async(userId)=>{
     const cart1 = await cart.find({userId:userId});
     return cart1
}

export const deleteFromCart = async(productId)=>{
    
    const cart1 = await cart.findByIdAndDelete(productId);
    return cart1
}

export const updateCart = async(id,quantity)=>{
    
 const cart1 = await cart.findOneAndUpdate({_id:id},{quantity},{returnDocument:"after",runValidators: true});
 return cart1;
    
}

export const getSubtotal = async(userId)=>{
    const cart1 = await cart.findOne({userId:userId});
    return cart1;
}


export default {
    addToCart,
    getUserCart,
    deleteFromCart,
    updateCart,
    getSubtotal,
    getUserCart_User 

}