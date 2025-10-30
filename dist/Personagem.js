"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personagem = void 0;
// src/Personagem.ts
class Personagem {
    constructor(nome, hpMax, ataqueBase) {
        this.nome = nome;
        this.hpMax = hpMax;
        this.hpAtual = hpMax;
        this.ataqueBase = ataqueBase;
    }
    getNome() {
        return this.nome;
    }
    getStatus() {
        return `${this.nome}: ${this.hpAtual.toFixed(1)}/${this.hpMax}`;
    }
    estaVivo() {
        return this.hpAtual > 0;
    }
    receberDano(dano) {
        this.hpAtual -= dano;
        if (this.hpAtual < 0) {
            this.hpAtual = 0;
        }
    }
}
exports.Personagem = Personagem;
