import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
  getAllCategories,
} from "../controllers/productController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { multipleUpload } from "../middleware/multer.js";

const router = express.Router();

router.get("/categories", getAllCategories);
router.post("/create", isAuthenticated, multipleUpload, createProduct);
router.get("/all", getAllProducts);
router.get("/my-products", isAuthenticated, getMyProducts);
router.get("/:id", getProductById);
router.put("/update/:id", isAuthenticated, multipleUpload, updateProduct);
router.delete("/delete/:id", isAuthenticated, deleteProduct);
router.get("/my-products", isAuthenticated, getMyProducts);

export default router;
