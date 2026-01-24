import PromoCode from '../models/PromoCode.js';

// --- ADMIN FUNCTIONS ---

export const createPromoCode = async (req, res) => {
    try {
        const promoCode = new PromoCode(req.body);
        await promoCode.save();
        res.status(201).json(promoCode);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllPromoCodes = async (req, res) => {
    try {
        const promoCodes = await PromoCode.find();
        res.json(promoCodes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deletePromoCode = async (req, res) => {
    try {
        const promoCode = await PromoCode.findByIdAndDelete(req.params.id);
        if (!promoCode) {
            return res.status(404).json({ message: 'Promo code not found' });
        }
        res.json({ message: 'Promo code deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- USER FUNCTIONS ---

export const validatePromoCode = async (req, res) => {
    try {
        const { code, orderAmount } = req.body;

        // Tìm code
        const promo = await PromoCode.findOne({
            code: code.toUpperCase(),
            isActive: true
        });

        if (!promo) {
            return res.status(404).json({ message: 'Mã giảm giá không tồn tại hoặc đã hết hạn' });
        }

        // Check expiration
        if (promo.expirationDate && new Date() > new Date(promo.expirationDate)) {
            return res.status(400).json({ message: 'Mã giảm giá đã hết hạn' });
        }

        // Check usage limit
        if (promo.usageLimit > 0 && promo.usageCount >= promo.usageLimit) {
            return res.status(400).json({ message: 'Mã giảm giá đã hết lượt sử dụng' });
        }

        // Check min order
        if (orderAmount < promo.minOrder) {
            return res.status(400).json({
                message: `Đơn hàng tối thiểu phải từ ${promo.minOrder.toLocaleString('vi-VN')}₫`
            });
        }

        res.json(promo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getActivePromoCodes = async (req, res) => {
    try {
        const now = new Date();
        const promos = await PromoCode.find({
            isActive: true,
            $or: [
                { expirationDate: { $exists: false } },
                { expirationDate: { $gt: now } }
            ]
        });
        res.json(promos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
