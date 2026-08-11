import Contact from '../models/Contact.js';

export const createContact = async (req, res) => {
  const { name, email, type, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required.' });
  }

  try {
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      type: type?.trim() || 'General',
      message: message.trim(),
    });

    res.status(201).json({ message: 'Contact request saved successfully.', contact });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to save contact request.' });
  }
};
