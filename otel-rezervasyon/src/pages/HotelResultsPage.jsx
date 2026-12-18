import { hotels } from '../data/data';
import HotelCard from '../components/HotelCard';
import './HotelResultsPage.css';

function HotelResultsPage() {
  return (
    <main className='hotel-results'>
      <header className='hotel-results__header'>
        <h1 className='hotel-results__title'>Hotels in Istanbul</h1>
        <p className='hotel-results__count'>{hotels.length} properties</p>
      </header>
      <div className='hotel-results__list'>
        {hotels.map((x) => (
          <HotelCard key={x.id} hotel={x} />
        ))}
      </div>
    </main>
  );
}
export default HotelResultsPage;
