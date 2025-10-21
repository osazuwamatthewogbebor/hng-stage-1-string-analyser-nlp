
export function parseNaturalQuery(query) {
    const result = { parsed_filters: {} };
    const text = query.toLowerCase();
    const decoded = decodeURIComponent(query)

    if (/\bpalindrom(?:e|ic)?\b/i.test(text)) result.parsed_filters.is_palindrome = true;
    
    if (/\b(single|one)\s+word\b/i.test(text) || /\bone word\b/i.test(text)) result.parsed_filters.word_count = 1;

    const longer = text.match(/longer\s+than\s+(\d+)\s*(?:character|char|letters)?/i);
    
    
    if (longer) result.parsed_filters.min_length = parseInt(longer[1]) + 1;

    const containLetter = text.match(/contain(?:ing)?(?:\s+the)?\s+letter\s+([a-z])/i);
    if (containLetter) result.parsed_filters.contains_character = containLetter[1];

    if (/\bfirst\s+vowel\b/i.test(text)) result.parsed_filters.contains_character = "a";

    if (Object.keys(result.parsed_filters).length === 0) {
        throw new Error("Unable to parse query");
    };

    result.original = decoded;
    return result;
};

