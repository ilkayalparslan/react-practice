import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HotelResultsPage from './pages/HotelResultsPage';
import HotelDetailPage from './pages/HotelDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HotelResultsPage />} />
        <Route path='/hotels/:slug' element={<HotelDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
