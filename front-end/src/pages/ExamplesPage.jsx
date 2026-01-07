import { useState, useEffect } from "react";
import { api } from "../lib/api";

function ExamplesPage() {
  const [examples, setExamples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: "", data: "" });
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const fetchExamples = async () => {
    try {
      setLoading(true);
      const data = await api.get("/examples");
      setExamples(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExamples();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        data: formData.data ? JSON.parse(formData.data) : null,
      };

      if (editingId) {
        await api.put(`/examples/${editingId}`, payload);
      } else {
        await api.post("/examples", payload);
      }

      setFormData({ name: "", data: "" });
      setEditingId(null);
      setIsFormOpen(false);
      fetchExamples();
    } catch (err) {
      setError("Failed to save. Check your JSON data format.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      await api.delete(`/examples/${id}`);
      fetchExamples();
    } catch (err) {
      setError("Failed to delete item.");
    }
  };

  const handleEdit = (example) => {
    setFormData({
      name: example.name,
      data: example.data ? JSON.stringify(example.data, null, 2) : "",
    });
    setEditingId(example.id);
    setIsFormOpen(true);
  };

  const resetForm = () => {
    setFormData({ name: "", data: "" });
    setEditingId(null);
    setIsFormOpen(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Examples</h1>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
          + New Item
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      {isFormOpen && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? "Edit Item" : "Create New Item"}</h2>
              <button className="btn-close" onClick={resetForm}>
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter name..."
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="data">Data (JSON)</label>
                <textarea
                  id="data"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                  placeholder='{"key": "value"}'
                  rows={4}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="content">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        ) : examples.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No items yet</h3>
            <p>Create your first item to get started</p>
            <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
              + Create Item
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {examples.map((example) => (
              <div key={example.id} className="card">
                <div className="card-header">
                  <h3 className="card-title">{example.name}</h3>
                  <span className="card-id">#{example.id.slice(0, 8)}</span>
                </div>
                {example.data && (
                  <pre className="card-data">{JSON.stringify(example.data, null, 2)}</pre>
                )}
                <div className="card-footer">
                  <span className="card-date">
                    {new Date(example.createdAt).toLocaleDateString()}
                  </span>
                  <div className="card-actions">
                    <button
                      className="btn btn-icon btn-edit"
                      onClick={() => handleEdit(example)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn btn-icon btn-delete"
                      onClick={() => handleDelete(example.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamplesPage;
