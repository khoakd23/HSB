import Banner from "../models/Banner.js";

// GET ALL BANNERS
export const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ order: 1 });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET HOME BANNERS (only active and displayOnHome)
export const getHomeBanners = async (req, res) => {
  try {
    const banners = await Banner.find({
      isActive: true,
      displayOnHome: true,
    }).sort({ order: 1 });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET SINGLE BANNER
export const getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE BANNER
export const createBanner = async (req, res) => {
  const { title, image, link, order, displayOnHome } = req.body;
  let localImagePath = null;

  if (req.file) {
    localImagePath = `/uploads/banners/${req.file.filename}`;
  }

  const banner = new Banner({
    title,
    image: localImagePath || image || "",
    localImage: localImagePath,
    link,
    order: parseInt(order) || 0,
    displayOnHome:
      displayOnHome !== undefined
        ? displayOnHome === "true" || displayOnHome === true
        : true, // default to true
  });

  try {
    const newBanner = await banner.save();
    res.status(201).json(newBanner);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE BANNER
export const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    const { title, image, link, isActive, order, displayOnHome } = req.body;
    if (title) banner.title = title;
    if (image) banner.image = image;
    if (link !== undefined) banner.link = link;
    if (isActive !== undefined) banner.isActive = isActive;
    if (order !== undefined) banner.order = order;
    if (displayOnHome !== undefined)
      banner.displayOnHome = displayOnHome === "true" || displayOnHome === true;

    if (req.file) {
      banner.localImage = `/uploads/banners/${req.file.filename}`;
      banner.image = banner.localImage;
    }

    const updatedBanner = await banner.save();
    res.json(updatedBanner);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE BANNER
export const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner not found" });

    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: "Banner deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
