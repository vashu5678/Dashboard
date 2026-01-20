
import React, { useState } from 'react';
import { ShoppingCart, Package, TrendingUp, AlertTriangle, Search, Plus, Edit2, Trash2, LogOut, Menu, X } from 'lucide-react';


const initialProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 79.99, stock: 45, sales: 234 },
  { id: 2, name: 'Smart Watch', category: 'Electronics', price: 199.99, stock: 8, sales: 156 },
  { id: 3, name: 'Leather Wallet', category: 'Accessories', price: 29.99, stock: 120, sales: 445 },
  { id: 4, name: 'Running Shoes', category: 'Footwear', price: 89.99, stock: 5, sales: 298 },
  { id: 5, name: 'Coffee Maker', category: 'Home', price: 149.99, stock: 32, sales: 187 },
  { id: 6, name: 'Yoga Mat', category: 'Sports', price: 24.99, stock: 78, sales: 312 },
  { id: 7, name: 'Desk Lamp', category: 'Home', price: 39.99, stock: 3, sales: 156 },
  { id: 8, name: 'Backpack', category: 'Accessories', price: 59.99, stock: 64, sales: 223 },
];

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    sales: 0
  });

  // Login handler
  const handleLogin = () => {
    if (loginEmail && loginPassword) {
      setIsAuthenticated(true);
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('dashboard');
    setLoginEmail('');
    setLoginPassword('');
  };

  // Calculate statistics
  const totalSales = products.reduce((sum, p) => sum + (p.price * p.sales), 0);
  const totalOrders = products.reduce((sum, p) => sum + p.sales, 0);
  const lowStockProducts = products.filter(p => p.stock < 10);

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle form input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? parseFloat(value) || '' : value
    }));
  };

  // Add or update product
  const handleSubmit = () => {
    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert('Please fill all fields');
      return;
    }

    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id ? { ...formData, id: p.id } : p
      ));
    } else {
      const newProduct = {
        ...formData,
        id: Math.max(...products.map(p => p.id), 0) + 1,
        sales: 0
      };
      setProducts([...products, newProduct]);
    }
    resetForm();
  };

  // Delete product with confirmation modal
  const [deleteModal, setDeleteModal] = useState({ show: false, productId: null, productName: '' });

  const showDeleteConfirmation = (id, name) => {
    setDeleteModal({ show: true, productId: id, productName: name });
  };

  const handleDelete = () => {
    if (deleteModal.productId) {
      setProducts(products.filter(p => p.id !== deleteModal.productId));
      setDeleteModal({ show: false, productId: null, productName: '' });
    }
  };

  const cancelDelete = () => {
    setDeleteModal({ show: false, productId: null, productName: '' });
  };

  // Edit product
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData(product);
    setShowForm(true);
    setCurrentPage('products');
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: '', category: '', price: '', stock: '', sales: 0 });
    setEditingProduct(null);
    setShowForm(false);
  };

  // Login Page
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-600 mt-2">Sign in to your dashboard</p>
          </div>
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin@example.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-semibold mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Page
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transition-transform duration-300 ease-in-out`}>
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <div className="flex items-center">
            <ShoppingCart className="mr-3" size={28} />
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <X size={24} />
          </button>
        </div>
        <nav className="p-4">
          <button
            onClick={() => { setCurrentPage('dashboard'); setSidebarOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg mb-2 flex items-center transition ${currentPage === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
          >
            <TrendingUp size={20} className="mr-3" />
            Dashboard
          </button>
          <button
            onClick={() => { setCurrentPage('products'); setShowForm(false); setSidebarOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-lg mb-2 flex items-center transition ${currentPage === 'products' ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
          >
            <Package size={20} className="mr-3" />
            Products
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-600 flex items-center mt-8 transition"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white shadow-sm p-4 flex justify-between items-center">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden">
            <Menu size={24} />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">
            {currentPage === 'dashboard' ? 'Dashboard Overview' : 'Product Management'}
          </h2>
          <div className="text-gray-600">Welcome, Admin</div>
        </div>

        {/* Content */}
        <div className="p-6">
          {currentPage === 'dashboard' && (
            <div>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-semibold">Total Sales</p>
                      <p className="text-3xl font-bold text-gray-800 mt-2">${totalSales.toFixed(2)}</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <TrendingUp className="text-green-600" size={28} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-semibold">Total Orders</p>
                      <p className="text-3xl font-bold text-gray-800 mt-2">{totalOrders}</p>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-full">
                      <ShoppingCart className="text-blue-600" size={28} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-semibold">Low Stock Products</p>
                      <p className="text-3xl font-bold text-gray-800 mt-2">{lowStockProducts.length}</p>
                    </div>
                    <div className="bg-red-100 p-3 rounded-full">
                      <AlertTriangle className="text-red-600" size={28} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Low Stock Products Table */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <AlertTriangle className="mr-2 text-red-600" size={24} />
                  Low Stock Alert
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {lowStockProducts.map(product => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{product.name}</td>
                          <td className="px-4 py-3 text-gray-600">{product.category}</td>
                          <td className="px-4 py-3">
                            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                              {product.stock} units
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleEdit(product)}
                              className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                              Restock
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {currentPage === 'products' && !showForm && (
            <div>
              {/* Search and Filter */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <select
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center font-semibold transition"
                  >
                    <Plus size={20} className="mr-2" />
                    Add Product
                  </button>
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Sales</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredProducts.map(product => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-800 font-semibold">{product.name}</td>
                          <td className="px-6 py-4 text-gray-600">{product.category}</td>
                          <td className="px-6 py-4 text-gray-800">${product.price.toFixed(2)}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.stock < 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                              }`}>
                              {product.stock}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{product.sales}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEdit(product)}
                                className="text-blue-600 hover:text-blue-800 p-2 transition"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button
                                onClick={() => showDeleteConfirmation(product.id, product.name)}
                                className="text-red-600 hover:text-red-800 p-2 transition"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {currentPage === 'products' && showForm && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Category</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Price ($)</label>
                    <input
                      type="number"
                      name="price"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Stock Quantity</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleSubmit}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition"
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    onClick={resetForm}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-semibold transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 animate-fadeIn">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-4">
              <AlertTriangle className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-2">Delete Product</h3>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete <span className="font-semibold text-gray-800">"{deleteModal.productName}"</span>? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={cancelDelete}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;