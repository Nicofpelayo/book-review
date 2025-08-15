import express from "express";
import bookController from "../controllers/bookController.js";
import reviewController from "../controllers/reviewController.js";
const router = express.Router();

router.get("/", bookController.getBooks); // Listar notas con filtro status
router.get("/:id", bookController.getBookById); // Detalle de nota
router.post("/", bookController.createBook); // Crear nota
router.put("/:id", bookController.updateBook); // Actualizar nota
router.delete("/:id", bookController.deleteBook); // Borrar nota

router.get("/:book_id/reviews", reviewController.getReviewsByBookId);
router.post("/:book_id/reviews", reviewController.createReview);

export default router;
