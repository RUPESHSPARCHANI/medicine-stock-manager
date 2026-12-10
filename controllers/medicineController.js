const { medicines, getNextMedicineId } = require("../data/store");

// 1. Get all medicines (accessible by staff & admin)
const getAllMedicines = (req, res) => {
  res.status(200).json(medicines);
};

// 2. Get one medicine by its ID (accessible by staff & admin)
const getMedicineById = (req, res) => {
  const id = Number(req.params.id);
  const medicine = medicines.find((m) => m.id === id);

  if (!medicine) {
    return res.status(404).json({ message: "Medicine not found." });
  }

  res.status(200).json(medicine);
};

// 3. Add a new medicine (admin only)
const addMedicine = (req, res) => {
  const { name, category, manufacturer, price, quantity, expiryDate } = req.body;

  const cleanManufacturer =
    typeof manufacturer === "string" && manufacturer.trim() ? manufacturer.trim() : "N/A";
  const cleanExpiry =
    typeof expiryDate === "string" && expiryDate.trim() ? expiryDate.trim() : "N/A";

  const newMedicine = {
    id: getNextMedicineId(),
    name: name.trim(),
    category: category.trim(),
    manufacturer: cleanManufacturer,
    price: Math.round(Number(price) * 100) / 100,
    quantity: Number(quantity),
    expiryDate: cleanExpiry,
  };

  medicines.push(newMedicine);

  res.status(201).json({
    message: "Medicine added successfully.",
    medicine: newMedicine,
  });
};

// 4. Update full details of a medicine (admin only)
const updateMedicine = (req, res) => {
  const id = Number(req.params.id);
  const medicine = medicines.find((m) => m.id === id);

  if (!medicine) {
    return res.status(404).json({ message: "Medicine not found." });
  }

  const { name, category, manufacturer, price, quantity, expiryDate } = req.body;

  medicine.name = name.trim();
  medicine.category = category.trim();
  medicine.manufacturer =
    typeof manufacturer === "string" && manufacturer.trim() ? manufacturer.trim() : "N/A";
  medicine.price = Math.round(Number(price) * 100) / 100;
  medicine.quantity = Number(quantity);
  medicine.expiryDate =
    typeof expiryDate === "string" && expiryDate.trim() ? expiryDate.trim() : "N/A";

  res.status(200).json({
    message: "Medicine updated successfully.",
    medicine,
  });
};

// 5. Update only the stock quantity of a medicine (admin only)
const updateMedicineStock = (req, res) => {
  const id = Number(req.params.id);
  const medicine = medicines.find((m) => m.id === id);

  if (!medicine) {
    return res.status(404).json({ message: "Medicine not found." });
  }

  medicine.quantity = Number(req.body.quantity);

  res.status(200).json({
    message: "Stock quantity updated successfully.",
    medicine,
  });
};

// 6. Delete a medicine (admin only)
const deleteMedicine = (req, res) => {
  const id = Number(req.params.id);
  const index = medicines.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Medicine not found." });
  }

  const deletedMedicine = medicines.splice(index, 1)[0];

  res.status(200).json({
    message: "Medicine deleted successfully.",
    medicine: deletedMedicine,
  });
};

module.exports = {
  getAllMedicines,
  getMedicineById,
  addMedicine,
  updateMedicine,
  updateMedicineStock,
  deleteMedicine,
};
