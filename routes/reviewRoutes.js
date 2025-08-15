import express from "express";
import ReviewController from "../controllers/reviewController.js";
const router = express.Router();

router.put("/:review_id", ReviewController.updateReview);
router.delete("/:review_id", ReviewController.deleteReview);
router.get("/:review_id", ReviewController.getReviewById);

export default router;
