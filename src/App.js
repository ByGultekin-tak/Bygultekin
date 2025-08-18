import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ListingsPage from './pages/ListingsPage';
import ListingDetailPage from './pages/ListingDetailPage';
import ListingCreatePage from './pages/ListingCreatePage';
import ListingEditPage from './pages/ListingEditPage';
import ListingListPage from './pages/ListingListPage';
import PriceSuggestionPage from './pages/PriceSuggestionPage';
import AdminListingsPage from './pages/AdminListingsPage';
import AdminUsersPage from './pages/AdminUsersPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ListingsPage />} />
          <Route path="/listings/new" element={<PrivateRoute><ListingCreatePage /></PrivateRoute>} />
          <Route path="/listings/:id" element={<ListingDetailPage />} />
          <Route path="/listings/:id/edit" element={<PrivateRoute><ListingEditPage /></PrivateRoute>} />
          <Route path="/price-suggestion" element={<PriceSuggestionPage />} />
          <Route path="/admin/listings" element={<PrivateRoute><AdminListingsPage /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute><AdminUsersPage /></PrivateRoute>} />
          <Route path="/my-listings" element={<PrivateRoute><ListingListPage /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
