import { useState } from 'react';
import { Navigate, Link, Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Users, FileText, Calendar, Package, Settings, PlusCircle, Edit, Trash2, Search } from 'lucide-react';

// Mock user data
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'patient@example.com', role: 'patient', status: 'active', joinDate: '2025-01-15' },
  { id: 2, name: 'Dr. Sarah Johnson', email: 'doctor@example.com', role: 'doctor', status: 'active', joinDate: '2025-02-10' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin', status: 'active', joinDate: '2025-01-01' },
  { id: 4, name: 'Jane Smith', email: 'jane@example.com', role: 'patient', status: 'active', joinDate: '2025-03-05' },
  { id: 5, name: 'Dr. Michael Chen', email: 'michael@example.com', role: 'doctor', status: 'pending', joinDate: '2025-03-20' }
];

// Mock article data
const mockArticles = [
  { id: 1, title: 'Understanding Blood Pressure Readings', author: 'Dr. James Wilson', status: 'published', date: '2025-06-15', category: 'Heart Health' },
  { id: 2, title: 'The Science of Sleep: Why It Matters', author: 'Dr. Sarah Johnson', status: 'published', date: '2025-06-12', category: 'Mental Health' },
  { id: 3, title: 'Nutrition Myths Debunked', author: 'Dr. Emma Rodriguez', status: 'published', date: '2025-06-10', category: 'Nutrition' },
  { id: 4, title: 'New Research on Vitamin D Supplements', author: 'Dr. Michael Chen', status: 'draft', date: '2025-06-18', category: 'Nutrition' },
  { id: 5, title: 'How to Maintain Heart Health as You Age', author: 'Dr. James Wilson', status: 'review', date: '2025-06-20', category: 'Heart Health' }
];

// Mock appointment data
const mockAppointments = [
  { id: 1, patient: 'John Doe', doctor: 'Dr. Sarah Johnson', date: '2025-06-22', time: '10:00 AM', status: 'scheduled', type: 'video' },
  { id: 2, patient: 'Jane Smith', doctor: 'Dr. Michael Chen', date: '2025-06-23', time: '2:30 PM', status: 'scheduled', type: 'video' },
  { id: 3, patient: 'Robert Brown', doctor: 'Dr. Sarah Johnson', date: '2025-06-21', time: '11:15 AM', status: 'completed', type: 'video' },
  { id: 4, patient: 'Emily Davis', doctor: 'Dr. Emma Rodriguez', date: '2025-06-24', time: '4:00 PM', status: 'canceled', type: 'video' },
  { id: 5, patient: 'Michael Wilson', doctor: 'Dr. Michael Chen', date: '2025-06-25', time: '1:45 PM', status: 'scheduled', type: 'video' }
];

// Mock order data
const mockOrders = [
  { id: 1, patient: 'John Doe', items: 'Aspirin, Multivitamins', total: '$35.99', status: 'delivered', date: '2025-06-15' },
  { id: 2, patient: 'Jane Smith', items: 'Antibiotics, Painkillers', total: '$52.45', status: 'processing', date: '2025-06-18' },
  { id: 3, patient: 'Robert Brown', items: 'Blood Pressure Medication', total: '$67.20', status: 'shipped', date: '2025-06-17' },
  { id: 4, patient: 'Emily Davis', items: 'Allergy Medication, Nasal Spray', total: '$41.75', status: 'delivered', date: '2025-06-14' },
  { id: 5, patient: 'Michael Wilson', items: 'Insulin, Test Strips', total: '$128.50', status: 'processing', date: '2025-06-19' }
];

