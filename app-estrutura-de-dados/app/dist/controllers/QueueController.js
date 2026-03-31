"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueController = void 0;
// Importe a instância da fila (ajuste o caminho se necessário)
const instances_1 = require("../models/interfaces/instances");
class QueueController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
            return;
        }
        instances_1.queue.add(item);
        res.status(201).json({ mensagem: "Item adicionado na fila." });
    }
    remove(_req, res) {
        const removed = instances_1.queue.remove();
        if (removed === undefined) {
            res.status(404).json({ erro: "A fila está vazia." });
            return;
        }
        res.json({ removido: removed });
    }
    peek(_req, res) {
        const front = instances_1.queue.peek();
        if (front === undefined) {
            res.status(404).json({ erro: "A fila está vazia." });
            return;
        }
        res.json({ inicio: front });
    }
    getAll(_req, res) {
        res.json({
            estrutura: {
                id: instances_1.queue.getId(),
                name: instances_1.queue.name,
            },
            tamanho: instances_1.queue.getSize(),
            itens: instances_1.queue.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.queue.clear();
        res.json({ mensagem: "Fila limpa com sucesso." });
    }
}
exports.QueueController = QueueController;
