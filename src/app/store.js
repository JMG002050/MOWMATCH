import { configureStore } from "@reduxjs/toolkit";
import serviceRequestReducer, {
  migrateServiceRequestState,
} from "../features/serviceRequest/serviceRequestSlice";

const STORAGE_KEY = "mowmatch_service_request";

function loadServiceRequestState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) return undefined;

    return {
      serviceRequest: migrateServiceRequestState(JSON.parse(savedState)),
    };
  } catch (error) {
    console.error("Could not load saved MowMatch state:", error);
    return undefined;
  }
}

function saveServiceRequestState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.serviceRequest));
  } catch (error) {
    console.error("Could not save MowMatch state:", error);
  }
}

export const store = configureStore({
  reducer: {
    serviceRequest: serviceRequestReducer,
  },
  preloadedState: loadServiceRequestState(),
});

store.subscribe(() => {
  saveServiceRequestState(store.getState());
});
