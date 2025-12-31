import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import FetchConfig from './pages/FetchConfig';
import UpdateRemark from './pages/UpdateRemark';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Configuration Manager</h1>
            </div>
            <div className="ml-6 flex space-x-4 sm:space-x-8">
              <Link
                to="/"
                className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium ${
                  location.pathname === '/'
                    ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-500'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                Fetch Configuration
              </Link>
              <Link
                to="/update-remark"
                className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium ${
                  location.pathname === '/update-remark'
                    ? 'bg-purple-100 text-purple-700 border-b-2 border-purple-500'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                Update Remark
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<FetchConfig />} />
          <Route path="/update-remark" element={<UpdateRemark />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
