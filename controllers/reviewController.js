import reviewService from "../services/reviewService.js";

class ReviewController {
  async getReviewsByBookId(req, res) {
    try {
      const reviews = await reviewService.getReviewsByBookId({
        book_id: req.params.book_id,
      });
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async createReview(req, res) {
    try {
      const review_data = { ...req.body, book_id: req.params.book_id };
      const review = await reviewService.createReview(review_data);
      res.status(201).json(review);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
  async updateReview(req, res) {
    try {
      const review = await reviewService.updateReview(
        req.params.review_id,
        req.body,
        { new: true }
      );
      res.json(review);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
  async deleteReview(req, res) {
    try {
      await reviewService.deleteReview(req.params.review_id);
      res.json({ message: "Review deleted" });
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
  async getReviewById(req, res) {
    try {
      const review = await reviewService.getReviewById(req.params.review_id);
      res.json(review);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
}

const reviewController = new ReviewController();
export default reviewController;
