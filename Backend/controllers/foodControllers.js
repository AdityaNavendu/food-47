import foodModel from "../models/foodModel.js";
import fs from "fs";
const addFood = async (req, res) => {
    let image_filename= req.file ? req.file.filename : null;
    if (!image_filename) {
        return res.status(400).send({ message: "Image is required" });
    }

    const food = new foodModel({
        name: req.body.name,
        image: image_filename,
        price: req.body.price,
        description: req.body.description,
        category: req.body.category,
    });

    try {
        await food.save();
        res.status(200).send({ success: true, message: "Food added successfully" });
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
}
const listFood = async (req, res) => {
    try {
        const food = await foodModel.find();
        res.status(200).send({ message: "Food fetched successfully", food });
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
}
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findByIdAndDelete(req.params.id);
        if (!food) {
            return res.status(404).send({ message: "Food not found" });
        }
        try {
            if (food.image) {
                fs.unlinkSync(`./uploads/${food.image}`);
            }
        } catch (fileErr) {
            // Log and continue even if file removal fails
            console.error('Failed to delete file:', fileErr);
        }
        res.status(200).send({ success: true, data: food });
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
}

export { addFood };
export { listFood };
export { removeFood };