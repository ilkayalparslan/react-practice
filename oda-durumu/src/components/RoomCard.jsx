import './RoomCard.css';

const statusLabels = {
  clean: 'Temiz',
  dirty: 'Kirli',
  cleaning: 'Temizleniyor',
  inspected: 'Kontrol Edildi',
};

function RoomCard({ room, dispatch }) {
  const otherStatuses = Object.keys(statusLabels).filter(
    (status) => status !== room.status,
  );

  return (
    <div className='room-card' data-status={room.status}>
      <h3 className='room-card__number'>Oda {room.number}</h3>
      <p className='room-card__status'>{statusLabels[room.status]}</p>

      <div className='room-card__actions'>
        {otherStatuses.map((status) => (
          <button
            key={status}
            className='room-card__btn'
            data-status={status}
            onClick={() =>
              dispatch({ type: 'SET_STATUS', payload: { id:room.id, status} })
            }
          >
            {statusLabels[status]}
          </button>
        ))}
      </div>
    </div>
  );
}
export default RoomCard;
