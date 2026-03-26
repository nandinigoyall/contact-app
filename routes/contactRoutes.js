const router = require("express").Router();
const {
  createContact,
  getContacts,
  updateContact,
  deleteContact
} = require("../controllers/contactController");

router.post("/", createContact);
router.get("/", getContacts);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

module.exports = router;