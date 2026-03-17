
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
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
            <Route path="/apply-seller" element={<ApplySeller />} />
            <Route path="/admin/users" element={<UserScreen />} />
            <Route path="/seller/dashboard" element={<SellerDashboard />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/subscriptions" element={<SubscriptionScreen />} />
            <Route path="/admin/subscriptions" element={<SubscriptionList />} />
            <Route path="/chatbot" element={<ChatbotScreen />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
