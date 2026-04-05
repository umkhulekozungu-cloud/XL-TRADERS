import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { Markets } from './pages/Markets';
import { Platforms } from './pages/Platforms';
import { Education } from './pages/Education';
import { Signals } from './pages/Signals';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';

// Placeholder components for other pages
const Placeholder = ({ name }: { name: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-black text-white pt-20">
    <div className="text-center">
      <h1 className="text-6xl font-black mb-4 uppercase">{name}</h1>
      <p className="text-muted text-xl">This page is currently under maintenance. Please check back soon.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="register" element={<Register />} />
          <Route path="markets" element={<Markets />} />
          <Route path="platforms" element={<Platforms />} />
          <Route path="education" element={<Education />} />
          <Route path="signals" element={<Signals />} />
          <Route path="accounts" element={<Home />} />
          <Route path="about" element={<Placeholder name="About Us" />} />
          <Route path="contact" element={<Placeholder name="Contact" />} />
          <Route path="login" element={<Placeholder name="Login" />} />
        </Route>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
