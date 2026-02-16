import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ExecutiveDashboard from './pages/ExecutiveDashboard';
import HighRiskAlerts from './pages/HighRiskAlerts';
import CustomerRiskDeepDive from './pages/CustomerRiskDeepDive';
import ModelPerformance from './pages/ModelPerformance';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ExecutiveDashboard />} />
          <Route path="alerts" element={<HighRiskAlerts />} />
          <Route path="customer" element={<CustomerRiskDeepDive />} />
          <Route path="model-performance" element={<ModelPerformance />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
