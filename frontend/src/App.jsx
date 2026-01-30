import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Home from './pages/public/Home'; // Updated import

// Placeholder pages
// const Home = () => <div className="p-10">Hero / Projects / Skills</div>; // Removed placeholder
const ProjectDetails = () => <div className="p-10">Project Details</div>;
const Login = () => <div className="p-10">Admin Login</div>;
const Dashboard = () => <div className="p-10">Admin Dashboard</div>;

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="project/:slug" element={<ProjectDetails />} />
        </Route>

        {/* Admin Routes (will add protection later) */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
