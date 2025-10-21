import { db } from "../db/memoryStore.js";


export default (req, res) => {
    try {
        let results = [...db.values()];
        const { is_palindrome, min_length, max_length, word_count, contains_character } = req.query;
        const filters_applied = {};

        if (is_palindrome !== undefined) {
            results = results.filter(r => r.properties.is_palindrome === (is_palindrome === "true"));
            filters_applied.is_palindrome = is_palindrome === "true";
        };

        if (min_length) {
            results = results.filter(r => r.properties.length >= Number(min_length));
            filters_applied.min_length = Number(min_length);
        };

        if (max_length) {
            results = results.filter(r => r.properties.length <= Number(max_length));
            filters_applied.max_length = Number(max_length);
        };

        if (word_count) {
            results = results.filter(r => r.properties.word_count === Number(word_count));
            filters_applied.word_count = Number(word_count);
        };

        if (contains_character) {
            results = results.filter(r => r.value.includes(contains_character));
            filters_applied.contains_character = contains_character;
        };

        res.status(200).json({ data: results, count: results.length, filters_applied });

    } catch (error) {
        res.status(400).json({ error: "Invalid query parameter values or types" });
    };
};