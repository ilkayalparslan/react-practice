export function roomsReducer(state, action) {
  switch (action.type) {
    case 'SET_STATUS':
      return state.map((room) =>
        room.id === action.payload.id
          ? { ...room, status: action.payload.status }
          : room,
      );
    default:
      return state;
  }
}
