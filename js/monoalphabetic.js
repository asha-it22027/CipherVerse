const MonoalphabeticCipher = {
    standardAlphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    
    encrypt: function(text, key) {
        if (!key || key.length !== 26) return "Key must be exactly 26 unique letters.";
        key = key.toUpperCase();
        
        let result = "";
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            if (char >= 'A' && char <= 'Z') {
                result += key[this.standardAlphabet.indexOf(char)];
            } else if (char >= 'a' && char <= 'z') {
                result += key[this.standardAlphabet.indexOf(char.toUpperCase())].toLowerCase();
            } else {
                result += char;
            }
        }
        return result;
    },
    
    decrypt: function(text, key) {
        if (!key || key.length !== 26) return "Key must be exactly 26 unique letters.";
        key = key.toUpperCase();
        
        let result = "";
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            if (char >= 'A' && char <= 'Z') {
                result += this.standardAlphabet[key.indexOf(char)];
            } else if (char >= 'a' && char <= 'z') {
                result += this.standardAlphabet[key.indexOf(char.toUpperCase())].toLowerCase();
            } else {
                result += char;
            }
        }
        return result;
    }
};