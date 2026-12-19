import { createSlice } from "@reduxjs/toolkit";

const collectionSlice = createSlice({
    name: "collections",
    initialState: {
        items: []
    },
    reducers: {
        toggleCollection(state, action) {
            const exists = state.items.find((item) => item.id === action.payload.id)
            if (exists) {
                state.items = state.items.filter((item) => item.id !== action.payload.id)
            } else {
                state.items.push(action.payload);
            }

        }
    }
})
export const { toggleCollection } = collectionSlice.actions;
export default collectionSlice.reducer;