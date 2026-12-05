import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import App from './App';
import Login from './pages/Login';
import Authentication from './pages/Authentication';
import Home from './pages/Home';
import AddEmployee from './pages/AddEmployee';
import ViewEmployee from './pages/ViewEmployee';
import UpdateEmployee from './pages/Update Employee';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import './index.css';
import { StoreProvider } from './store/StoreContext';

createRoot(document.getElementById('root')).render(
  <StoreProvider>
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Authentication />}>
          <Route path="/" element={<App />}>
            <Route index element={<Navigate to="/emp" replace />} />
            <Route path="/emp" element={<Home />} />
            <Route path="/emp/add" element={<AddEmployee />} />
            <Route path="/emp/:eid" element={<ViewEmployee />} />
            <Route path="/emp/:eid/edit" element={<UpdateEmployee />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StoreProvider>,
);
