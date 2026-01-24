import mongoose from 'mongoose';
import Menu from './models/Menu.js';
import dotenv from 'dotenv';

dotenv.config();

const newItems = [
    // --- FLASH SALE (GIỜ VÀNG) ---
    {
        name: "[FLASH SALE] Cơm Tấm Sườn Bì Chả Đặc Biệt",
        description: "Suất cơm tấm đầy đủ: sườn nướng, bì chả, trứng ốp la, dưa góp.",
        category: "food",
        price: 39000,
        originalPrice: 65000,
        isFlashSale: true,
        soldCount: 156,
        region: "south",
        image: "https://cdn.tgdd.vn/Files/2020/06/15/1263153/bi-quyet-lam-suon-bi-cha-an-com-tam-ngon-nhu-ngoai-hang-202209091054162484.jpg",
        options: ["Cơm thường", "Cơm thêm (+5k)", "Cơm ít"],
        toppings: [
            { name: "Thêm Sườn", price: 20000 },
            { name: "Thêm Chả", price: 10000 },
            { name: "Canh khổ qua", price: 8000 }
        ]
    },
    {
        name: "[FLASH SALE] Bún Đậu Mắm Tôm Mẹt",
        description: "Mẹt bún đậu đầy đủ các loại topping đặc trưng Hà Nội.",
        category: "food",
        price: 29000,
        originalPrice: 45000,
        isFlashSale: true,
        soldCount: 88,
        region: "north",
        image: "https://beptruong.edu.vn/wp-content/uploads/2018/05/bun-dau-mam-tom-ngon.jpg",
        options: ["Bình thường", "Ít bún", "Mắm tôm không cay"],
        toppings: [
            { name: "Thêm Chả cốm", price: 10000 },
            { name: "Thêm Nem chua", price: 12000 },
            { name: "Lòng dồi", price: 15000 }
        ]
    },
    {
        name: "[FLASH SALE] Trà Sữa Thái Xanh Size L",
        description: "Trà sữa thái xanh thơm mát, béo ngậy.",
        category: "drink",
        price: 19000,
        originalPrice: 35000,
        isFlashSale: true,
        soldCount: 210,
        region: "all",
        image: "https://cdn.tgdd.vn/Files/2021/08/11/1374528/cach-lam-tra-sua-thai-xanh-thom-ngon-chuan-vi-don-gian-tai-nha-202108111624536761.jpg",
        options: ["Ít đường", "Bình thường", "Nhiều đường", "Ít đá"],
        toppings: [
            { name: "Trân châu đen", price: 5000 },
            { name: "Thạch phô mai", price: 8000 },
            { name: "Kem cheese", price: 10000 }
        ]
    },
    {
        name: "[FLASH SALE] Cà Phê Sữa Đá Sài Gòn",
        description: "Cà phê pha phin đậm đặc, sữa đặc ngọt ngào.",
        category: "drink",
        price: 12000,
        originalPrice: 25000,
        isFlashSale: true,
        soldCount: 345,
        region: "all",
        image: "https://cdn.tgdd.vn/Files/2020/04/10/1247953/cach-pha-ca-phe-sua-da-ngon-tai-nha-202004100030501865.jpg",
        options: ["Cổ điển", "Bạc xỉu", "Cà phê đen"],
        toppings: [
            { name: "Thêm Shot Cà Phê", price: 10000 },
            { name: "Thêm Sữa Đặc", price: 5000 }
        ]
    },

    // --- MIỀN NAM ---
    {
        name: "Cơm Sườn Non Mật Ong",
        description: "Sườn non nướng mật ong thơm lừng, kèm cơm trắng dẻo và đồ chua.",
        category: "food",
        price: 65000,
        region: "south",
        image: "https://img-global.cpcdn.com/recipes/24e656d091e9f1a2/680x482cq70/com-tâm-sườn-non-nướng-recipe-main-photo.jpg",
        options: ["Cơm thường", "Cơm thêm (+5k)", "Cơm ít"],
        toppings: [
            { name: "Canh chua nhỏ", price: 5000 },
            { name: "Trứng ốp la", price: 10000 },
            { name: "Chả chưng", price: 12000 }
        ]
    },
    {
        name: "Hủ Tiếu Nam Vang",
        description: "Hủ tiếu nước lèo ngọt thanh, tôm tươi, thịt băm, trứng cút.",
        category: "food",
        price: 55000,
        region: "south",
        image: "https://cdn.tgdd.vn/Files/2019/07/26/1181827/cach-nau-hu-tieu-nam-vang-cuc-ngon-chuan-vi-tai-nha-202201211046166164.jpg",
        options: ["Hủ tiếu nước", "Hủ tiếu khô"],
        toppings: [
            { name: "Thêm Tôm", price: 15000 },
            { name: "Thêm Xương ống", price: 20000 },
            { name: "Quẩy giòn", price: 5000 }
        ]
    },
    // --- MIỀN BẮC ---
    {
        name: "Phở Bò Tái Nạm",
        description: "Phở bò gia truyền Hà Nội, nước dùng trong ngọt từ xương, thịt bò mềm.",
        category: "food",
        price: 55000,
        region: "north",
        image: "https://homepage.momocdn.net/blogscontents/momo-upload-api-210604170614-637584231742964283.jpg",
        options: ["Phở thường", "Phở nhiều bánh", "Phở nước béo"],
        toppings: [
            { name: "Quẩy (3 cái)", price: 5000 },
            { name: "Trứng chần", price: 5000 },
            { name: "Thêm Nạm", price: 15000 }
        ]
    },
    // --- MIỀN TRUNG ---
    {
        name: "Bún Bò Huế Đặc Biệt",
        description: "Bún bò Huế đầy đủ topping: nạm, chả, giò heo, huyết.",
        category: "food",
        price: 65000,
        region: "central",
        image: "https://i.ytimg.com/vi/A_o2qfaTgKs/maxresdefault.jpg",
        options: ["Cay vừa", "Cay nhiều", "Không cay"],
        toppings: [
            { name: "Giò heo thêm", price: 20000 },
            { name: "Chả cua thêm", price: 12000 },
            { name: "Huyết thêm", price: 5000 }
        ]
    }
];

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // CLEAR OLD DATA
        await Menu.deleteMany({});
        console.log('Cleared existing menu items');

        // INSERT NEW DATA
        await Menu.insertMany(newItems);
        console.log('Successfully seeded revamped menu with Flash Sale items');

        console.log('Seeding completed');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seed();
