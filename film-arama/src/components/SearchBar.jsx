import './SearchBar.css';

function SearchBar({ value, onSearch }) {
  return (
    <input
      className='search-bar'
      type='text'
      placeholder='Film Ara...'
      value={value}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
export default SearchBar;
