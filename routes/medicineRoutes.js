const express = require("express");
const {
  getAllMedicines,
  getMedicineById,
  addMedicine,
  updateMedicine,
  updateMedicineStock,
  deleteMedicine,
} = require("../controllers/medicineController");
const { authenticate, isAdmin } = require("../middleware/auth");
const { validateMedicineId, validateMedicine, validateStock } = require("../middleware/validate");

const router = express.Router();

// Staff and Admin can view medicines
router.get("/", authenticate, getAllMedicines);
router.get("/:id", authenticate, validateMedicineId, getMedicineById);

// Only Admin can add, update, change stock, or delete medicines
router.post("/", authenticate, isAdmin, validateMedicine, addMedicine);
router.put("/:id", authenticate, isAdmin, validateMedicineId, validateMedicine, updateMedicine);
router.patch("/:id/stock", authenticate, isAdmin, validateMedicineId, validateStock, updateMedicineStock);
router.delete("/:id", authenticate, isAdmin, validateMedicineId, deleteMedicine);

module.exports = router;
