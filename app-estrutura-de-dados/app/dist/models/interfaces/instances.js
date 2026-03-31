"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.queue = exports.list = exports.stack = void 0;
const stack_1 = require("./stack");
const List_1 = require("./List");
const Queue_1 = require("./Queue");
exports.stack = new stack_1.Stack("Pilha Principal");
exports.list = new List_1.List("Lista");
exports.queue = new Queue_1.Queue("Queue");
