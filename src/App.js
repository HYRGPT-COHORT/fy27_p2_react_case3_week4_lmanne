import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ProtectedRoute from './Components/ProtectedRoute';
import HomePage from './Pages/HomePage';
import RegisterPage from './Pages/RegisterPage';
import LoginPage from './Pages/LoginPage';
import ProductsPage from './Pages/ProductsPage';
import ProductDetailsPage from './Pages/ProductDetailsPage';
import CartPage from './Pages/CartPage';
import CheckoutPage from './Pages/CheckoutPage';
import OrderHistoryPage from './Pages/OrderHistoryPage';
import NotFoundPage from './Pages/NotFoundPage';

function App() {
  const savedUser = localStorage.getItem('user');
  const [user, setUser] = useState(
    savedUser ? JSON.parse(savedUser) : null
  );

  return (
    <BrowserRouter>
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header user={user} setUser={setUser} />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage setUser={setUser} />} />
            <Route path="/products" element={<ProductsPage user={user} />} />
            <Route
              path="/products/:id"
              element={<ProductDetailsPage user={user} />}
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute user={user}>
                  <CartPage user={user} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute user={user}>
                  <CheckoutPage user={user} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute user={user}>
                  <OrderHistoryPage user={user} />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;