// Dashboard Component
const Dashboard = () => {
  const { theme } = useTheme();
  
  const stats = [
    { title: 'Total Users', value: '245', icon: <Users size={24} className="text-blue-500" />, change: '+12%' },
    { title: 'Articles', value: '58', icon: <FileText size={24} className="text-purple-500" />, change: '+5%' },
    { title: 'Appointments', value: '183', icon: <Calendar size={24} className="text-green-500" />, change: '+18%' },
    { title: 'Orders', value: '97', icon: <Package size={24} className="text-orange-500" />, change: '+7%' }
  ];
  
  return (
    <div>
      <h1 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
            <div className="flex justify-between items-start">
              <div>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{stat.title}</p>
                <h3 className={`text-2xl font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-md ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                {stat.icon}
              </div>
            </div>
            <p className={`mt-2 text-sm ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Recent Appointments</h2>
            <Link 
              to="/admin/appointments" 
              className={`text-sm ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
            >
              View all
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Patient</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Doctor</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Date</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockAppointments.slice(0, 3).map((appointment) => (
                  <tr key={appointment.id} className={`border-b ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{appointment.patient}</td>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{appointment.doctor}</td>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{appointment.date}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        appointment.status === 'scheduled' 
                          ? theme === 'dark' ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'
                          : appointment.status === 'completed'
                            ? theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                            : theme === 'dark' ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Recent Orders</h2>
            <Link 
              to="/admin/orders" 
              className={`text-sm ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
            >
              View all
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Order ID</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Patient</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Total</th>
                  <th className={`px-4 py-2 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.slice(0, 3).map((order) => (
                  <tr key={order.id} className={`border-b ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>#{order.id}</td>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{order.patient}</td>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{order.total}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        order.status === 'delivered' 
                          ? theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                          : order.status === 'shipped'
                            ? theme === 'dark' ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'
                            : theme === 'dark' ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Users Management Component
const UsersManagement = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  
  // Filter users based on search query and selected role
  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === '' || user.role === selectedRole;
    
    return matchesSearch && matchesRole;
  });
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Users Management</h1>
        <button 
          className={`px-4 py-2 rounded-md ${
            theme === 'dark'
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-green-500 hover:bg-green-600'
          } text-white flex items-center transition duration-200`}
        >
          <PlusCircle size={16} className="mr-2" />
          Add User
        </button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
          </div>
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 rounded-md ${
              theme === 'dark' 
                ? 'bg-slate-800 text-white placeholder-gray-400 border-slate-600'
                : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
            } border focus:outline-none focus:ring-2 focus:ring-green-500`}
          />
        </div>
        
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className={`p-2 rounded-md ${
            theme === 'dark'
              ? 'bg-slate-800 text-white border-slate-600'
              : 'bg-white text-gray-900 border-gray-300'
          } border focus:outline-none focus:ring-2 focus:ring-green-500`}
        >
          <option value="">All Roles</option>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      
      <div className={`rounded-lg overflow-hidden ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Name</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Email</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Role</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Status</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Join Date</th>
                <th className={`px-6 py-3 text-right text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'dark' ? 'divide-gray-600' : 'divide-gray-200'}`}>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className={`px-6 py-4 whitespace-nowrap ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{user.name}</td>
                  <td className={`px-6 py-4 whitespace-nowrap ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{user.email}</td>
                  <td className={`px-6 py-4 whitespace-nowrap`}>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.role === 'admin' 
                        ? theme === 'dark' ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-800'
                        : user.role === 'doctor'
                          ? theme === 'dark' ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'
                          : theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap`}>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'active' 
                        ? theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                        : theme === 'dark' ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{user.joinDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className={`text-blue-600 hover:text-blue-900 mr-3 ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : ''}`}>
                      <Edit size={16} />
                    </button>
                    <button className={`text-red-600 hover:text-red-900 ${theme === 'dark' ? 'text-red-400 hover:text-red-300' : ''}`}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Articles Management Component
const ArticlesManagement = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  
  // Filter articles based on search query and selected status
  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         article.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === '' || article.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Articles Management</h1>
        <button 
          className={`px-4 py-2 rounded-md ${
            theme === 'dark'
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-green-500 hover:bg-green-600'
          } text-white flex items-center transition duration-200`}
        >
          <PlusCircle size={16} className="mr-2" />
          New Article
        </button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search size={20} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
          </div>
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 rounded-md ${
              theme === 'dark' 
                ? 'bg-slate-800 text-white placeholder-gray-400 border-slate-600'
                : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
            } border focus:outline-none focus:ring-2 focus:ring-green-500`}
          />
        </div>
        
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className={`p-2 rounded-md ${
            theme === 'dark'
              ? 'bg-slate-800 text-white border-slate-600'
              : 'bg-white text-gray-900 border-gray-300'
          } border focus:outline-none focus:ring-2 focus:ring-green-500`}
        >
          <option value="">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="review">Review</option>
        </select>
      </div>
      
      <div className={`rounded-lg overflow-hidden ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-gray-50'}`}>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Title</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Author</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Category</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Status</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Date</th>
                <th className={`px-6 py-3 text-right text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === 'dark' ? 'divide-gray-600' : 'divide-gray-200'}`}>
              {filteredArticles.map((article) => (
                <tr key={article.id}>
                  <td className={`px-6 py-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{article.title}</td>
                  <td className={`px-6 py-4 whitespace-nowrap ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{article.author}</td>
                  <td className={`px-6 py-4 whitespace-nowrap`}>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      article.category === 'Heart Health' 
                        ? theme === 'dark' ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
                        : article.category === 'Mental Health'
                          ? theme === 'dark' ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-800'
                          : theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                    }`}>
                      {article.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap`}>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      article.status === 'published' 
                        ? theme === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                        : article.status === 'draft'
                          ? theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'
                          : theme === 'dark' ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {article.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{article.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className={`text-blue-600 hover:text-blue-900 mr-3 ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : ''}`}>
                      <Edit size={16} />
                    </button>
                    <button className={`text-red-600 hover:text-red-900 ${theme === 'dark' ? 'text-red-400 hover:text-red-300' : ''}`}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Main Admin Panel Component
const AdminPanel = () => {
  const { user, isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();
  
  // Check if user is authenticated and is an admin
  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/auth" replace />;
  }
  
  // Admin navigation items
  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <Settings size={20} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Articles', path: '/admin/articles', icon: <FileText size={20} /> },
    { name: 'Appointments', path: '/admin/appointments', icon: <Calendar size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <Package size={20} /> }
  ];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
      {/* Admin Sidebar */}
      <div className={`rounded-xl shadow-sm overflow-hidden ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}>
        <div className={`p-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-green-50'}`}>
          <h2 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Admin Panel</h2>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center p-3 rounded-md transition-colors ${
                      isActive
                        ? theme === 'dark'
                          ? 'bg-green-900 text-white'
                          : 'bg-green-100 text-green-800'
                        : theme === 'dark'
                          ? 'text-gray-300 hover:bg-slate-600'
                          : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      
      {/* Admin Content */}
      <div className={`rounded-xl p-6 ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'} shadow-sm`}>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="articles" element={<ArticlesManagement />} />
          <Route path="appointments" element={<div><h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Appointments Management</h1></div>} />
          <Route path="orders" element={<div><h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Orders Management</h1></div>} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminPanel;