import express from "express";
import {
  createBook,
  getBookById,
  getBooks,
  updateBook,
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/:id", getBookById);
router.post("/", createBook);
router.put("/:id", updateBook);
// TODO: Add DELETE route
router.delete("/:id", (req, res) => {
  res.status(501).json({ message: "Delete book functionality not implemented yet" });
});   


export default router;
