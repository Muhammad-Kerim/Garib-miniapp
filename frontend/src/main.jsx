import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import products from './data/products.json'
import productLinks from './data/productLinks.json'
import { getLaunchPath } from './lib/deepLink.js'
import './index.css'

const launchPath = getLaunchPath(window.location, window.Telegram?.WebApp, products, productLinks)
if (launchPath) {
  // Keep Telegram launch data available to the SDK; route only once before mount.
  window.history.replaceState(window.history.state, '', launchPath + window.location.search + window.location.hash)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
