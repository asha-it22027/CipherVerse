const PlayfairCipher = {
    generateGrid: function(key) {
        key = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
        let grid = [];
        let seen = new Set();
        
        for (let char of key) {
            if (!seen.has(char)) {
                seen.add(char);
                grid.push(char);
            }
        }
        for (let char of alphabet) {
            if (!seen.has(char)) {
                seen.add(char);
                grid.push(char);
            }
        }
        return grid;
    },
    
    prepareText: function(text) {
        text = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
        let prepared = "";
        for (let i = 0; i < text.length; i++) {
            prepared += text[i];
            if (i + 1 < text.length && text[i] === text[i+1]) {
                prepared += "X";
            }
        }
        if (prepared.length % 2 !== 0) prepared += "X";
        return prepared;
    },
    
    encrypt: function(text, key) {
        if (!key) return "Please enter a key.";
        let grid = this.generateGrid(key);
        let prepared = this.prepareText(text);
        let result = "";
        
        for (let i = 0; i < prepared.length; i += 2) {
            let a = prepared[i], b = prepared[i+1];
            let idxA = grid.indexOf(a), idxB = grid.indexOf(b);
            let rA = Math.floor(idxA / 5), cA = idxA % 5;
            let rB = Math.floor(idxB / 5), cB = idxB % 5;
            
            if (rA === rB) {
                result += grid[rA * 5 + (cA + 1) % 5] + grid[rB * 5 + (cB + 1) % 5];
            } else if (cA === cB) {
                result += grid[((rA + 1) % 5) * 5 + cA] + grid[((rB + 1) % 5) * 5 + cB];
            } else {
                result += grid[rA * 5 + cB] + grid[rB * 5 + cA];
            }
        }
        return result;
    },
    
    decrypt: function(text, key) {
        if (!key) return "Please enter a key.";
        let grid = this.generateGrid(key);
        text = text.toUpperCase().replace(/[^A-Z]/g, '');
        let result = "";
        
        for (let i = 0; i < text.length; i += 2) {
            let a = text[i], b = text[i+1];
            let idxA = grid.indexOf(a), idxB = grid.indexOf(b);
            let rA = Math.floor(idxA / 5), cA = idxA % 5;
            let rB = Math.floor(idxB / 5), cB = idxB % 5;
            
            if (rA === rB) {
                result += grid[rA * 5 + (cA + 4) % 5] + grid[rB * 5 + (cB + 4) % 5];
            } else if (cA === cB) {
                result += grid[((rA + 4) % 5) * 5 + cA] + grid[((rB + 4) % 5) * 5 + cB];
            } else {
                result += grid[rA * 5 + cB] + grid[rB * 5 + cA];
            }
        }
        return result;
    }
};