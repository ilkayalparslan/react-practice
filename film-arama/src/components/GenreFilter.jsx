import './GenreFilter.css';

const genres = [
  { value: 'all', label: 'Tumu' },
  { value: 'action', label: 'Aksiyon' },
  { value: 'romance', label: 'Romantik' },
  { value: 'comedy', label: 'Komedi' },
  { value: 'horror', label: 'Korku' },
  { value: 'scifi', label: 'Bilim Kurgu' },
  { value: 'drama', label: 'Dram' },
];

function GenreFilter({ value, onSelect }) {
  return (
    <div className='genre-filter'>
      {genres.map((x) => (
        <label key={x.value} className='genre-filter__option'>
          <input
            type='radio'
            name='genre'
            value={x.value}
            checked={value === x.value}
            onChange={() => onSelect(x.value)}
          />
          {x.label}
        </label>
      ))}
    </div>
  );
}
export default GenreFilter;
