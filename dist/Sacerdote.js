"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sacerdote = void 0;
const Personagem_1 = require("./Personagem");
class Sacerdote extends Personagem_1.Personagem {
    constructor(nome) {
        super(nome, 70, 8);
    }
    usarHabilidade(alvo) {
        if (Math.random() > 0.5) {
            const cura = 20 + Math.random() * 10;
            this.hpAtual += cura;
            if (this.hpAtual > this.hpMax) {
                this.hpAtual = this.hpMax;
            }
            return `${this.getNome()} usou Prece Divina e se curou em ${cura.toFixed(1)} pontos!`;
        }
        else {
            const dano = this.ataqueBase + Math.random() * 15; // Dano mágico pode variar mais
            alvo.receberDano(dano);
            return `${this.getNome()} usou Punição Sagrada em ${alvo.getNome()} causando ${dano.toFixed(1)} de dano!`;
        }
    }
}
exports.Sacerdote = Sacerdote;
