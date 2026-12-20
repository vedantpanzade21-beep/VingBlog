import { createSlice } from "@reduxjs/toolkit";

const intialState = {
   comments : []
};

const commentSlice = createSlice({
    name : 'comment',
    initialState: intialState,
    reducers: {
        addComment: (state , action) => {
            state.comments.push(action.payload)
        },
        removeComment : (state , action) => {
          state.comments = state.comments.filter((comment) => comment.$id === action.payload)
        },
        setComment : (state , action) => {
            state.comments = action.payload
        },
        updatetComment: (state , action) => {
            const index = state.comments.findIndex((comment) => comment.$id === action.payload.$id);
            if(index !== -1){
                state.comments[index] = action.payload;
            }
        },
        clearComments : (state) => {
            state.comments = []
        }
    }
});

export const {
  addComment,
  removeComment,
  setComment,
  updatetComment,
  clearComments,
} = commentSlice.actions;

export const commentReducer = commentSlice.reducer;