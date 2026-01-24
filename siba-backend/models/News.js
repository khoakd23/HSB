import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: false,
    },
    image: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['general', 'promo_online', 'promo_ended', 'product_update'],
        default: 'general'
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

export default mongoose.model('News', newsSchema);
