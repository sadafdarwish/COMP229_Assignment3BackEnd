import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getContactById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ error: 'Invalid contact id' });
    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createContact = async (req, res) => {
  try {
    const { firstname, lastname, email } = req.body;
    const c = await Contact.create({ firstname, lastname, email });
    res.status(201).json(c);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateContactById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ error: 'Invalid contact id' });
    const { firstname, lastname, email } = req.body;
    const updated = await Contact.findByIdAndUpdate(
      id,
      { firstname, lastname, email },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Contact not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteContactById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ error: 'Invalid contact id' });
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'Contact not found' });
    res.json({ message: 'Contact removed', id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteAllContacts = async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    res.json({ message: 'All contacts removed', deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
