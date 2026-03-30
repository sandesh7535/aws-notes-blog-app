import { Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CreateEditPage from './pages/CreateEditPage';
import ViewPostPage from './pages/ViewPostPage';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<DashboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/posts/:id" element={<ViewPostPage />} />

          {/* Protected Routes */}
          <Route 
            path="/create" 
            element={
              <ProtectedRoute>
                <CreateEditPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/edit/:id" 
            element={
              <ProtectedRoute>
                <CreateEditPage />
              </ProtectedRoute>
            } 
          />

          {/* 404 Fallback */}
          <Route 
            path="*" 
            element={
              <div className="container page-content fade-in" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', margin: '40px 0' }}>404</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Page not found.</p>
                <a href="/" className="btn btn-primary">Go Home</a>
              </div>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
