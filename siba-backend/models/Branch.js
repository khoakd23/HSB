import mongoose from 'mongoose';

const branchSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    region: {
        type: String,
        enum: ['north', 'south', 'central'],
        required: true,
    },
    openingHours: {
        type: String,
        default: '06:00 - 22:00'
    }
});

export default mongoose.model('Branch', branchSchema);
