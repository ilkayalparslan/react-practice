import StarRating from './components/StarRating';
import './App.css';
import { useState } from 'react';

function App() {
  const [userRating, setUserRating] = useState(0);
  return (
    <div className='app'>
      <h1>Star Rating</h1>
      <StarRating
        maxStars={7}
        color='tomato'
        size={24}
        onRate={setUserRating}
      />
      <p>{userRating ? `${userRating} yildiz verdin` : 'Henuz puan yok'}</p>
    </div>
  );
}

export default App;
