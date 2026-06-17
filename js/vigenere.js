const VigenereCipher = {
    encrypt: function(text, key) {
        if (!key) return text;
        key = key.toUpperCase().replace(/[^A-Z]/g, '');
        if (key.length === 0) return text;

        let result = "";
        let j = 0;
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            if (char >= 'A' && char <= 'Z') {
                result += String.fromCharCode(((char.charCodeAt(0) - 65 + (key[j % key.length].charCodeAt(0) - 65)) % 26) + 65);
                j++;
            } else if (char >= 'a' && char <= 'z') {
                result += String.fromCharCode(((char.charCodeAt(0) - 97 + (key[j % key.length].charCodeAt(0) - 65)) % 26) + 97);
                j++;
            } else {
                result += char;
            }
        }
        return result;
    },
    decrypt: function(text, key) {
        if (!key) return text;
        key = key.toUpperCase().replace(/[^A-Z]/g, '');
        if (key.length === 0) return text;

        let result = "";
        let j = 0;
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            if (char >= 'A' && char <= 'Z') {
                result += String.fromCharCode(((char.charCodeAt(0) - 65 - (key[j % key.length].charCodeAt(0) - 65) + 26) % 26) + 65);
                j++;
            } else if (char >= 'a' && char <= 'z') {
                result += String.fromCharCode(((char.charCodeAt(0) - 97 - (key[j % key.length].charCodeAt(0) - 65) + 26) % 26) + 97);
                j++;
            } else {
                result += char;
            }
        }
        return result;
    }
};