import Stats from '../models/Stats.js';

// TRACK VISIT (INCREMENT TODAY'S COUNT)
export const trackVisit = async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];

        // Upsert: Find today's entry, if not exists create it, increment visits by 1
        const stat = await Stats.findOneAndUpdate(
            { date: today },
            { $inc: { visits: 1 }, $set: { lastUpdated: new Date() } },
            { new: true, upsert: true }
        );

        res.json({ message: 'Visit tracked', visits: stat.visits });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET TOTAL VISITS
export const getStats = async (req, res) => {
    try {
        const allStats = await Stats.find();
        const totalVisits = allStats.reduce((sum, item) => sum + item.visits, 0);
        res.json({ totalVisits });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
