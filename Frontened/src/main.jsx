import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "./components/ui/sonner";
import store from "./redux/store.js";
import { Provider } from "react-redux";
// import Navbar from './components/shared/Navbar'

import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

let persistor = persistStore(store);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* <Navbar/> */}
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <App />
        </PersistGate>
      </Provider>
      <Toaster className="bg-green-900" />
    </BrowserRouter>
  </StrictMode>
);
