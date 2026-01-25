import mongoose from "mongoose";
import Banner from "./models/Banner.js";
import dotenv from "dotenv";

dotenv.config();

const sampleBanners = [
  {
    title: "Chào mừng đến với SIBA",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=400&fit=crop",
    link: "",
    order: 1,
    displayOnHome: true,
  },
  {
    title: "Đặc sản miền Nam",
    image:
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1200&h=400&fit=crop",
    link: "",
    order: 2,
    displayOnHome: true,
  },
  {
    title: "Ẩm thực Việt Nam",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=1200&h=400&fit=crop",
    link: "",
    order: 3,
    displayOnHome: true,
  },
  {
    title: "Món ngon truyền thống",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&h=400&fit=crop",
    link: "",
    order: 4,
    displayOnHome: true,
  },
  {
    title: "Phở bò Hà Nội",
    image:
      "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=1200&h=400&fit=crop",
    link: "",
    order: 5,
    displayOnHome: true,
  },
  {
    title: "Bánh mì Việt Nam",
    image:
      "https://images.unsplash.com/photo-1509727840953-2f56a1f6c4a7?w=1200&h=400&fit=crop",
    link: "",
    order: 6,
    displayOnHome: true,
  },
];

const seedBanners = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
        "mongodb+srv://admin:admin@cluster0.rbrsnyp.mongodb.net/?appName=Cluster0",
    );
    console.log("Connected to MongoDB");

    await Banner.deleteMany({});
    console.log("Cleared existing banners");

    await Banner.insertMany(sampleBanners);
    console.log("Successfully seeded banners");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding banners:", error);
    process.exit(1);
  }
};

seedBanners();
