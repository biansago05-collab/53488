grammar Tema39568_5;

// --- Reglas Sintacticas (Parser) ---
programa: instruccion+ EOF;

instruccion: seleccion;

seleccion: SEGUN expresion HACER LLAVE_A caso+ caso_defecto? LLAVE_C FINSEGUN;

caso: CASO constante DOS_PUNTOS LLAVE_A sentencia LLAVE_C;

caso_defecto: DEFECTO DOS_PUNTOS LLAVE_A sentencia LLAVE_C;

sentencia: salida+
         | terminar;

salida: IMPRIMIR PAREN_A CADENA PAREN_C PUNTO_COMA;

terminar: SALIR PUNTO_COMA;

expresion: constante;

constante: CADENA
         | NUMERO;

// --- Reglas Lexicas (Lexer) ---
SEGUN: 'según';
HACER: 'hacer';
FINSEGUN: 'finsegún';
CASO: 'caso';
DEFECTO: 'defecto';
IMPRIMIR: 'imprimir';
SALIR: 'salir';

LLAVE_A: '{';
LLAVE_C: '}';
PAREN_A: '(';
PAREN_C: ')';
DOS_PUNTOS: ':';
PUNTO_COMA: ';';

NUMERO: DIGITO+;
CADENA: '"' (LETRA | DIGITO | SIMBOLO | ' ')* '"';

// Fragmentos de apoyo para el Lexer
fragment LETRA: [a-zA-Z];
fragment DIGITO: [0-9];
fragment SIMBOLO: '.' | ',' | '!' | '?' | ':' | ';';

// Ignorar espacios en blanco y saltos de linea
WS: [ \t\r\n]+ -> skip;






