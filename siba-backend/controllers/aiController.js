import { GoogleGenerativeAI } from "@google/generative-ai";
import Menu from "../models/Menu.js";
import dotenv from 'dotenv';
dotenv.config();

export const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ message: "Message is required" });
        }

        // 1. Fetch Menu Data
        let menuItems = [];
        try {
            menuItems = await Menu.find({});
        } catch (dbErr) {
            console.error("DB Error:", dbErr.message);
        }

        const menuContext = menuItems.map(item =>
            `- ${item.name} (${item.price}đ): ${item.description || 'Ngon'}.`
        ).join('\n');

        const systemPrompt = `
        Bạn là Trợ lý Ẩm thực ảo của nhà hàng "Cơm Ngon Siba".
        Tư vấn món dựa trên thực đơn sau:
        ${menuContext}
        
        Trả lời ngắn gọn, thân thiện, dùng emoji. Khách hỏi: "${message}"
        `;

        // 2. Real AI Mode
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ message: "Chưa cấu hình GEMINI_API_KEY trong .env" });
        }

        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            // Use the exact model ID verified from the listModels diagnostic
            const primaryModel = "gemini-flash-latest";
            const model = genAI.getGenerativeModel({ model: primaryModel });

            console.log(`DEBUG: Calling Gemini with: ${primaryModel}`);
            const result = await model.generateContent(systemPrompt);
            const response = await result.response;
            return res.json({ reply: response.text() });

        } catch (aiErr) {
            console.warn(`Primary model failed: ${aiErr.message}`);

            // Try the 2.0 version which was also in the list
            try {
                const fallbackModel = "gemini-2.0-flash";
                console.log(`DEBUG: Retrying with fallback: ${fallbackModel}`);
                const genAI = new GoogleGenerativeAI(apiKey);
                const model = genAI.getGenerativeModel({ model: fallbackModel });
                const result = await model.generateContent(systemPrompt);
                const response = await result.response;
                return res.json({ reply: response.text() });
            } catch (retryErr) {
                console.error("All AI models failed:", retryErr.message);
                let finalMsg = retryErr.message;
                if (retryErr.message.includes("429")) {
                    finalMsg = "Hết hạn mức (Quota Exceeded). Vui lòng thử lại sau 1 phút.";
                }
                return res.status(500).json({ message: finalMsg });
            }
        }

    } catch (error) {
        console.error("Serious Server Error:", error);
        res.status(500).json({ message: "Lỗi Server: " + error.message });
    }
};
