import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    bookmarks : []
}

const bookMarkSlice = createSlice({
    name: 'bookmark',
    initialState:initialState,
    reducers: {
        addBookMark : (state , action) => {
          state.bookmarks.push(action.payload)
        },
        removeBookMark : (state , action) => {
            state.bookmarks = state.bookmarks.filter((bm) => bm?.$id !== action.payload)
        },
        setBookMark : (state , action) => {
            state.bookmarks = action.payload
        },
        clearBookMark : (state) => {
            state.bookmarks = []
        }
    }
})

export const {addBookMark,removeBookMark,setBookMark,clearBookMark} = bookMarkSlice.actions

export const bookMarkReducer = bookMarkSlice.reducer