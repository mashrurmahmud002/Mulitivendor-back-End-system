
import cartRepo from "../repository/CartRepository.js"

export const addToCart = async(userId,productId, price)=>{
    const cart = await cartRepo.addToCart(userId,productId,price);
    return cart;
}

export const getUserCart = async(userId)=>{
    const cart = await cartRepo.getUserCart(userId);
    return cart;
}

export const deleteFromCart = async(id)=>{
    const cart = await cartRepo.deleteFromCart(id);
    return cart;
}

export const updateCart = async(id,quantity)=>{
    const cart = await cartRepo.updateCart(id,quantity);
    return cart 
}

export const getSubtotal = async(userId)=>{
    const cart = await cartRepo.getSubtotal(userId);    
    return cart;
    
}

export const getUserCart_User = async(userId)=>{
     const cart = await cartRepo.getUserCart_User(userId);
     return cart
}



export default {
    addToCart,
    getUserCart,
    deleteFromCart,
    updateCart,
    getSubtotal,
    getUserCart_User
}