import mongoose from 'mongoose';

const promoCodeSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['amount', 'percent', 'shipping'],
        required: true
    },
    discount: {
        type: Number,
        required: true
    },
    minOrder: {
        type: Number,
        default: 0
    },
    maxDiscount: {
        type: Number,
        default: 0 // 0 means unlimited
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    expirationDate: {
        type: Date
    },
    isActive: {
        type: Boolean,
        default: true
    },
    usageCount: {
        type: Number,
        default: 0
    },
    usageLimit: {
        type: Number,
        default: 0 // 0 means unlimited
    }
}, {
    timestamps: true
});

export default mongoose.model('PromoCode', promoCodeSchema);
