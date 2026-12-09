// Simple in-memory arrays acting as our Data Storage

const users = [];

const medicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    manufacturer: "Cipla",
    price: 25,
    quantity: 100,
    expiryDate: "2027-08-15",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Antibiotic",
    manufacturer: "Sun Pharma",
    price: 85,
    quantity: 50,
    expiryDate: "2027-05-20",
  },
  {
    id: 3,
    name: "Cetirizine 10mg",
    category: "Allergy",
    manufacturer: "Dr. Reddy's",
    price: 30,
    quantity: 75,
    expiryDate: "2028-01-10",
  },
];

// Counters to give each new user or medicine a unique ID
let nextUserId = 1;
let nextMedicineId = 4;

const getNextUserId = () => nextUserId++;
const getNextMedicineId = () => nextMedicineId++;

module.exports = {
  users,
  medicines,
  getNextUserId,
  getNextMedicineId,
};
