const HillCipher = {
    // Basic 2x2 Hill Cipher implementation
    encrypt: function(text, key) {
        let k = key.split(',').map(x => parseInt(x.trim()));
        if (k.length !== 4 || k.some(isNaN)) return "Key must be 4 comma-separated numbers for 2x2 matrix.";
        
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        if (text.length % 2 !== 0) text += 'X';
        
        let result = "";
        for (let i = 0; i < text.length; i += 2) {
            let p1 = text.charCodeAt(i) - 65;
            let p2 = text.charCodeAt(i+1) - 65;
            
            let c1 = (k[0] * p1 + k[1] * p2) % 26;
            let c2 = (k[2] * p1 + k[3] * p2) % 26;
            
            result += String.fromCharCode(c1 + 65) + String.fromCharCode(c2 + 65);
        }
        return result;
    },
    
    decrypt: function(text, key) {
        let k = key.split(',').map(x => parseInt(x.trim()));
        if (k.length !== 4 || k.some(isNaN)) return "Key must be 4 comma-separated numbers for 2x2 matrix.";
        
        let det = (k[0] * k[3] - k[1] * k[2]) % 26;
        if (det < 0) det += 26;
        
        let invDet = -1;
        for (let i = 0; i < 26; i++) {
            if ((det * i) % 26 === 1) {
                invDet = i;
                break;
            }
        }
        
        if (invDet === -1) return "Matrix is not invertible (determinant has no modular inverse).";
        
        let invK = [
            (k[3] * invDet) % 26,
            (-k[1] * invDet % 26 + 26) % 26,
            (-k[2] * invDet % 26 + 26) % 26,
            (k[0] * invDet) % 26
        ];
        
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        let result = "";
        for (let i = 0; i < text.length; i += 2) {
            let c1 = text.charCodeAt(i) - 65;
            let c2 = text.charCodeAt(i+1) - 65;
            
            let p1 = (invK[0] * c1 + invK[1] * c2) % 26;
            let p2 = (invK[2] * c1 + invK[3] * c2) % 26;
            
            result += String.fromCharCode(p1 + 65) + String.fromCharCode(p2 + 65);
        }
        return result;
    }
};