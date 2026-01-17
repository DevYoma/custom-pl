export type NodeType = 
    | 'Program'
    | "NumericLiteral"
    | "Identifier"
    | "BinaryExpression" // first 4 above are basic nodes
    | "CallExpression"
    | "UnaryExpression"
    | "FunctionDeclaration"
    | "VariableDeclaration"
    | "ReturnStatement";
    // more types can be added as needed

    // A Program contains a list of statements, an array of statements
    // Statement: Stmt
    export interface Stmt {
        kind: NodeType;
    }

    export interface Program extends Stmt { // the root node
        kind: 'Program';
        body: Stmt[];
    }

    export interface Expr extends Stmt {}

    export interface BinaryExpr extends Expr {
        kind: 'BinaryExpression';
        left: Expr;
        operator: string;
        right: Expr;
    }

    export interface Identifier extends Expr {
        kind: 'Identifier';
        symbol: string;
    }

    export interface NumericLiteral extends Expr {
        kind: 'NumericLiteral';
        value: number;
    }



// let x = 5;

// lexer o/p && parser i/p: [let, Identifer(x), =, Number(5)]

// parser o/p: {
//   kind: 'Program',  // root node
//   body: [           // array of statements
//     {
//       kind: 'VariableDeclaration',  // a statement
//       // (would have name and value properties)
//     }
//   ]
// }