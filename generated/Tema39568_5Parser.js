// Generated from Tema39568_5.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import Tema39568_5Listener from './Tema39568_5Listener.js';
import Tema39568_5Visitor from './Tema39568_5Visitor.js';

const serializedATN = [4,1,16,79,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,1,0,4,0,22,8,0,11,0,12,0,23,1,0,
1,0,1,1,1,1,1,2,1,2,1,2,1,2,1,2,4,2,35,8,2,11,2,12,2,36,1,2,3,2,40,8,2,1,
2,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,4,1,4,1,4,1,5,4,5,59,
8,5,11,5,12,5,60,1,5,3,5,64,8,5,1,6,1,6,1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,8,
1,8,1,9,1,9,1,9,0,0,10,0,2,4,6,8,10,12,14,16,18,0,1,1,0,14,15,73,0,21,1,
0,0,0,2,27,1,0,0,0,4,29,1,0,0,0,6,44,1,0,0,0,8,51,1,0,0,0,10,63,1,0,0,0,
12,65,1,0,0,0,14,71,1,0,0,0,16,74,1,0,0,0,18,76,1,0,0,0,20,22,3,2,1,0,21,
20,1,0,0,0,22,23,1,0,0,0,23,21,1,0,0,0,23,24,1,0,0,0,24,25,1,0,0,0,25,26,
5,0,0,1,26,1,1,0,0,0,27,28,3,4,2,0,28,3,1,0,0,0,29,30,5,1,0,0,30,31,3,16,
8,0,31,32,5,2,0,0,32,34,5,8,0,0,33,35,3,6,3,0,34,33,1,0,0,0,35,36,1,0,0,
0,36,34,1,0,0,0,36,37,1,0,0,0,37,39,1,0,0,0,38,40,3,8,4,0,39,38,1,0,0,0,
39,40,1,0,0,0,40,41,1,0,0,0,41,42,5,9,0,0,42,43,5,3,0,0,43,5,1,0,0,0,44,
45,5,4,0,0,45,46,3,18,9,0,46,47,5,12,0,0,47,48,5,8,0,0,48,49,3,10,5,0,49,
50,5,9,0,0,50,7,1,0,0,0,51,52,5,5,0,0,52,53,5,12,0,0,53,54,5,8,0,0,54,55,
3,10,5,0,55,56,5,9,0,0,56,9,1,0,0,0,57,59,3,12,6,0,58,57,1,0,0,0,59,60,1,
0,0,0,60,58,1,0,0,0,60,61,1,0,0,0,61,64,1,0,0,0,62,64,3,14,7,0,63,58,1,0,
0,0,63,62,1,0,0,0,64,11,1,0,0,0,65,66,5,6,0,0,66,67,5,10,0,0,67,68,5,15,
0,0,68,69,5,11,0,0,69,70,5,13,0,0,70,13,1,0,0,0,71,72,5,7,0,0,72,73,5,13,
0,0,73,15,1,0,0,0,74,75,3,18,9,0,75,17,1,0,0,0,76,77,7,0,0,0,77,19,1,0,0,
0,5,23,36,39,60,63];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class Tema39568_5Parser extends antlr4.Parser {

    static grammarFileName = "Tema39568_5.g4";
    static literalNames = [ null, "'seg\\u00FAn'", "'hacer'", "'finseg\\u00FAn'", 
                            "'caso'", "'defecto'", "'imprimir'", "'salir'", 
                            "'{'", "'}'", "'('", "')'", "':'", "';'" ];
    static symbolicNames = [ null, "SEGUN", "HACER", "FINSEGUN", "CASO", 
                             "DEFECTO", "IMPRIMIR", "SALIR", "LLAVE_A", 
                             "LLAVE_C", "PAREN_A", "PAREN_C", "DOS_PUNTOS", 
                             "PUNTO_COMA", "NUMERO", "CADENA", "WS" ];
    static ruleNames = [ "programa", "instruccion", "seleccion", "caso", 
                         "caso_defecto", "sentencia", "salida", "terminar", 
                         "expresion", "constante" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = Tema39568_5Parser.ruleNames;
        this.literalNames = Tema39568_5Parser.literalNames;
        this.symbolicNames = Tema39568_5Parser.symbolicNames;
    }



	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, Tema39568_5Parser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 21; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 20;
	            this.instruccion();
	            this.state = 23; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===1);
	        this.state = 25;
	        this.match(Tema39568_5Parser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instruccion() {
	    let localctx = new InstruccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, Tema39568_5Parser.RULE_instruccion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 27;
	        this.seleccion();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	seleccion() {
	    let localctx = new SeleccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, Tema39568_5Parser.RULE_seleccion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29;
	        this.match(Tema39568_5Parser.SEGUN);
	        this.state = 30;
	        this.expresion();
	        this.state = 31;
	        this.match(Tema39568_5Parser.HACER);
	        this.state = 32;
	        this.match(Tema39568_5Parser.LLAVE_A);
	        this.state = 34; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 33;
	            this.caso();
	            this.state = 36; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===4);
	        this.state = 39;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===5) {
	            this.state = 38;
	            this.caso_defecto();
	        }

	        this.state = 41;
	        this.match(Tema39568_5Parser.LLAVE_C);
	        this.state = 42;
	        this.match(Tema39568_5Parser.FINSEGUN);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	caso() {
	    let localctx = new CasoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, Tema39568_5Parser.RULE_caso);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 44;
	        this.match(Tema39568_5Parser.CASO);
	        this.state = 45;
	        this.constante();
	        this.state = 46;
	        this.match(Tema39568_5Parser.DOS_PUNTOS);
	        this.state = 47;
	        this.match(Tema39568_5Parser.LLAVE_A);
	        this.state = 48;
	        this.sentencia();
	        this.state = 49;
	        this.match(Tema39568_5Parser.LLAVE_C);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	caso_defecto() {
	    let localctx = new Caso_defectoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, Tema39568_5Parser.RULE_caso_defecto);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 51;
	        this.match(Tema39568_5Parser.DEFECTO);
	        this.state = 52;
	        this.match(Tema39568_5Parser.DOS_PUNTOS);
	        this.state = 53;
	        this.match(Tema39568_5Parser.LLAVE_A);
	        this.state = 54;
	        this.sentencia();
	        this.state = 55;
	        this.match(Tema39568_5Parser.LLAVE_C);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	sentencia() {
	    let localctx = new SentenciaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, Tema39568_5Parser.RULE_sentencia);
	    var _la = 0;
	    try {
	        this.state = 63;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 6:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 58; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            do {
	                this.state = 57;
	                this.salida();
	                this.state = 60; 
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	            } while(_la===6);
	            break;
	        case 7:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 62;
	            this.terminar();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	salida() {
	    let localctx = new SalidaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, Tema39568_5Parser.RULE_salida);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 65;
	        this.match(Tema39568_5Parser.IMPRIMIR);
	        this.state = 66;
	        this.match(Tema39568_5Parser.PAREN_A);
	        this.state = 67;
	        this.match(Tema39568_5Parser.CADENA);
	        this.state = 68;
	        this.match(Tema39568_5Parser.PAREN_C);
	        this.state = 69;
	        this.match(Tema39568_5Parser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	terminar() {
	    let localctx = new TerminarContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, Tema39568_5Parser.RULE_terminar);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 71;
	        this.match(Tema39568_5Parser.SALIR);
	        this.state = 72;
	        this.match(Tema39568_5Parser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	expresion() {
	    let localctx = new ExpresionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, Tema39568_5Parser.RULE_expresion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 74;
	        this.constante();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	constante() {
	    let localctx = new ConstanteContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, Tema39568_5Parser.RULE_constante);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 76;
	        _la = this._input.LA(1);
	        if(!(_la===14 || _la===15)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

Tema39568_5Parser.EOF = antlr4.Token.EOF;
Tema39568_5Parser.SEGUN = 1;
Tema39568_5Parser.HACER = 2;
Tema39568_5Parser.FINSEGUN = 3;
Tema39568_5Parser.CASO = 4;
Tema39568_5Parser.DEFECTO = 5;
Tema39568_5Parser.IMPRIMIR = 6;
Tema39568_5Parser.SALIR = 7;
Tema39568_5Parser.LLAVE_A = 8;
Tema39568_5Parser.LLAVE_C = 9;
Tema39568_5Parser.PAREN_A = 10;
Tema39568_5Parser.PAREN_C = 11;
Tema39568_5Parser.DOS_PUNTOS = 12;
Tema39568_5Parser.PUNTO_COMA = 13;
Tema39568_5Parser.NUMERO = 14;
Tema39568_5Parser.CADENA = 15;
Tema39568_5Parser.WS = 16;

Tema39568_5Parser.RULE_programa = 0;
Tema39568_5Parser.RULE_instruccion = 1;
Tema39568_5Parser.RULE_seleccion = 2;
Tema39568_5Parser.RULE_caso = 3;
Tema39568_5Parser.RULE_caso_defecto = 4;
Tema39568_5Parser.RULE_sentencia = 5;
Tema39568_5Parser.RULE_salida = 6;
Tema39568_5Parser.RULE_terminar = 7;
Tema39568_5Parser.RULE_expresion = 8;
Tema39568_5Parser.RULE_constante = 9;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_programa;
    }

	EOF() {
	    return this.getToken(Tema39568_5Parser.EOF, 0);
	};

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_instruccion;
    }

	seleccion() {
	    return this.getTypedRuleContext(SeleccionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterInstruccion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitInstruccion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitInstruccion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SeleccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_seleccion;
    }

	SEGUN() {
	    return this.getToken(Tema39568_5Parser.SEGUN, 0);
	};

	expresion() {
	    return this.getTypedRuleContext(ExpresionContext,0);
	};

	HACER() {
	    return this.getToken(Tema39568_5Parser.HACER, 0);
	};

	LLAVE_A() {
	    return this.getToken(Tema39568_5Parser.LLAVE_A, 0);
	};

	LLAVE_C() {
	    return this.getToken(Tema39568_5Parser.LLAVE_C, 0);
	};

	FINSEGUN() {
	    return this.getToken(Tema39568_5Parser.FINSEGUN, 0);
	};

	caso = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(CasoContext);
	    } else {
	        return this.getTypedRuleContext(CasoContext,i);
	    }
	};

	caso_defecto() {
	    return this.getTypedRuleContext(Caso_defectoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterSeleccion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitSeleccion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitSeleccion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CasoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_caso;
    }

	CASO() {
	    return this.getToken(Tema39568_5Parser.CASO, 0);
	};

	constante() {
	    return this.getTypedRuleContext(ConstanteContext,0);
	};

	DOS_PUNTOS() {
	    return this.getToken(Tema39568_5Parser.DOS_PUNTOS, 0);
	};

	LLAVE_A() {
	    return this.getToken(Tema39568_5Parser.LLAVE_A, 0);
	};

	sentencia() {
	    return this.getTypedRuleContext(SentenciaContext,0);
	};

	LLAVE_C() {
	    return this.getToken(Tema39568_5Parser.LLAVE_C, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterCaso(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitCaso(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitCaso(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Caso_defectoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_caso_defecto;
    }

	DEFECTO() {
	    return this.getToken(Tema39568_5Parser.DEFECTO, 0);
	};

	DOS_PUNTOS() {
	    return this.getToken(Tema39568_5Parser.DOS_PUNTOS, 0);
	};

	LLAVE_A() {
	    return this.getToken(Tema39568_5Parser.LLAVE_A, 0);
	};

	sentencia() {
	    return this.getTypedRuleContext(SentenciaContext,0);
	};

	LLAVE_C() {
	    return this.getToken(Tema39568_5Parser.LLAVE_C, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterCaso_defecto(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitCaso_defecto(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitCaso_defecto(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SentenciaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_sentencia;
    }

	salida = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(SalidaContext);
	    } else {
	        return this.getTypedRuleContext(SalidaContext,i);
	    }
	};

	terminar() {
	    return this.getTypedRuleContext(TerminarContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterSentencia(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitSentencia(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitSentencia(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SalidaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_salida;
    }

	IMPRIMIR() {
	    return this.getToken(Tema39568_5Parser.IMPRIMIR, 0);
	};

	PAREN_A() {
	    return this.getToken(Tema39568_5Parser.PAREN_A, 0);
	};

	CADENA() {
	    return this.getToken(Tema39568_5Parser.CADENA, 0);
	};

	PAREN_C() {
	    return this.getToken(Tema39568_5Parser.PAREN_C, 0);
	};

	PUNTO_COMA() {
	    return this.getToken(Tema39568_5Parser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterSalida(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitSalida(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitSalida(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TerminarContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_terminar;
    }

	SALIR() {
	    return this.getToken(Tema39568_5Parser.SALIR, 0);
	};

	PUNTO_COMA() {
	    return this.getToken(Tema39568_5Parser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterTerminar(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitTerminar(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitTerminar(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExpresionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_expresion;
    }

	constante() {
	    return this.getTypedRuleContext(ConstanteContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterExpresion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitExpresion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitExpresion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConstanteContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_5Parser.RULE_constante;
    }

	CADENA() {
	    return this.getToken(Tema39568_5Parser.CADENA, 0);
	};

	NUMERO() {
	    return this.getToken(Tema39568_5Parser.NUMERO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.enterConstante(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_5Listener ) {
	        listener.exitConstante(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_5Visitor ) {
	        return visitor.visitConstante(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




Tema39568_5Parser.ProgramaContext = ProgramaContext; 
Tema39568_5Parser.InstruccionContext = InstruccionContext; 
Tema39568_5Parser.SeleccionContext = SeleccionContext; 
Tema39568_5Parser.CasoContext = CasoContext; 
Tema39568_5Parser.Caso_defectoContext = Caso_defectoContext; 
Tema39568_5Parser.SentenciaContext = SentenciaContext; 
Tema39568_5Parser.SalidaContext = SalidaContext; 
Tema39568_5Parser.TerminarContext = TerminarContext; 
Tema39568_5Parser.ExpresionContext = ExpresionContext; 
Tema39568_5Parser.ConstanteContext = ConstanteContext; 
