import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'; 

import App, { Main, Country } from "./App"
import './index.css'


createRoot(document.getElementById('root')).render(
  <>
  <App name="Alex" />
  <Main age={25} />
  <App country="UK" />
  </>
);
