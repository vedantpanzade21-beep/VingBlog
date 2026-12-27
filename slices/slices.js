
import { createSlice } from "@reduxjs/toolkit";
const intialState = {
    status : false,
    userData: null
}
export const authslice = createSlice({
    name:"auth",
   initialState: intialState,
    reducers: {
        login : (state , action) => {
            state.status = true,
            state.userData = action.payload;
        },
        logOut : (state) => {
            state.status = false,
            state.userData = null
        },
        upadateUser : (state , action) => {
            state.userData = {
                ...state.userData,
                ...action.payload
            }
        }
    }
 })

 export const {login , logOut , upadateUser } = authslice.actions;
 export const authreducer = authslice.reducer;