import { createSlice } from '@reduxjs/toolkit';
const intialState = {
    color: localStorage.getItem('colorpick') || '#0891B2'
}

const ColorSlice = createSlice({
    name: 'colors',
    initialState : intialState,
    reducers: {
        changeColor: (state , action) => {
            state.color = action.payload;

            localStorage.setItem("colorpick" , action.payload)

        }
    }
})

export const {changeColor} = ColorSlice.actions

export const colorReducer = ColorSlice.reducer