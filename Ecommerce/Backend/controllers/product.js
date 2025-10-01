import { v2 as cloudinary } from 'cloudinary'
import ProductModel from '../models/product.js';
import fs from 'fs';

const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;
        let imagePath = req.file?.path;
        let url;
        let imageId;
        if (imagePath) {
            const imageUpload = await cloudinary.uploader.upload(imagePath);
            url = imageUpload?.secure_url
            imageId = imageUpload?.public_id
            fs.unlinkSync(imagePath);
        }

        const product = new ProductModel({
            name,
            price,
            description,
            imageId,
            image: url
        })
        await product.validate();
        const response = await product.save();
        res.send({
            response,
            message: 'New Product Added Successfully'
        })

    } catch (error) {
        res.send({
            message: error
        })
    }

};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;  
        const { name, price, description } = req.body;
        let imagePath = req.file?.path;
        let url;
        let imageId;  
        if (imagePath) {
            const imageUpload = await cloudinary.uploader.upload(imagePath);
            url = imageUpload?.secure_url
            imageId = imageUpload?.public_id
        }
        const product = await ProductModel.findById(id);
        if (!product) {
            return res.status(404).send({ message: 'Product not found' });
        }
        product.name = name || product.name;
        product.price = price || product.price;
        product.description = description || product.description;
        product.imageId = imageId || product.imageId;
        product.image = url || product.image;   
        await product.validate();
        const response = await product.save();
        res.send({
            response,
            message: 'Product Updated Successfully'
        });
    } catch (error) {
        res.send({
            message: error.message
        });                      


    }
}

const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find({});
        res.send(products);
    } catch (error) {
        res.send({
            message: error.message
        });
    }       
}; 

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;  
        const product = await ProductModel.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).send({ message: 'Product not found' });
        }   
        res.send({
            message: 'Product Deleted Successfully'
        });
    }
    catch (error) {
        res.send({
            message: error.message
        });
    }
};

export { createProduct , updateProduct ,deleteProduct ,getAllProducts};