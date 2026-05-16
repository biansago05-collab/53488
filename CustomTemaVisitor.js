import Tema39568_5Visitor from './generated/Tema39568_5Visitor.js';

export default class CustomTemaVisitor extends Tema39568_5Visitor {
    visitPrograma(ctx) {
        let jsCode = "";
        if (ctx.instruccion()) {
            for (let i = 0; i < ctx.instruccion().length; i++) {
                jsCode += this.visitInstruccion(ctx.instruccion(i)) + "\n";
            }
        }
        return jsCode;
    }

    visitInstruccion(ctx) {
        return this.visitSeleccion(ctx.seleccion());
    }

    visitSeleccion(ctx) {
        let expr = this.visitExpresion(ctx.expresion());
        let jsCode = `switch(${expr}) {\n`;
        for (let i = 0; i < ctx.caso().length; i++) {
            jsCode += this.visitCaso(ctx.caso(i));
        }
        if (ctx.caso_defecto()) {
            jsCode += this.visitCaso_defecto(ctx.caso_defecto());
        }
        jsCode += `}\n`;
        return jsCode;
    }

    visitCaso(ctx) {
        let cons = this.visitConstante(ctx.constante());
        let sent = this.visitSentencia(ctx.sentencia());
        return `  case ${cons}:\n    ${sent}\n    break;\n`;
    }

    visitCaso_defecto(ctx) {
        let sent = this.visitSentencia(ctx.sentencia());
        return `  default:\n    ${sent}\n    break;\n`;
    }

    visitSentencia(ctx) {
        if (ctx.terminar()) {
            return this.visitTerminar(ctx.terminar());
        } else {
            let jsCode = "";
            for (let i = 0; i < ctx.salida().length; i++) {
                jsCode += this.visitSalida(ctx.salida(i)) + "\n";
            }
            return jsCode;
        }
    }

    visitSalida(ctx) {
        let cadena = ctx.CADENA().getText();
        return `console.log(${cadena});`;
    }

    visitTerminar(ctx) {
        return `console.log("Ejecución terminada.");`;
    }

    visitExpresion(ctx) {
        return this.visitConstante(ctx.constante());
    }

    visitConstante(ctx) {
        return ctx.getText();
    }
}