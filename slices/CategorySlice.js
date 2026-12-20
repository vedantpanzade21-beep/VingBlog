import { createSlice } from '@reduxjs/toolkit';
import React from 'react';
const intialState  = {
  categorys: [],
  selectedCategory : "All"
}
const CategorySlice = createSlice( {
    name : 'category',
    initialState:intialState,
    reducers: {
      setAllCategories : (state , aciton) => {
        state.categorys = aciton.payload
      },
      setSelectedCategory : (state , action) => {
        state.selectedCategory = action.payload
      }
    }
})

export const {setAllCategories , setSelectedCategory} = CategorySlice.actions

export const categoryReducer = CategorySlice.reducer
