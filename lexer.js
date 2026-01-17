"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenType = void 0;
exports.tokenize = tokenize;
// import process from "process";
var process = require("process");
// let x = 45;
// [LetToken, IdentifierToken(x), EqualsToken, NumberToken(45)]
var TokenType;
(function (TokenType) {
    TokenType[TokenType["Number"] = 0] = "Number";
    TokenType[TokenType["Identifier"] = 1] = "Identifier";
    TokenType[TokenType["Equals"] = 2] = "Equals";
    TokenType[TokenType["Let"] = 3] = "Let";
    TokenType[TokenType["OpenParen"] = 4] = "OpenParen";
    TokenType[TokenType["CloseParen"] = 5] = "CloseParen";
    TokenType[TokenType["BinaryOperator"] = 6] = "BinaryOperator";
})(TokenType || (exports.TokenType = TokenType = {}));
var KEYWORDS = {
    "let": TokenType.Let,
};
// This is what you get 👇 for let x = 45
// { type: TokenType.Let, value: "let" }
// { type: TokenType.Identifier, value: "x" }
// { type: TokenType.Equals, value: "=" }
// { type: TokenType.Number, value: "45" }
function token(value, type) {
    if (value === void 0) { value = ""; }
    return { value: value, type: type };
}
// is alphabetic
function isAlpha(src) {
    // const code = src.charCodeAt(0);
    // return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
    return src.toUpperCase() !== src.toLowerCase();
}
function isInt(str) {
    var code = str.charCodeAt(0);
    // return code >= 48 && code <= 57;
    var bounds = ['0'.charCodeAt(0), '9'.charCodeAt(0)];
    return (code >= bounds[0] && code <= bounds[1]);
}
function isWhitespace(str) {
    return str === " " || str === "\n" || str === "\t" || str === "\r";
}
function tokenize(sourceCode) {
    var tokens = new Array();
    // const src = sourceCode.split(""); // not memory efficient: try index pointer. 
    var i = 0;
    // build each token until end of sourceCode
    while (i < sourceCode.length) {
        var src = sourceCode[i];
        if (src === "(") {
            tokens.push(token(src, TokenType.OpenParen));
            i++;
        }
        else if (src === ")") {
            tokens.push(token(src, TokenType.CloseParen));
            i++;
        }
        else if (src === "+" || src === "-" || src === "*" || src === "/") {
            tokens.push(token(src, TokenType.BinaryOperator));
            i++;
        }
        else if (src === "=") {
            tokens.push(token(src, TokenType.Equals));
            i++;
        }
        else {
            // Handle multi-character tokens
            // build number token
            if (isInt(src[0])) {
                var numStr = "";
                while (src.length > 0 && isInt(src[0])) {
                    numStr += src.shift();
                }
                tokens.push(token(numStr, TokenType.Number));
            }
            else if (isAlpha(src[0])) {
                var idStr = ""; // identifier or keyword, eg foo or let
                while (src.length > 0 && isAlpha(src[0])) {
                    idStr += src.shift();
                }
                // check if keyword is in KEYWORDS
                var reserved = KEYWORDS[idStr];
                if (reserved !== undefined) {
                    tokens.push(token(idStr, reserved));
                }
                else {
                    // not a keyword, must be identifier
                    tokens.push(token(idStr, TokenType.Identifier));
                }
            }
            else if (isWhitespace(src[0])) {
                // skip whitespace
                src.shift();
            }
            else {
                // throw new Error(`Unexpected character: ${src[0]}`);
                console.log("Unrecognized character found in source ", src[0]);
                process.exit(1);
                // Deno.exit(1);
            }
        }
    }
    return tokens;
}
for (var _i = 0, _a = tokenize("let x = (45 + 67)"); _i < _a.length; _i++) {
    var token_1 = _a[_i];
    console.log(token_1);
}
