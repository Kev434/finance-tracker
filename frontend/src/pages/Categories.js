import React, { useState, useEffect } from 'react';
import { categoryAPI } from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    color: '#3498db',
    type: 'EXPENSE'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await categoryAPI.getAll();
      setCategories(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load categories');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await categoryAPI.update(editingId, formData);
      } else {
        await categoryAPI.create(formData);
      }
      
      setFormData({ name: '', color: '#3498db', type: 'EXPENSE' });
      setEditingId(null);
      setShowForm(false);
      fetchCategories();
    } catch (err) {
      alert('Failed to save category');
      console.error(err);
    }
  };

  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      color: category.color,
      type: category.type
    });
    setEditingId(category.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure? This will affect related transactions.')) {
      return;
    }

    try {
      await categoryAPI.delete(id);
      fetchCategories();
    } catch (err) {
      alert('Failed to delete category. It may have related transactions.');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', color: '#3498db', type: 'EXPENSE' });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading categories...</div>;
  if (error) return <div className="error">{error}</div>;

  const incomeCategories = categories.filter(cat => cat.type === 'INCOME');
  const expenseCategories = categories.filter(cat => cat.type === 'EXPENSE');

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Categories</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add Category
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>{editingId ? 'Edit Category' : 'Add Category'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="Category name"
              />
            </div>

            <div className="form-group">
              <label>Color</label>
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option value="INCOME">Income</option>
                <option value="EXPENSE">Expense</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Create'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Income Categories</h2>
        {incomeCategories.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Color</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {incomeCategories.map(category => (
                <tr key={category.id}>
                  <td>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: category.color,
                        borderRadius: '4px'
                      }}
                    />
                  </td>
                  <td>{category.name}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(category)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(category.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No income categories yet</p>
        )}
      </div>

      <div className="card">
        <h2>Expense Categories</h2>
        {expenseCategories.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Color</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenseCategories.map(category => (
                <tr key={category.id}>
                  <td>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: category.color,
                        borderRadius: '4px'
                      }}
                    />
                  </td>
                  <td>{category.name}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(category)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(category.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No expense categories yet</p>
        )}
      </div>
    </div>
  );
};

export default Categories;
