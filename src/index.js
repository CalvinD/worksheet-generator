import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import MultiplicationGenerator from './MultiplicationGenerator';
import DivisionGenerator from './DivisionGenerator';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/multiplication" element={<MultiplicationGenerator />} />
        <Route path="/division" element={<DivisionGenerator />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
