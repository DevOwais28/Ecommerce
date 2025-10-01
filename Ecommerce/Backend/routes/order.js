import express from 'express';
import { createOrder, deleteOrder, getAllOrder } from '../controllers/order.js';

const router = express.Router();    

router.post("/createOrder",createOrder)
router.get("/getAllOrders",getAllOrder)
router.delete("/deleteOrder",deleteOrder)

export default router;