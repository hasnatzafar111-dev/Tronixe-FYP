import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Star } from "lucide-react";
import { postReview, deleteReview } from "../../store/slices/productSlice";

const ReviewsContainer = ({ product, productReviews }) => {
  const { authUser } = useSelector((state) => state.auth);
  const { isReviewDeleting, isPostingReview } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const reviewData = { rating, comment };
    dispatch(postReview({ productId: product.id, review: reviewData }));
  };

  return (
    <>
      {authUser && (
        <form onSubmit={handleReviewSubmit} className="mb-8 space-y-4 glass-card p-6">
          <h4 className="text-lg font-semibold text-foreground">Leave a Review</h4>
          <div className="flex items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setRating(i + 1)}
                className={`text-2xl sm:text-3xl ${i < rating ? "text-yellow-400" : "text-gray-300"} transition-colors hover:scale-110`}
                aria-label={`Rate ${i + 1} stars`}
              >
                {i < rating ? "★" : "☆"}
              </button>
            ))}
          </div>
          <textarea
            className="w-full p-3 rounded-lg border border-border bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Write your review here..."
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!rating || !comment.trim()}
          >
            {isPostingReview ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      <h3 className="text-xl font-semibold text-foreground mb-6">Customer Reviews</h3>
      {productReviews && productReviews.length > 0 ? (
        <div className="space-y-6">
          {productReviews.map((review) => (
            <div key={review.review_id} className="glass-card p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={review.reviewer?.avatar?.url || "/avatar-placeholder.png"}
                  alt={review.reviewer?.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-2">
                    <h4 className="font-semibold text-foreground">
                      {review.reviewer?.name}
                    </h4>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(review.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-2 text-sm sm:text-base">{review.comment}</p>
                  {authUser?.id === review.reviewer?.id && (
                    <button
                      onClick={() =>
                        dispatch(
                          deleteReview({
                            productId: product.id,
                            reviewId: review.review_id,
                          })
                        )
                      }
                      className="mt-4 flex items-center space-x-2 px-4 py-2 rounded-lg glass-card hover:glow-on-hover text-destructive hover:text-destructive-foreground group transition-all"
                    >
                      {isReviewDeleting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span className="text-sm">Deleting...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-sm">Delete Review</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-8 text-center">
          <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
        </div>
      )}
    </>
  );
};

export default ReviewsContainer;
