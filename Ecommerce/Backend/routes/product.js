import express from 'express';
import { createProduct, deleteProduct, getAllProducts, updateProduct } from '../controllers/product.js';

const router = express.Router();    

router.post("/addProduct",createProduct)
router.get("/getAllProducts",getAllProducts)
router.put("/updateProduct",updateProduct)
router.delete("/deleteProduct",deleteProduct)

export default router;