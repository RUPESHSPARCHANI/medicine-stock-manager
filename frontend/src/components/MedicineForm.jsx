import { useState } from "react";

function MedicineForm({ initialData, onSubmit, onCancel, saving, error }) {
  const [name, setName] = useState(initialData ? initialData.name : "");
  const [category, setCategory] = useState(initialData ? initialData.category : "");
  const [manufacturer, setManufacturer] = useState(
    initialData && initialData.manufacturer !== "N/A" ? initialData.manufacturer : ""
  );
  const [price, setPrice] = useState(initialData ? String(initialData.price) : "");
  const [quantity, setQuantity] = useState(initialData ? String(initialData.quantity) : "");
  const [expiryDate, setExpiryDate] = useState(
    initialData && initialData.expiryDate !== "N/A" ? initialData.expiryDate : ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      category: category.trim(),
      manufacturer: manufacturer.trim() || "N/A",
      price: Number(price),
      quantity: Number(quantity),
      expiryDate: expiryDate || "N/A",
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{initialData ? "Update Medicine" : "Add New Medicine"}</h2>
          <button type="button" className="link-btn" onClick={onCancel}>
            Close
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="med-name">Medicine Name *</label>
            <input
              id="med-name"
              type="text"
              placeholder="e.g. Ibuprofen 400mg"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="med-category">Category *</label>
              <input
                id="med-category"
                type="text"
                placeholder="e.g. Pain Relief"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="med-manufacturer">Manufacturer</label>
              <input
                id="med-manufacturer"
                type="text"
                placeholder="e.g. Cipla"
                value={manufacturer}
                onChange={(e) => setManufacturer(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="med-price">Price (₹) *</label>
              <input
                id="med-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g. 45"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="med-quantity">Stock Quantity *</label>
              <input
                id="med-quantity"
                type="number"
                min="0"
                placeholder="e.g. 100"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="med-expiry">Expiry Date</label>
            <input
              id="med-expiry"
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : initialData ? "Save Changes" : "Add Medicine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MedicineForm;
