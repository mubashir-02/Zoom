import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/landing';
import Authentication from './pages/authentication';


function App() {
  return ( 
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          < Route path="/auth" element={<Authentication />} />
        </Routes>
      </Router>
    </>
   );
}

export default App;
