import Feedback from '../models/Feedback.js';

export const createFeedback = async (req, res) => {
    try {
        const { fullName, email, phone, content } = req.body;
        const feedback = new Feedback({
            fullName,
            email,
            phone,
            content
        });
        await feedback.save();
        res.status(201).json({ message: 'Phản hồi đã được gửi thành công. Cảm ơn bạn!', feedback });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateFeedbackStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!feedback) return res.status(404).json({ message: 'Không tìm thấy phản hồi' });
        res.json({ message: 'Cập nhật trạng thái thành công', feedback });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findByIdAndDelete(req.params.id);
        if (!feedback) return res.status(404).json({ message: 'Không tìm thấy phản hồi' });
        res.json({ message: 'Đã xóa phản hồi' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
