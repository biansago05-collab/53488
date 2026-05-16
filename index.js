import antlr4 from 'antlr4';
import Tema39568_5Lexer from './generated/Tema39568_5Lexer.js';
import Tema39568_5Parser from './generated/Tema39568_5Parser.js';
import CustomTemaVisitor from './CustomTemaVisitor.js';
import fs from 'fs';

function main() {
    let input;
    try {
        input = fs.readFileSync('input.txt', 'utf8');
    } catch (err) {
        console.error("Error al leer input.txt");
        return;
    }

    let chars = new antlr4.InputStream(input);
    let lexer = new Tema39568_5Lexer(chars);
    let tokens = new antlr4.CommonTokenStream(lexer);

    // --- TAREA 2: TABLA DE LEXEMAS-TOKENS (¡Ahora sí funciona!) ---
    tokens.fill();
    console.log("=== TABLA DE LEXEMAS - TOKENS ===");
    for (let token of tokens.tokens) {
        if (token.type !== antlr4.Token.EOF) {
            // El fix: Buscar el nombre en el constructor en lugar de la instancia
            let tokenName = lexer.constructor.symbolicNames[token.type] || "DESCONOCIDO";
            console.log(`Lexema: '${token.text}'  --->  Token: ${tokenName}`);
        }
    }
    console.log("=================================\n");

    let parser = new Tema39568_5Parser(tokens);
    parser.buildParseTrees = true;
    let tree = parser.programa();

    // --- TAREA 1 y 3: SINTAXIS Y ÁRBOL ---
    if (parser._syntaxErrors > 0) {
        console.error(`\n❌ Hay ${parser._syntaxErrors} error(es) de sintaxis.`);
    } else {
        console.log("✅ Entrada válida.\n");
        console.log("=== ÁRBOL DE DERIVACIÓN ===");
        console.log(tree.toStringTree(parser.ruleNames));
        console.log("===========================\n");

        // --- TAREA 4: INTERPRETACIÓN Y EJECUCIÓN ---
        console.log("=== TRADUCCIÓN A JAVASCRIPT ===");
        const visitor = new CustomTemaVisitor();
        const codigoJS = visitor.visitPrograma(tree);
        console.log(codigoJS);
        
        console.log("=== RESULTADO DE EJECUTAR TU CÓDIGO ===");
        try {
            eval(codigoJS); // Ejecuta la traducción como pide la consigna
        } catch(e) {
            console.log("Error en la ejecución: " + e);
        }
        console.log("=======================================\n");
    }
}

main();