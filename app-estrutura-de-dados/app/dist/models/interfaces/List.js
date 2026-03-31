"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.List = void 0;
const LinearStructure_1 = require("./LinearStructure");
class List extends LinearStructure_1.LinearStructure {
    constructor(name = "Lista") {
        super(name);
    }
    // Na Lista, a remoção padrão geralmente é do último item (pop) 
    // ou de um índice específico. Para simplificar seu exercício:
    remove() {
        return this.items.pop();
    }
    // Retorna o último item sem remover
    peek() {
        return this.items[this.items.length - 1];
    }
    getAt(index) {
        return this.items[index];
    }
    removeAt(index) {
        if (index >= 0 && index < this.items.length) {
            // splice remove o item no índice e retorna um array com o item removido
            return this.items.splice(index, 1)[0];
        }
        return undefined;
    }
}
exports.List = List;
