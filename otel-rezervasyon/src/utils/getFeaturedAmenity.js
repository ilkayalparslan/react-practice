const FEATURED_AMENITIES = [
  'Free airport shuttle',
  'Breakfast included',
  'Indoor pool',
  'Spa & hammam',
  'Private pier',
  'Sea view',
  'Rooftop terrace',
  'Full kitchen',
];

export function getFeaturedAmenity(amenities) {
  return FEATURED_AMENITIES.find((featured) => amenities.includes(featured));
}
