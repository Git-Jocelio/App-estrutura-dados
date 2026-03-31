"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListController = void 0;
// MUDE AQUI: Importe 'list' (minúsculo) de 'instances'
const instances_1 = require("../models/interfaces/instances");
class ListController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
            return;
        }
        instances_1.list.add(item); // Use 'list' minúsculo
        res.status(201).json({ mensagem: "Item adicionado na lista." });
    }
    remove(req, res) {
        const removed = instances_1.list.remove(); // Use 'list' minúsculo
        if (removed === undefined) {
            res.status(404).json({ erro: "A lista está vazia." });
            return;
        }
        res.json({ removido: removed });
    }
    peek(_req, res) {
        const first = instances_1.list.peek(); // Use 'list' minúsculo
        if (first === undefined) {
            res.status(404).json({ erro: "A lista está vazia." });
            return;
        }
        res.json({ primeiro: first });
    }
    getAll(_req, res) {
        res.json({
            estrutura: {
                id: instances_1.list.getId(),
                name: instances_1.list.name, // Note que list.name pegará o valor do construtor
            },
            tamanho: instances_1.list.getSize(),
            itens: instances_1.list.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.list.clear();
        res.json({ mensagem: "Lista limpa com sucesso." });
    }
    getAt(req, res) {
        const { index } = req.params;
        const item = instances_1.list.getAt(Number(index));
        if (item === undefined) {
            res.status(404).json({ erro: "Item não encontrado no índice informado." });
            return;
        }
        res.json({ item });
    }
    removeAt(req, res) {
        const { index } = req.params;
        const removed = instances_1.list.removeAt(Number(index));
        if (removed === undefined) {
            res.status(404).json({ erro: "Não foi possível remover: índice inválido." });
            return;
        }
        res.json({ removido: removed });
    }
}
exports.ListController = ListController;
