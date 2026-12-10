import { useEffect, useState } from "react";

const MAX_STOCK = 10000;
const MAX_PRICE = 100000;

function MedicineForm({ initialData, onSubmit, onCancel, saving, error }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    setName(initialData ? initialData.name : "");
    setCategory(initialData ? initialData.category : "");
    setManufacturer(
      initialData && initialData.manufacturer !== "N/A" ? initialData.manufacturer : ""
    );
    setPrice(initialData ? String(initialData.price) : "");
    setQuantity(initialData ? String(initialData.quantity) : "");
    setExpiryDate(
      initialData && initialData.expiryDate !== "N/A" ? initialData.expiryDate : ""
    );
    setLocalError("");
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError("");

    const cleanName = name.trim();
    const cleanCategory = category.trim();
    const numPrice = Number(price);
    const numQuantity = Number(quantity);

    if (!cleanName || !cleanCategory) {
      setLocalError("Medicine name and category cannot be blank.");
      return;
    }

    if (!Number.isFinite(numPrice) || numPrice < 0 || numPrice > MAX_PRICE) {
      setLocalError(`Price must be between 0 and ${MAX_PRICE}.`);
      return;
    }

    if (!Number.isInteger(numQuantity) || numQuantity < 0 || numQuantity > MAX_STOCK) {
      setLocalError(`Stock quantity must be a whole number between 0 and ${MAX_STOCK}.`);
      return;
    }

    onSubmit({
      name: cleanName,
      category: cleanCategory,
      manufacturer: manufacturer.trim() || "N/A",
      price: Math.round(numPrice * 100) / 100,
      quantity: numQuantity,
      expiryDate: expiryDate || "N/A",
    });
  };

  const displayError = localError || error;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{initialData ? "Update Medicine" : "Add New Medicine"}</h2>
          <button type="button" className="link-btn" onClick={onCancel}>
            Close
          </button>
        </div>

        {displayError && <div className="alert alert-error">{displayError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="med-name">Medicine Name *</label>
            <input
              id="med-name"
              type="text"
              maxLength={100}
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
                maxLength={100}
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
                maxLength={100}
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
                max={MAX_PRICE}
                step="0.01"
                placeholder="0 – 100000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="med-quantity">Stock (Max {MAX_STOCK.toLocaleString("en-IN")}) *</label>
              <input
                id="med-quantity"
                type="number"
                min="0"
                max={MAX_STOCK}
                step="1"
                placeholder="0 – 10000"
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
