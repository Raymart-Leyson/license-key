const Key = require("../models/Key");

// Generate a new key
exports.generateKey = async (req, res) => {
  const { key } = req.body;
  try {
    const newKey = await Key.create({ key });
    res.json({ success: true, newKey });
  } catch (error) {
    res.status(400).json({ success: false, message: "Key already exists." });
  }
};

// Validate + use the key
exports.useKey = async (req, res) => {
  const { key } = req.body;

  const found = await Key.findOne({ key });

  if (!found)
    return res.status(404).json({ success: false, message: "Invalid key" });

  if (found.used)
    return res.status(403).json({ success: false, message: "Key already used" });

  found.used = true;
  found.used_at = new Date();
  await found.save();

  res.json({ success: true, message: "Key accepted — one-time use granted" });
};
