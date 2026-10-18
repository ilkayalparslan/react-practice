import { useState } from 'react';

function StarRating({ maxStars = 5, color = '#f5b301', size = 40, onRate }) {
  const starts = Array.from({ length: maxStars }, (_, i) => i + 1);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const active = hover || rating;
  return (
    <div className='star-rating' onMouseLeave={() => setHover(0)}>
      {starts.map((n) => (
        <span
          key={n}
          className='star'
          onClick={() => {
            setRating(n);
            onRate?.(n);
          }}
          onMouseEnter={() => setHover(n)}
          style={{ color: n <= active ? color : undefined, fontSize: size }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
export default StarRating;
