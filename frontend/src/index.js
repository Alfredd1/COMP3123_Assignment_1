import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import App from './App';
import Login from './pages/Login';
import Authentication from './pages/Authentication';
import Home from './pages/Home';
import ViewEmployee from './pages/ViewEmployee';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="*" element={<NotFound />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Authentication />}>
        <Route path="/" element={<App />}>
          <Route path="/emp" element={<Home />} />
          <Route path="/emp/:eid" element={<ViewEmployee />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>,
);
