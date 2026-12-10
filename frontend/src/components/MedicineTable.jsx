import { useState } from "react";

const MAX_STOCK = 10000;

function MedicineTable({ medicines, totalCount, isAdmin, onEdit, onUpdateStock, onDelete }) {
  const [stockEditId, setStockEditId] = useState(null);
  const [stockValue, setStockValue] = useState("");
  const [stockError, setStockError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const startStockEdit = (med) => {
    setStockEditId(med.id);
    setStockValue(String(med.quantity));
    setStockError("");
  };

  const cancelStockEdit = () => {
    setStockEditId(null);
    setStockError("");
  };

  const saveStock = async (id) => {
    setStockError("");
    const numQty = Number(stockValue);

    if (
      stockValue === "" ||
      !Number.isInteger(numQty) ||
      numQty < 0 ||
      numQty > MAX_STOCK
    ) {
      setStockError(`Enter whole number (0–${MAX_STOCK}).`);
      return;
    }

    setUpdatingId(id);
    const ok = await onUpdateStock(id, numQty);
    setUpdatingId(null);

    if (ok) {
      setStockEditId(null);
    }
  };

  const handleStockKeyDown = (e, id) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveStock(id);
    } else if (e.key === "Escape") {
      cancelStockEdit();
    }
  };

  const getStockBadge = (qty) => {
    if (qty === 0) return <span className="stock-pill stock-out">Out of Stock</span>;
    if (qty < 25) return <span className="stock-pill stock-low">Low Stock</span>;
    return <span className="stock-pill stock-ok">In Stock</span>;
  };

  if (medicines.length === 0) {
    return (
      <div className="empty-state">
        {totalCount === 0
          ? "No medicines in inventory yet."
          : "No medicines match your search."}
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Medicine Name</th>
            <th>Category</th>
            <th>Manufacturer</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Expiry Date</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {medicines.map((med) => (
            <tr key={med.id}>
              <td className="num-cell">#{med.id}</td>
              <td style={{ fontWeight: 600 }}>{med.name}</td>
              <td>{med.category}</td>
              <td>{med.manufacturer}</td>
              <td className="num-cell">₹{med.price}</td>
              <td className="num-cell">
                {stockEditId === med.id ? (
                  <div>
                    <div className="stock-edit-inline">
                      <input
                        type="number"
                        min="0"
                        max={MAX_STOCK}
                        step="1"
                        value={stockValue}
                        onChange={(e) => setStockValue(e.target.value)}
                        onKeyDown={(e) => handleStockKeyDown(e, med.id)}
                        disabled={updatingId === med.id}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => saveStock(med.id)}
                        disabled={updatingId === med.id}
                      >
                        {updatingId === med.id ? "..." : "Save"}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={cancelStockEdit}
                        disabled={updatingId === med.id}
                      >
                        Cancel
                      </button>
                    </div>
                    {stockError && (
                      <div style={{ color: "#b91c1c", fontSize: "11px", marginTop: "4px" }}>
                        {stockError}
                      </div>
                    )}
                  </div>
                ) : (
                  med.quantity.toLocaleString("en-IN")
                )}
              </td>
              <td>{getStockBadge(med.quantity)}</td>
              <td className="num-cell">{med.expiryDate}</td>
              {isAdmin && (
                <td>
                  <div className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => startStockEdit(med)}
                    >
                      Stock
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onEdit(med)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(med.id, med.name)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MedicineTable;
