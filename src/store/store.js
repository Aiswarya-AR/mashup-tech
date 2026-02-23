import { configureStore } from '@reduxjs/toolkit';
import ekomartReducer   from './slices/ekomartSlice';
import marketproReducer from './slices/marketproSlice';
import electroReducer   from './slices/electroSlice';

const store = configureStore({
  reducer: {
    ekomart:   ekomartReducer,
    marketpro: marketproReducer,
    electro:   electroReducer,
  },
});

export default store;
