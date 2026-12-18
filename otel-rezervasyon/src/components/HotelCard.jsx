import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { getScoreLabel } from '../utils/getScoreLabel';
import { formatNearby, getNearestHighlight } from '../utils/geo';
import { highlights } from '../data/data';
import './HotelCard.css';
import { getFeaturedAmenity } from '../utils/getFeaturedAmenity';

const POINT_PER_EURO = 0.7;

function HotelCard({ hotel }) {
  const {
    slug,
    name,
    stars,
    reviewScore,
    reviewCount,
    roomTypes,
    amenities,
    badge,
    location,
  } = hotel;

  const minPrice = Math.min(...roomTypes.map((room) => room.price));
  const rewardPoints = Math.round(minPrice * POINT_PER_EURO);
  const featuredAmenity = getFeaturedAmenity(amenities);
  const nearest = getNearestHighlight(location, highlights);
  const nearbyText = formatNearby(nearest.highlight, nearest.meters);
  const navigate = useNavigate();
  const goToDetail = () => {
    navigate(`/hotels/${slug}`);
  };
  return (
    <article
      className='hotel-card'
      role='link'
      tabIndex={0}
      onClick={goToDetail}
      onKeyDown={(e) => {
        if (e.key === 'Enter') goToDetail();
      }}
    >
      <div className='hotel-card__media'>
        <span>Image</span>
        <span>{name}</span>
      </div>
      <div className='hotel-card__body'>
        <div className='hotel-card__header'>
          <h2 className='hotel-card__name'>{name}</h2>
          <span
            className='hotel-card__stars'
            role='img'
            aria-label={`${stars} stars`}
          >
            {'★'.repeat(stars)}
          </span>
        </div>
        <p className='hotel-card__rating'>
          <span className='hotel-card__score'>{reviewScore.toFixed(1)}/10</span>
          <span className='hotel-card__label'>
            {getScoreLabel(reviewScore)}
          </span>
          <span className='hotel-card__reviews'>
            {reviewCount.toLocaleString('en-US')} reviews
          </span>
        </p>
        <p className='hotel-card__nearby'>{nearbyText}</p>
        {featuredAmenity && (
          <p className='hotel-card__amenity'>{featuredAmenity}</p>
        )}
        {badge && <p className='hotel-card__badge'>{badge}</p>}
        <div className='hotel-card__price'>
          <p className='hotel-card__amount'>
            from <strong> {formatPrice(minPrice)}</strong> / night
          </p>
          <p className='hotel-card__taxes'>Includes taxes and fees</p>
          <p className='hotel-card__points'>
            Earn {rewardPoints.toLocaleString('en-US')} points
          </p>
        </div>
      </div>
    </article>
  );
}
export default HotelCard;
