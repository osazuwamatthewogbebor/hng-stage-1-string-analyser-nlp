import { db } from "../db/memoryStore.js";
import { parseNaturalQuery } from "../utils/nlpParser.js";


export default (req, res) => {
    try {
        const { query } = req.query;
        if (!query) return res.status(400).json({ error: "Missing 'query'" });
        const parsed = parseNaturalQuery(query);

        const q = parsed.parsed_filters;
        let results = [...db.values()];

        if (q.is_palindrome !== undefined)
            results = results.filter(r => r.properties.is_palindrome === q.is_palindrome);
        if (q.word_count !== undefined)
            results = results.filter(r => r.properties.word_count === q.word_count);
        if (q.min_length !== undefined)
            results = results.filter(r => r.properties.length >= q.min_length);
        if (q.contains_characters)
            results = results.filter(r => r.bvalue.includes(q.contains_characters));

        res.json({ data: results, count: results.length, interpreted_query: parsed});

    } catch (error) {
        if (error.message.includes("Unable")) return res.status(400).json({ error: error.message });
        return res.status(422).json({ error: error.message });
    };
};