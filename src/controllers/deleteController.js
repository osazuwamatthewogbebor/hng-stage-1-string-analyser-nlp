import { db } from "../db/memoryStore.js";


export default (req, res) => {
    const value = req.params.string_value;
    const record = [...db.values()].find(r => r.value === value);
    
    if (!record) return res.status(404).json({ error: "Not found" });
    db.delete(value);
    return res.status(204).send();
};