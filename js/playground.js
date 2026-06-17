const ciphers = {
    caesar: {
        name: "Caesar Cipher",
        keyPlaceholder: "Enter Shift Key (e.g., 3)",
        keyType: "number",
        logic: CaesarCipher,
        description: "The Caesar cipher is one of the simplest and most widely known encryption techniques. It is a type of substitution cipher in which each letter in the plaintext is replaced by a letter some fixed number of positions down the alphabet."
    },
    vigenere: {
        name: "Vigenere Cipher",
        keyPlaceholder: "Enter Keyword (e.g., KEY)",
        keyType: "text",
        logic: VigenereCipher,
        description: "The Vigenere cipher is a method of encrypting alphabetic text by using a series of interwoven Caesar ciphers, based on the letters of a keyword. It is a form of polyalphabetic substitution."
    },
    monoalphabetic: {
        name: "Monoalphabetic Cipher",
        keyPlaceholder: "Enter 26-letter substitution alphabet",
        keyType: "text",
        logic: MonoalphabeticCipher,
        description: "A monoalphabetic cipher uses a fixed substitution over the entire message. The key is a complete scrambled alphabet (26 letters) that maps to the standard alphabet."
    },
    playfair: {
        name: "Playfair Cipher",
        keyPlaceholder: "Enter Keyword",
        keyType: "text",
        logic: PlayfairCipher,
        description: "The Playfair cipher was the first practical digraph substitution cipher. It encrypts pairs of letters (digraphs) instead of single letters, using a 5x5 grid of letters constructed from a keyword."
    },
    hill: {
        name: "Hill Cipher (2x2)",
        keyPlaceholder: "Enter 4 numbers separated by commas (e.g., 3,3,2,5)",
        keyType: "text",
        logic: HillCipher,
        description: "The Hill cipher is a polygraphic substitution cipher based on linear algebra. It uses a matrix as a key to encrypt blocks of letters, making it much harder to crack than simple substitution ciphers."
    }
};

let currentCipher = "caesar";

function updateCipher() {
    currentCipher = document.getElementById("cipherSelect").value;
    const config = ciphers[currentCipher];
    const keyInput = document.getElementById("keyInput");
    keyInput.placeholder = config.keyPlaceholder;
    keyInput.type = config.keyType;
    keyInput.value = "";
    document.getElementById("cipherTitle").innerText = config.name;
    document.getElementById("infoTitle").innerText = `About ${config.name}`;
    document.getElementById("infoDescription").innerText = config.description;
    document.getElementById("outputText").innerText = "Your encrypted text will appear here...";
}


function encryptText() {
    const text = document.getElementById("textInput").value;
    const key = document.getElementById("keyInput").value;
    if (!text) return showToast("Please enter some text");
    
    const result = ciphers[currentCipher].logic.encrypt(text, key);
    document.getElementById("outputText").innerText = result;
}

function decryptText() {
    const text = document.getElementById("textInput").value;
    const key = document.getElementById("keyInput").value;
    if (!text) return showToast("Please enter some text");
    
    const result = ciphers[currentCipher].logic.decrypt(text, key);
    document.getElementById("outputText").innerText = result;
}

function clearFields() {
    document.getElementById("textInput").value = "";
    document.getElementById("keyInput").value = "";
    document.getElementById("outputText").innerText = "Your encrypted text will appear here...";
}

function downloadText() {
    const text = document.getElementById("outputText").innerText;
    if (text === "Your encrypted text will appear here...") return showToast("Nothing to download");
    
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${currentCipher}_output.txt`;
    link.click();
}

function copyText() {
    const text = document.getElementById("outputText").innerText;
    if (text === "Your encrypted text will appear here...") return showToast("Nothing to copy");
    
    navigator.clipboard.writeText(text);
    showToast("Copied Successfully!");
}

// Initialize UI on load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById("cipherSelect")) {
        updateCipher();
    }
});