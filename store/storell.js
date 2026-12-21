
import {configureStore} from '@reduxjs/toolkit'
import { authreducer } from '../slices/slices'
import { themeReducer } from '../theme/themeslice'
import { colorReducer } from '../theme/colorslice'
import { searchReducer } from '../slices/SearchSlice'
import { categoryReducer } from '../slices/CategorySlice'
import { likeReducer } from '../slices/likeSlice'
import { commentReducer } from '../slices/commentSlice'
import {bookMarkReducer} from '../slices/bookMarkSlice'
export const store = configureStore({
    reducer: {
       auth:authreducer,
       theme:themeReducer,
       colors: colorReducer,
       search:searchReducer,
       category:categoryReducer,
       like :likeReducer,
       comment:commentReducer,
       bookmark:bookMarkReducer
    }
})
