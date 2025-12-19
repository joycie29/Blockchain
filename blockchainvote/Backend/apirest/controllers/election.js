const Election = require('../models/Election');

exports.createElection = async(req, res) => {
    try {
        const { title, description, startDate, endDate } = req.body;

        if (new Date(startDate) >= new Date(endDate))
            return res.status(400).json({ message: "Invalid election dates" });

        const election = await Election.create({
            title,
            description,
            startDate,
            endDate,
            status: "pending"
        });

        res.json(election);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllElections = async(req, res) => {
    try {
        const elections = await Election.findAll();
        res.json(elections);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getElection = async(req, res) => {
    try {
        const election = await Election.findByPk(req.params.id);
        if (!election) return res.status(404).json({ message: 'Election not found' });

        res.json(election);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateElection = async(req, res) => {
    try {
        const election = await Election.findByPk(req.params.id);
        if (!election) return res.status(404).json({ success: false, message: "Election not found" });

        await election.update(req.body);
        res.json({ success: true, message: "Election updated", data: election });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.deleteElection = async(req, res) => {
    try {
        const election = await Election.findByPk(req.params.id);
        if (!election) return res.status(404).json({ success: false, message: "Election not found" });

        await election.destroy();
        res.json({ success: true, message: "Election deleted" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};