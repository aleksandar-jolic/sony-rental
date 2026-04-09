import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Rent from '../pages/Rent.jsx';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';

function AppRouter() {
    return ( 
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rent" element={<Rent />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Routes>
     );
}

export default AppRouter;