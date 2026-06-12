import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter as Router } from "react-router-dom";
import { GlobalContext } from './Context.jsx';
import { HelmetProvider } from 'react-helmet-async';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <GlobalContext>
        <HelmetProvider>
      <App />
      </HelmetProvider>
      </GlobalContext>  
    </Router>
  </React.StrictMode>,
)
