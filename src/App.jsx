import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Step01 from './pages/Step01';
import Step02 from './pages/Step02';
import Step03 from './pages/Step03';
import './style.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Step01 />} />
          <Route path="step02" element={<Step02 />} />
          <Route path="step03" element={<Step03 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
