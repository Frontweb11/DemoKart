import Product from "../models/productModel.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to delete image files from disk
const deleteImageFiles = (imageArray) => {
  if (!imageArray || imageArray.length === 0) return;
  for (const img of imageArray) {
    const filePath = path.join(process.cwd(), img.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

// ------------------- Create Product -------------------
export const createProduct = async (req, res) => {
  try {
    // Check authentication
    if (!req.user || !req.user._id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { productName, productDesc, productPrice, category, brand, stock } =
      req.body;

    // Validate required fields
    if (!productName || !productDesc || !productPrice || !category) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: productName, productDesc, productPrice, category",
      });
    }

    // Handle images
    let productImages = [];
    if (req.files && req.files.length > 0) {
      productImages = req.files.map((file) => ({
        url: `/uploads/products/${file.filename}`,
        public_id: file.filename,
      }));
    }

    const newProduct = new Product({
      userId: req.user._id,
      productName,
      productDesc,
      productImg: productImages,
      productPrice: Number(productPrice),
      category,
      brand: brand || "",
      stock: stock ? Number(stock) : 0,
    });

    await newProduct.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("Create product error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ------------------- Get All Products (with filters & pagination) -------------------
export const getAllProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      minPrice,
      maxPrice,
    } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { productName: { $regex: search, $options: "i" } },
        { productDesc: { $regex: search, $options: "i" } },
      ];
    }
    if (minPrice || maxPrice) {
      filter.productPrice = {};
      if (minPrice) filter.productPrice.$gte = Number(minPrice);
      if (maxPrice) filter.productPrice.$lte = Number(maxPrice);
    }

    const skip = (page - 1) * limit;
    const products = await Product.find(filter)
      .populate("userId", "firstname lastname email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);

    return res.status(200).json({
      success: true,
      products,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get all products error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- Get Single Product by ID -------------------
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate(
      "userId",
      "firstname lastname email",
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get product by ID error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- Update Product -------------------
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      productName,
      productDesc,
      productPrice,
      category,
      brand,
      stock,
      isActive,
    } = req.body;
    const userId = req.user._id;

    let product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Authorization: only owner or admin
    if (
      product.userId.toString() !== userId.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this product",
      });
    }

    // Handle image updates
    let productImages = product.productImg;
    if (req.files && req.files.length > 0) {
      // Delete old images from disk
      deleteImageFiles(product.productImg);
      // Create new image entries
      productImages = req.files.map((file) => ({
        url: `/uploads/products/${file.filename}`,
        public_id: file.filename,
      }));
    }

    // Update fields
    product.productName = productName || product.productName;
    product.productDesc = productDesc || product.productDesc;
    product.productPrice = productPrice || product.productPrice;
    product.category = category || product.category;
    product.brand = brand || product.brand;
    product.stock = stock !== undefined ? stock : product.stock;
    product.isActive = isActive !== undefined ? isActive : product.isActive;
    product.productImg = productImages;

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- Delete Product (Hard Delete) -------------------
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Authorization: only owner or admin
    if (
      product.userId.toString() !== userId.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this product",
      });
    }

    // Delete image files from disk
    deleteImageFiles(product.productImg);

    // Remove product from database
    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- Get Products by Logged-in User (Seller) -------------------
export const getMyProducts = async (req, res) => {
  try {
    const userId = req.user._id;
    const products = await Product.find({ userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("Get my products error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Product.distinct("category", {
      category: { $ne: "" },
    });

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
