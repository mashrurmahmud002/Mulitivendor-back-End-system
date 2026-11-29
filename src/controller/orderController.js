
import Order from "../model/OrderModel.js";
import orderService from "../service/orderService.js";


export const createOrder = async(req,res)=>{
    const {_id} = req?.user;
    console.log("hello i am here")
    const {items, userId} = req.body;
    const order = await orderService.createOrder(_id, req.body);
    const productIds = items.map(item=>item.productId);
    const productExist = await Order.findOne({userId:userId,"items.productId":{$in:productIds}});
    if(productExist){
        console.log("I am here from productExist")
        return res.status(400).json({message:"Order already added", success:false});
    }
    if(order){
        console.log("I am here from order")
        return res.status(200).json({message:"Order created successfully", success:true, data:{order}});
    }
    else{

        console.log("I am here from error");
        return res.status(400).json({message:"Order not created", success:false})
    }
    
}





export default {
    createOrder
}