
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    posts: {}
};

const LikeSlice = createSlice({
    name: 'like',
    initialState,
    reducers: {
        getLikes: (state, action) => {
            const { postId, likes } = action.payload;

            if (!state.posts[postId]) {
                state.posts[postId] = {
                    likes: 0,
                    userLike: false,
                    likeId: null
                };
            }

            state.posts[postId].likes = likes;
        },

        deleteLike: (state, action) => {
            const { postId } = action.payload;

            state.posts[postId].userLike = false;
            state.posts[postId].likeId = null;
        },

        getuserLike: (state, action) => {
            const { postId, like } = action.payload;

            if (!state.posts[postId]) {
                state.posts[postId] = {
                    likes: 0,
                    userLike: false,
                    likeId: null
                };
            }

            state.posts[postId].likeId = like?.$id || null;
            state.posts[postId].userLike = !!like;
        }
    }
});

export const { getLikes, deleteLike, getuserLike } = LikeSlice.actions;

export const likeReducer = LikeSlice.reducer;
