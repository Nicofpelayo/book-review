import Review from "../models/reviewModel.js";

class ReviewRepository {
  async getReviewsByBook({ book_id }) {
    console.log(book_id);
    const reviews = await Review.find({ book_id });
    return reviews;
  }

  async getReviewById(review_id) {
    const review = await Review.findById(review_id);
    return review;
  }

  async createReview(reviewData) {
    const new_review = new Review(reviewData);
    await new_review.save();
    return new_review;
  }

  async deleteReview(review_id) {
    await Review.findByIdAndDelete(review_id);
  }
  async updateReview(review_id, reviewData) {
    const review = await Review.findByIdAndUpdate(review_id, reviewData, {
      new: true,
    });
    return review;
  }
}

const reviewRepo = new ReviewRepository();
export default reviewRepo;
