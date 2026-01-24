import News from "../models/News.js";

// GET ALL NEWS
export const getAllNews = async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET SINGLE NEWS
export const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE NEWS
export const createNews = async (req, res) => {
  const { title, description, content } = req.body;
  // If an image file was uploaded via multer, use its public path
  let imagePath = req.body.image || null;
  if (req.file) {
    // Saved under public/uploads/news by route setup
    imagePath = `/uploads/news/${req.file.filename}`;
  }

  const news = new News({
    title,
    description,
    content: content || description,
    image: imagePath,
  });

  try {
    const newNews = await news.save();
    res.status(201).json(newNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE NEWS
export const deleteNews = async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id);
    res.json({ message: "News deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
