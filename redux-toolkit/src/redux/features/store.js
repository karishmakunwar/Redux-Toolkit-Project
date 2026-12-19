
import { configureStore } from '@reduxjs/toolkit'
import searchSlice from './searchSlice'
import favouritesSlice from './favourites.Slice'
import collectionSlice from './collection.Slice'


export const store = configureStore({
    reducer: {
        search: searchSlice,
        favourites: favouritesSlice,
        collection: collectionSlice,

    }

})