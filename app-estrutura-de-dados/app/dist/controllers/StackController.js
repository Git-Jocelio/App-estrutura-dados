"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StackController = void 0;
const instances_1 = require("../models/interfaces/instances");
class StackController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
            return;
        }
        instances_1.stack.add(item);
        res.status(201).json({ mensagem: "Item adicionado na pilha." });
    }
    remove(_req, res) {
        const removed = instances_1.stack.remove();
        if (removed === undefined) {
            res.status(404).json({ erro: "A pilha está vazia." });
            return;
        }
        res.json({ removido: removed });
    }
    peek(_req, res) {
        const top = instances_1.stack.peek();
        if (top === undefined) {
            res.status(404).json({ erro: "A pilha está vazia." });
            return;
        }
        res.json({ topo: top });
    }
    getAll(_req, res) {
        res.json({
            estrutura: {
                id: instances_1.stack.getId(),
                name: instances_1.stack.name,
            },
            tamanho: instances_1.stack.getSize(),
            itens: instances_1.stack.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.stack.clear();
        res.json({ mensagem: "Pilha limpa com sucesso." });
    }
}
exports.StackController = StackController;
