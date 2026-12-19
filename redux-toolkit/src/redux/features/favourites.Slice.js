import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
    name: "favourites",
    initialState: {
        items: []
    },
    reducers: {
        toggleFavourite(state, action) {
            const exists = state.items.find((item) => item.id === action.payload.id)
            if (exists) {
                state.items = state.items.filter((item) => item.id !== action.payload.id)
            } else {
                state.items.push(action.payload);
            }

        }
    }
})
export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;