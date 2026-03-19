const Note = require("../models/Note");

// Get all notes
exports.getAllNotes = async (req, res) => {
  try {
    const notes = await Note.findAll({
      order: [['tanggal_dibuat', 'DESC']]
    });
    res.status(200).json({ success: true, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a new note
exports.createNote = async (req, res) => {
  try {
    const { judul, isi } = req.body;
    const note = await Note.create({ judul, isi });
    res.status(201).json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update an existing note
exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, isi } = req.body;
    
    const note = await Note.findByPk(id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    
    note.judul = judul;
    note.isi = isi;
    await note.save();
    
    res.status(200).json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a note
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    
    const note = await Note.findByPk(id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    
    await note.destroy();
    
    res.status(200).json({ success: true, message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
