import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { HelpRequest } from './pages/HelpRequest';
import { ProcedureOverview } from './pages/ProcedureOverview';
import { ProcedureDetail } from './pages/ProcedureDetail';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/help-request' element={<HelpRequest />} />
      <Route path='/procedures' >
        <Route index element={<ProcedureOverview />} />
        <Route path=':category' element={<ProcedureDetail />} />
      </Route>

    </Routes>
  );
}

export default App;
