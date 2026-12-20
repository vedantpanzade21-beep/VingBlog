import {createSlice} from '@reduxjs/toolkit'


const intialState = {
    searchQuery: '',
    allposts: [],
    isSearching: false
}

const searchSlice = createSlice({
    name : 'search',
    initialState : intialState,
    reducers : {
        setSearchQuery: (state , action) => {
            state.searchQuery = action.payload
        },
        setisSearching : (state , action) => {
            state.isSearching = action.payload
        },
        setallpost: (state , action) => {
            state.allposts = action.payload
        },
        clearSearchQuery: (state) => {
            state.searchQuery = ''
        },
        deleteAllSearch: (state) => {
            state.searchQuery = '',
            state.isSearching = false,
            state.allposts = []
        }
    }
})

export const { setSearchQuery , setisSearching , setallpost , deleteAllSearch , clearSearchQuery} = searchSlice.actions

export const searchReducer = searchSlice.reducer