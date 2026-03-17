
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import SignIn from './screens/SignIn';
import SignUp from './screens/SignUp';
import ApplySeller from './screens/ApplySeller';
import UserScreen from './screens/UserScreen';
import SellerDashboard from './screens/SellerDashboard';
import UserProfile from './screens/UserProfile';
import SubscriptionScreen from './screens/SubscriptionScreen';
import SubscriptionList from './screens/SubscriptionList';
import ChatbotScreen from './screens/ChatbotScreen';

function App() {
  return (
    <Router>
      <Header />
      <main className="py-3">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/service/:id" element={<DetailScreen />} />
            <Route path="/login" element={<SignIn />} />
            <Route path="/register" element={<SignUp />} />
            <Route
              path="/apply-seller"
              element={(
                <ProtectedRoute>
                  <ApplySeller />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/admin/users"
              element={(
                <ProtectedRoute allowedRoles={['Admin']}>
                  <UserScreen />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/seller/dashboard"
              element={(
                <ProtectedRoute allowedRoles={['Seller']}>
                  <SellerDashboard />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/profile"
              element={(
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/subscriptions"
              element={(
                <ProtectedRoute>
                  <SubscriptionScreen />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/admin/subscriptions"
              element={(
                <ProtectedRoute allowedRoles={['Admin']}>
                  <SubscriptionList />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/chatbot"
              element={(
                <ProtectedRoute>
                  <ChatbotScreen />
                </ProtectedRoute>
              )}
            />
          </Routes>
        </div>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
