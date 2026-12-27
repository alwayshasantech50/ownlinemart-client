import { Star } from "lucide-react";

const ReviewStars = ({ rating = 0, size = 17 }) => {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));

  return (
    <div
      role="img"
      aria-label={`${value} out of 5 stars`}
      className="flex items-center gap-1"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          aria-hidden="true"
          className={
            star <= value
              ? "fill-amber-400 text-amber-400"
              : "text-base-content/20"
          }
        />
      ))}
    </div>
  );
};

export default ReviewStars;
