import { db } from "../db/memoryStore.js";
import StringAnalyser from "../utils/stringAnalyserUtil.js";


export default (req, res) => {
    
    try {
        const { value } = req.body;

        if (!value) return res.status(400).json({ error: "Missing 'value' field."});

        if (typeof value !== 'string') return res.status(422).json({ error: "Invalid data type for 'value' (must be a string)."});

        const analysisResults = StringAnalyser.analyse(value);
        
        const { sha256_hash } = analysisResults;

        if (db.has(value)) return res.status(409).json({ error: "String already exists in the system" });
        

        const fullPayload = {
            id: sha256_hash,
            value: value,
            properties: analysisResults,
            created_at: new Date().toISOString()
        };

        db.set(value, fullPayload);
        return res.status(201).json(fullPayload);

    } catch (error) {
        return res.satus(500).json({error: error.message});
    };
};