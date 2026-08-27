import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import { placeOrder } from "../controllers/cartController.js";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/", verifyToken, getCart);
router.post("/add", verifyToken, addToCart);
router.put("/update", verifyToken, updateCartItem);
router.delete("/remove/:productId", verifyToken, removeFromCart);
router.post("/order", verifyToken, placeOrder);

export default router;




























// import express from "express";
// import ContactController from "../controllers/contactController.js";

// const router = express.Router();

// router.post("/cart", ContactController);

// export default router;