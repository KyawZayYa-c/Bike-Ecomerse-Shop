import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom";
import {Provider} from "react-redux";
import store from "@/store/store.js";
import {Toaster} from "@/components/ui/toaster.jsx";

// Send auth cookies (including cross-site cookies in production) with every request.
axios.defaults.withCredentials = true;


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <Provider store={store}>
          <App />
          <Toaster />
      </Provider>
  </BrowserRouter>



)
