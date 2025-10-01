import OrderModel from '../models/order.js';

const createOrder = (req, res) => {
    try {
    const {user, orderItems, totalPrice} = req?.body;
    const newOrder = new OrderModel({
        user,
        orderItems,
        totalPrice
    })
    newOrder.validate();
    const response = newOrder.save()
    return res.send({
        message: 'Order Created Successfully',
        order: response?._id
    })
    } catch (error) {
        return res.send({
            message: error
        })
    }
}

const deleteOrder = (req, res) => {
    try {
        const { id } = req?.query;      
        OrderModel.findByIdAndDelete(id);
        return res.send({       
            message: "Order Deleted Successfully"
        })
    }
    catch (error) {
        return res.send({
            message: error
        })
    }
}

const getAllOrder = (_, res) => {
    try {
        const allOrders = OrderModel.find({})
            .populate('user')
            .populate('orderItems.product');
        return res.send({
            data: allOrders,
            message: 'Orders Fetched Successfully'
        })
    } catch (error) {
        return res.send({
            message: error
        })
    }
}
export { createOrder, deleteOrder, getAllOrder };