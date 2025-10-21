import { db } from "../db/memoryStore.js";


export default (req, res) => {
    const value = req.params.string_value;
    const hasValue = db.has(value);

    if (!hasValue) return res.status(404).json({ error: "String does not exist in the system" });
    return res.json(db.get(value));
};