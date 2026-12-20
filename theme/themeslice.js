import {createSlice} from '@reduxjs/toolkit'

const initial = {
    thememode: localStorage.getItem("themes") || "light"
}
 const ThemeSlice = createSlice({
    name: 'theme',
    initialState: initial,
    reducers : {
        changeTheme: (state , action) => {
            state.thememode = action.payload;
              localStorage.setItem("themes" , action.payload);
        }
    }
 })
 export const {changeTheme} = ThemeSlice.actions
export const themeReducer = ThemeSlice.reducer 