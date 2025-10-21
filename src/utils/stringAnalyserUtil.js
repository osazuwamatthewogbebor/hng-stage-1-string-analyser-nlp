const  { createHash } = await import('node:crypto');


class StringAnalyser {
    #sentence;
    
    constructor(sentence) {
        this.#sentence = sentence;
        Object.freeze(this);
    };

    // Helper methods

    // Method to clean the string into a char
    #cleanString() {
        const count = {};
        const cleanString = this.#sentence.toLowerCase().replace(/\s+/g, "");
        for (let char of cleanString) {
            count[char] = (count[char] || 0) + 1 ;
        };

        return count;
    };

    // Get string  length
    #sentenceLength() {
        return this.#sentence.length;
    };

    // checks if the string is a paplindrome
    #checkPalindrome() {
        let cleanedString = this.#sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
        let reversedString = cleanedString.split("").reverse().join("");

        return cleanedString === reversedString;
    };

    // Gets the word count
    #wordCount() {
        const stringArray = this.#sentence.trim().toLowerCase().replace(/\s+/g, " ").split(" ");
        return stringArray.length;
    };

    // Gets the number of unique characters
    #uniqueCharactersCount() {
        const stringMap = this.#cleanString();
        return Object.keys(stringMap).length;
    };

    // Get SHA-256 hash value
    #getHash() {
        const hash = createHash('sha256');
        hash.update(this.#sentence);
        
        return hash.digest('hex');
    };

    // Gets character and count
    #charFreqMap() {
        return this.#cleanString();
    };

    // Returns full analysis results
    stringAnalysis() {
        const result = {
            length: this.#sentenceLength(),
            is_palindrome: this.#checkPalindrome(),
            unique_characters: this.#uniqueCharactersCount(),
            word_count: this.#wordCount(),
            sha256_hash: this.#getHash(),
            character_frequency_map: this.#charFreqMap()
        };

        return Object.freeze(result);
    };
    

    // Static factory method
    static analyse(sentence) {
        const analyser = new StringAnalyser(sentence);
        return analyser.stringAnalysis();
    };
};

export default StringAnalyser;
