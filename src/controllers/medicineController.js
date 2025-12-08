const prisma = require('../prismaclient');

// Get all medicines for the logged-in user
exports.getMedicines = async (req, res) => {
  try {
    const medicines = await prisma.medicine.findMany({
      where: { userId: req.user.userId },
      orderBy: { time: 'asc' }
    });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
};

// Add a new medicine
exports.addMedicine = async (req, res) => {
  try {
    const { name, time } = req.body;
    
    if (!name || !time) {
      return res.status(400).json({ error: 'Name and time are required' });
    }

    const medicine = await prisma.medicine.create({
      data: {
        name,
        time,
        userId: req.user.userId // Link to the user from the token
      }
    });
    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add medicine' });
  }
};

// Delete a medicine
exports.deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Ensure the medicine belongs to the user trying to delete it
    const medicine = await prisma.medicine.findFirst({
      where: { 
        id: parseInt(id), 
        userId: req.user.userId 
      }
    });

    if (!medicine) {
      return res.status(404).json({ error: 'Medicine not found or unauthorized' });
    }

    await prisma.medicine.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Medicine deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
};
// ... existing get, add, delete ...

// UPDATE Medicine
exports.updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, time } = req.body;

    const med = await prisma.medicine.findFirst({ where: { id: parseInt(id), userId: req.user.userId }});
    if (!med) return res.status(404).json({ error: 'Not found' });

    const updated = await prisma.medicine.update({
      where: { id: parseInt(id) },
      data: { name, time }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Error updating medicine' });
  }
};
