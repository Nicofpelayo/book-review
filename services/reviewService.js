import reviewRepo from "../repositories/reviewRepository.js";

class ReviewService {
  async getReviewsByBookId(book_id) {
    return await reviewRepo.getReviewsByBook(book_id);
  }
  async getReviewById(reviewId) {
    return await reviewRepo.getReviewById(reviewId);
  }
  async createReview(reviewData) {
    if (
      !reviewData?.rating ||
      !(1 <= Number(reviewData.rating) && Number(reviewData.rating) <= 5)
    ) {
      throw new Error("Rating is required and must be between 1 and 5");
    }
    return await reviewRepo.createReview(reviewData);
  }
  async updateReview(reviewId, reviewData) {
    if (!(1 <= reviewData.rating && reviewData.rating <= 5)) {
      throw new Error("Rating must be between 1 and 5");
    }
    return await reviewRepo.updateReview(reviewId, reviewData);
  }
  async deleteReview(reviewId) {
    // Delete all reviews in review first

    return await reviewRepo.deleteReview(reviewId);
  }
}

const reviewService = new ReviewService();
export default reviewService;
