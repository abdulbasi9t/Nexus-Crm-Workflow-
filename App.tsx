
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './views/Home/Home';
import Admin from './views/Admin/Admin';
import PublicForm from './views/PublicForm/PublicForm';

const App: React.FC = () => {
  return (
    <Router>
      <div className="antialiased text-gray-900 selection:bg-blue-100 selection:text-blue-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Admin />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/form" element={<PublicForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
