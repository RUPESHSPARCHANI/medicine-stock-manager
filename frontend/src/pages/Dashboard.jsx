import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import MedicineTable from "../components/MedicineTable";
import MedicineForm from "../components/MedicineForm";

function Dashboard({ user, onLogout }) {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal state for Add / Edit Medicine
  const [showForm, setShowForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const isAdmin = user?.role === "admin";

  // Fetch all medicines when Dashboard loads
  const fetchMedicines = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/medicines");
      if (!Array.isArray(response.data)) {
        setError("Unexpected response from server. Check API URL configuration.");
        setMedicines([]);
        return;
      }
      setMedicines(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        onLogout();
        return;
      }
      setError(err.response?.data?.message || "Failed to load medicines.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Open modal for adding a new medicine
  const handleOpenAdd = () => {
    setEditingMedicine(null);
    setFormError("");
    setShowForm(true);
  };

  // Open modal for editing an existing medicine
  const handleOpenEdit = (medicine) => {
    setEditingMedicine(medicine);
    setFormError("");
    setShowForm(true);
  };

  // Submit Add (POST) or Update (PUT)
  const handleFormSubmit = async (formData) => {
    setSaving(true);
    setFormError("");

    try {
      if (editingMedicine) {
        const res = await api.put(`/medicines/${editingMedicine.id}`, formData);
        setMedicines((prev) =>
          prev.map((m) => (m.id === editingMedicine.id ? res.data.medicine : m))
        );
      } else {
        const res = await api.post("/medicines", formData);
        setMedicines((prev) => [...prev, res.data.medicine]);
      }
      setShowForm(false);
    } catch (err) {
      if (err.response?.status === 401) {
        onLogout();
        return;
      }
      setFormError(err.response?.data?.message || "Could not save medicine.");
    } finally {
      setSaving(false);
    }
  };

  // Update stock quantity only (PATCH)
  const handleUpdateStock = async (id, quantity) => {
    setError("");
    try {
      const res = await api.patch(`/medicines/${id}/stock`, { quantity });
      setMedicines((prev) => prev.map((m) => (m.id === id ? res.data.medicine : m)));
      return true;
    } catch (err) {
      if (err.response?.status === 401) {
        onLogout();
        return false;
      }
      setError(err.response?.data?.message || "Could not update stock.");
      return false;
    }
  };

  // Delete medicine (DELETE)
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from inventory?`)) return;

    setError("");
    try {
      await api.delete(`/medicines/${id}`);
      setMedicines((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      if (err.response?.status === 401) {
        onLogout();
        return;
      }
      setError(err.response?.data?.message || "Could not delete medicine.");
    }
  };

  // Filter medicines by name, category, or manufacturer
  const query = search.trim().toLowerCase();
  const filteredMedicines = medicines.filter((m) => {
    const medName = (m.name || "").toLowerCase();
    const medCat = (m.category || "").toLowerCase();
    const medMfg = (m.manufacturer || "").toLowerCase();
    return medName.includes(query) || medCat.includes(query) || medMfg.includes(query);
  });

  // Inventory summary calculations
  const totalUnits = medicines.reduce((sum, m) => sum + (Number(m.quantity) || 0), 0);
  const lowStockCount = medicines.filter((m) => (Number(m.quantity) || 0) < 25).length;
  const totalValue = medicines.reduce(
    (sum, m) => sum + (Number(m.price) || 0) * (Number(m.quantity) || 0),
    0
  );

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />

      <main className="container">
        <div className="page-header">
          <div>
            <h1>Medicine Inventory</h1>
            <p>
              {isAdmin
                ? "Manage medicines, stock quantities, and pricing."
                : "View current medicine availability and stock levels."}
            </p>
          </div>

          {isAdmin && (
            <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
              + Add Medicine
            </button>
          )}
        </div>

        {/* Summary Cards */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Medicines</div>
            <div className="stat-value">{medicines.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Stock Units</div>
            <div className="stat-value">{totalUnits.toLocaleString("en-IN")}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Low / Out of Stock</div>
            <div className="stat-value">{lowStockCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Inventory Value</div>
            <div className="stat-value">₹{totalValue.toLocaleString("en-IN")}</div>
          </div>
        </section>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Inventory Table Panel */}
        <section className="panel">
          <div className="panel-toolbar">
            <input
              type="text"
              className="search-input"
              placeholder="Search by medicine, category, or manufacturer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button" className="btn btn-secondary btn-sm" onClick={fetchMedicines}>
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="empty-state">Loading medicine inventory...</div>
          ) : (
            <MedicineTable
              medicines={filteredMedicines}
              totalCount={medicines.length}
              isAdmin={isAdmin}
              onEdit={handleOpenEdit}
              onUpdateStock={handleUpdateStock}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      {showForm && (
        <MedicineForm
          initialData={editingMedicine}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
          saving={saving}
          error={formError}
        />
      )}
    </div>
  );
}

export default Dashboard;
