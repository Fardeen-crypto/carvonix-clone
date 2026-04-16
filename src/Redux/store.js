import { configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./Login/LoginSlice";
import { fetchChatApi } from "./Services/ChatPageApis";
import { fetchLoginApi } from "./Services/LoginPageApis";
import { fetchMainApi } from "./Services/MainPageApis";
import { fetchMessengerApi } from "./Services/MessengerPageApis";
import { fetchNavBarApi } from "./Services/NavBarApis";
import { fetchProfileApi } from "./Services/ProfilePageApis";
import { fetchGarageApi } from "./Services/GaragePageApis";
import { fetchVehicleApi } from "./Services/VehiclePageApis";
import { fetchCrewApi } from "./Services/CrewPageApis";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["auth"],
};

const reducer = combineReducers({
  auth: authReducer,
  [fetchMainApi.reducerPath]: fetchMainApi.reducer,
  [fetchProfileApi.reducerPath]: fetchProfileApi.reducer,
  [fetchGarageApi.reducerPath]: fetchGarageApi.reducer,
  [fetchChatApi.reducerPath]: fetchChatApi.reducer,
  [fetchLoginApi.reducerPath]: fetchLoginApi.reducer,
  [fetchMessengerApi.reducerPath]: fetchMessengerApi.reducer,
  [fetchNavBarApi.reducerPath]: fetchNavBarApi.reducer,
  [fetchVehicleApi.reducerPath]: fetchVehicleApi.reducer,
  [fetchCrewApi.reducerPath]: fetchCrewApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, reducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(
      fetchProfileApi.middleware,
      fetchGarageApi.middleware,
      fetchChatApi.middleware,
      fetchLoginApi.middleware,
      fetchMessengerApi.middleware,
      fetchMainApi.middleware,
      fetchNavBarApi.middleware,
      fetchVehicleApi.middleware,
      fetchCrewApi.middleware
    );
  },
});
