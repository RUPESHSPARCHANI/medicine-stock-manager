import { useState } from "react";

function MedicineTable({ medicines, isAdmin, onEdit, onUpdateStock, onDelete }) {
  const [stockEditId, setStockEditId] = useState(null);
  const [stockValue, setStockValue] = useState("");

  const startStockEdit = (med) => {
    setStockEditId(med.id);
    setStockValue(String(med.quantity));
  };

  const saveStock = async (id) => {
    if (stockValue === "" || Number(stockValue) < 0) return;
    await onUpdateStock(id, Number(stockValue));
    setStockEditId(null);
  };

  const getStockBadge = (qty) => {
    if (qty === 0) return <span className="stock-pill stock-out">Out of Stock</span>;
    if (qty < 25) return <span className="stock-pill stock-low">Low Stock</span>;
    return <span className="stock-pill stock-ok">In Stock</span>;
  };

  if (medicines.length === 0) {
    return <div className="empty-state">No medicines match your search.</div>;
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
                  <div className="stock-edit-inline">
                    <input
                      type="number"
                      min="0"
                      value={stockValue}
                      onChange={(e) => setStockValue(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => saveStock(med.id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setStockEditId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  med.quantity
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
