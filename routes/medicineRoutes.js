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
const { validateMedicine, validateStock } = require("../middleware/validate");

const router = express.Router();

// Staff and Admin can view medicines
router.get("/", authenticate, getAllMedicines);
router.get("/:id", authenticate, getMedicineById);

// Only Admin can add, update, change stock, or delete medicines
router.post("/", authenticate, isAdmin, validateMedicine, addMedicine);
router.put("/:id", authenticate, isAdmin, validateMedicine, updateMedicine);
router.patch("/:id/stock", authenticate, isAdmin, validateStock, updateMedicineStock);
router.delete("/:id", authenticate, isAdmin, deleteMedicine);

module.exports = router;
