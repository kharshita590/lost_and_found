import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api.js';

const emptyForm = {
  itemName: '',
  description: '',
  type: 'Lost',
  location: '',
  date: '',
  contactInfo: '',
};

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'add'

  // Fetch all items
  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/items');
      setItems(data);
    } catch (err) {
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Search handler
  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('name', searchTerm);
      if (filterType) params.append('type', filterType);
      const { data } = await API.get(`/items/search?${params.toString()}`);
      setItems(data);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilterType('');
    fetchItems();
  };

  // Form handlers
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    setSubmitting(true);
    try {
      if (editId) {
        await API.put(`/items/${editId}`, formData);
        setFormSuccess('Item updated successfully!');
        setEditId(null);
      } else {
        await API.post('/items', formData);
        setFormSuccess('Item reported successfully!');
      }
      setFormData(emptyForm);
      fetchItems();
      setActiveTab('all');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setFormData({
      itemName: item.itemName,
      description: item.description,
      type: item.type,
      location: item.location,
      date: item.date?.slice(0, 10),
      contactInfo: item.contactInfo,
    });
    setFormError('');
    setFormSuccess('');
    setActiveTab('add');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await API.delete(`/items/${id}`);
      fetchItems();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setFormData(emptyForm);
    setFormError('');
    setFormSuccess('');
    setActiveTab('all');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isOwner = (item) => item.postedBy?._id === user.id || item.postedBy === user.id;

  return (
    <div className="dashboard-wrapper">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid px-4">
          <span className="navbar-brand fw-bold fs-5">
            <i className="bi bi-search-heart me-2"></i>Lost &amp; Found
          </span>
          <div className="d-flex align-items-center gap-3">
            <span className="text-white-50 d-none d-sm-inline">
              <i className="bi bi-person-circle me-1"></i>{user.name}
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1"></i>Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid px-4 py-4">
        {/* Stats row */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="stat-card bg-primary text-white">
              <div className="stat-num">{items.length}</div>
              <div className="stat-label">Total Items</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-danger text-white">
              <div className="stat-num">{items.filter(i => i.type === 'Lost').length}</div>
              <div className="stat-label">Lost Items</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-success text-white">
              <div className="stat-num">{items.filter(i => i.type === 'Found').length}</div>
              <div className="stat-label">Found Items</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="stat-card bg-warning text-dark">
              <div className="stat-num">{items.filter(i => isOwner(i)).length}</div>
              <div className="stat-label">My Reports</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              <i className="bi bi-grid me-1"></i>All Items
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'add' ? 'active' : ''}`}
              onClick={() => { setActiveTab('add'); setEditId(null); setFormData(emptyForm); setFormError(''); setFormSuccess(''); }}
            >
              <i className="bi bi-plus-circle me-1"></i>
              {editId ? 'Edit Item' : 'Report Item'}
            </button>
          </li>
        </ul>

        {/* ── ALL ITEMS TAB ── */}
        {activeTab === 'all' && (
          <>
            {/* Search Bar */}
            <div className="search-bar mb-4">
              <div className="row g-2 align-items-end">
                <div className="col-12 col-md-5">
                  <label className="form-label fw-semibold">Search by Name</label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="bi bi-search"></i></span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search item name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                </div>
                <div className="col-12 col-md-3">
                  <label className="form-label fw-semibold">Filter by Type</label>
                  <select
                    className="form-select"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="Lost">Lost</option>
                    <option value="Found">Found</option>
                  </select>
                </div>
                <div className="col-6 col-md-2">
                  <button className="btn btn-primary w-100" onClick={handleSearch}>
                    <i className="bi bi-search me-1"></i>Search
                  </button>
                </div>
                <div className="col-6 col-md-2">
                  <button className="btn btn-outline-secondary w-100" onClick={clearSearch}>
                    <i className="bi bi-x-circle me-1"></i>Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Items Grid */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2 text-muted">Loading items...</p>
              </div>
            ) : items.length === 0 ? (
              <div className="empty-state">
                <i className="bi bi-inbox fs-1 text-muted"></i>
                <p className="mt-2 text-muted">No items found. Be the first to report!</p>
                <button className="btn btn-primary mt-2" onClick={() => setActiveTab('add')}>
                  <i className="bi bi-plus me-1"></i>Report Item
                </button>
              </div>
            ) : (
              <div className="row g-3">
                {items.map((item) => (
                  <div className="col-12 col-md-6 col-xl-4" key={item._id}>
                    <div className="item-card h-100">
                      <div className="item-card-header">
                        <span className={`badge ${item.type === 'Lost' ? 'bg-danger' : 'bg-success'} fs-6`}>
                          <i className={`bi ${item.type === 'Lost' ? 'bi-question-circle' : 'bi-check-circle'} me-1`}></i>
                          {item.type}
                        </span>
                        {isOwner(item) && (
                          <span className="badge bg-warning text-dark ms-1">My Post</span>
                        )}
                      </div>
                      <h5 className="item-name">{item.itemName}</h5>
                      <p className="item-desc text-muted">{item.description}</p>
                      <div className="item-meta">
                        <div><i className="bi bi-geo-alt text-primary me-1"></i>{item.location}</div>
                        <div><i className="bi bi-calendar text-primary me-1"></i>
                          {new Date(item.date).toLocaleDateString('en-IN')}
                        </div>
                        <div><i className="bi bi-telephone text-primary me-1"></i>{item.contactInfo}</div>
                        <div><i className="bi bi-person text-primary me-1"></i>
                          {item.postedBy?.name || 'Unknown'}
                        </div>
                      </div>
                      {isOwner(item) && (
                        <div className="item-actions mt-3">
                          <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleEdit(item)}
                          >
                            <i className="bi bi-pencil me-1"></i>Edit
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(item._id)}
                          >
                            <i className="bi bi-trash me-1"></i>Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── ADD / EDIT TAB ── */}
        {activeTab === 'add' && (
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="form-card">
                <h4 className="mb-4">
                  <i className={`bi ${editId ? 'bi-pencil-square' : 'bi-plus-circle'} me-2 text-primary`}></i>
                  {editId ? 'Update Item' : 'Report a Lost / Found Item'}
                </h4>

                {formError && (
                  <div className="alert alert-danger py-2">
                    <i className="bi bi-exclamation-triangle me-2"></i>{formError}
                  </div>
                )}
                {formSuccess && (
                  <div className="alert alert-success py-2">
                    <i className="bi bi-check-circle me-2"></i>{formSuccess}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-8">
                      <label className="form-label">Item Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="itemName"
                        placeholder="e.g. Blue Water Bottle"
                        value={formData.itemName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label">Type *</label>
                      <select
                        className="form-select"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                      >
                        <option value="Lost">Lost</option>
                        <option value="Found">Found</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-control"
                        name="description"
                        rows={3}
                        placeholder="Describe the item in detail..."
                        value={formData.description}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label">Location *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        placeholder="e.g. Library, Block-A"
                        value={formData.location}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label">Date *</label>
                      <input
                        type="date"
                        className="form-control"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Contact Info *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="contactInfo"
                        placeholder="Phone number or email"
                        value={formData.contactInfo}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="d-flex gap-2 mt-4">
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? (
                        <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                      ) : editId ? (
                        <><i className="bi bi-check2 me-1"></i>Update Item</>
                      ) : (
                        <><i className="bi bi-plus me-1"></i>Report Item</>
                      )}
                    </button>
                    {editId && (
                      <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
