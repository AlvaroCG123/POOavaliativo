"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guerreiro = void 0;
const Personagem_1 = require("./Personagem");
class Guerreiro extends Personagem_1.Personagem {
    constructor(nome) {
        super(nome, 100, 15);
    }
    usarHabilidade(alvo) {
        const dano = this.ataqueBase + Math.random() * 10;
        alvo.receberDano(dano);
        return `${this.getNome()} usou Ataque Feroz contra ${alvo.getNome()} causando ${dano.toFixed(1)} de dano!`;
    }
}
exports.Guerreiro = Guerreiro;
