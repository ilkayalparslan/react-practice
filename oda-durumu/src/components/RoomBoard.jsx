import { useReducer } from 'react';
import './RoomBoard.css';
import RoomCard from './RoomCard';
import { rooms as initialRooms } from '../data/rooms';
import { roomsReducer } from '../reducers/roomsReducer';

function RoomBoard() {
  const [rooms, dispatch] = useReducer(roomsReducer, initialRooms);
  return (
    <div className='room-board'>
      <h1 className='room-board__title'>Oda Durumu</h1>
      <div className='room-board__grid'>
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} dispatch={dispatch} />
        ))}
      </div>
    </div>
  );
}
export default RoomBoard;
