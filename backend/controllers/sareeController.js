const Saree = require("../models/Saree");

exports.createSaree = async (req, res) => {
  try {
    const saree = await Saree.create(req.body);

    res.status(201).json({
      success: true,
      saree,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSarees = async (req, res) => {
  try {
    const { category, search } = req.query;

    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const sarees = await Saree.find(filter)
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      sarees,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSingleSaree = async (req, res) => {
  try {
    const saree = await Saree.findOne({ slug: req.params.slug }).populate(
      "category",
      "name slug"
    );

    if (!saree) {
      return res.status(404).json({ message: "Saree not found" });
    }

    res.json({
      success: true,
      saree,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSaree = async (req, res) => {
  try {
    const saree = await Saree.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!saree) {
      return res.status(404).json({ message: "Saree not found" });
    }

    res.json({
      success: true,
      saree,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSaree = async (req, res) => {
  try {
    const saree = await Saree.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    res.json({
      success: true,
      message: "Saree deleted successfully",
      saree,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};