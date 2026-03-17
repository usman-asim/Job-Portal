
import { combineReducers,configureStore } from "@reduxjs/toolkit";
import  authslice  from "./authslice.js";
import comapny_slice from "./Company_slice.js"
import JobSlice  from "./jobslice.js";
import application_slice  from "./application.js";
// JobSlice
// application_slice

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'



const persistConfig = {
    key: 'root',
    version: 1,
    storage,
}
const rootReducer = combineReducers({
    auth:authslice,
    job:JobSlice,
   company:comapny_slice,
   application:application_slice
})
const persistedReducer = persistReducer(persistConfig, rootReducer)

const store=configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
});
export default store;