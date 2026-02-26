import express from "express";
import {
  registerUser,
  loginUser,
  changePassword,
  deleteUser,
  bookClass   // ⭐ MOVE IMPORT HERE
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/change-password", changePassword);
router.delete("/delete-user", deleteUser);

// ⭐ ADD BOOKING ROUTE HERE
router.post("/book-class", bookClass);

export default router;