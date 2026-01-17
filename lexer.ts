// import process from "process";
const process = require("process");

// let x = 45;
// [LetToken, IdentifierToken(x), EqualsToken, NumberToken(45)]

export enum TokenType {
    Number, 
    Identifier, 
    Equals, 
    Let,
    OpenParen,
    CloseParen,
    BinaryOperator,
}

const KEYWORDS: Record<string, TokenType> = {
    "let": TokenType.Let,
};

export interface Token {
    value: string;
    type: TokenType;
}
// This is what you get 👇 for let x = 45
// { type: TokenType.Let, value: "let" }
// { type: TokenType.Identifier, value: "x" }
// { type: TokenType.Equals, value: "=" }
// { type: TokenType.Number, value: "45" }

function token(value = "", type: TokenType): Token {
    return { value, type };
}

// is alphabetic
function isAlpha(src: string): boolean {
    // const code = src.charCodeAt(0);
    // return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
    return src.toUpperCase() !== src.toLowerCase();
}

function isInt(str: string) {
    const code = str.charCodeAt(0);
    // return code >= 48 && code <= 57;
    const bounds = ['0'.charCodeAt(0), '9'.charCodeAt(0)];
    return (code >= bounds[0] && code <= bounds[1]);
}

function isWhitespace(str: string): boolean {
    return str === " " || str === "\n" || str === "\t" || str === "\r";
}

export function tokenize(sourceCode: string): Token[] {
    const tokens = new Array<Token>();
    const src = sourceCode.split(""); // not memory efficient: try index pointer later(but we would have to manage substrings ourselves)

    // build each token until end of sourceCode
    while(src.length > 0) {
        if(src[0] === "("){
            tokens.push(token(src.shift(), TokenType.OpenParen));
        } else if (src[0] === ")") {
          tokens.push(token(src.shift(), TokenType.CloseParen));
        } else if(src[0] === "+" || src[0] === "-" || src[0] === "*" || src[0] === "/") {
            tokens.push(token(src.shift(), TokenType.BinaryOperator));
        } else if (src[0] === "=") {
            tokens.push(token(src.shift(), TokenType.Equals));
        }else {
            // Handle multi-character tokens

            // build number token
            if(isInt(src[0])){
                let numStr = "";
                while(src.length > 0 && isInt(src[0])){
                    numStr += src.shift();
                }
                tokens.push(token(numStr, TokenType.Number));
            } else if (isAlpha(src[0])) {
                let idStr = ""; // identifier or keyword, eg foo or let
                while(src.length > 0 && isAlpha(src[0])){
                    idStr += src.shift();
                }
                // check if keyword is in KEYWORDS
                const reserved = KEYWORDS[idStr];
                if(reserved !== undefined){
                    tokens.push(token(idStr, reserved));
                } else {
                    // not a keyword, must be identifier
                    tokens.push(token(idStr, TokenType.Identifier));
                }
            } else if (isWhitespace(src[0])) {
                // skip whitespace
                src.shift();
            } else {
                // throw new Error(`Unexpected character: ${src[0]}`);
                console.log("Unrecognized character found in source ", src[0]);
                process.exit(1);
                // Deno.exit(1);
            }
        }
    }

    return tokens;
}


for (const token of tokenize("let x = (45 + 67)")) {
    console.log(token);
}