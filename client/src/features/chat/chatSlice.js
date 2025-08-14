import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  messages: [], // Each message: {id, sender, message, time, self}
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: {
      reducer(state, action) {
        state.messages.push(action.payload);
      },
      prepare({ sender, message, time, self }) {
        return {
          payload: {
            id: nanoid(),
            sender,
            message,
            time,
            self: Boolean(self),
          },
        };
      },
    },
    clearChat(state) {
      state.messages = [];
    },
  },
});

export const { addMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;