"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Batalha_1 = require("./Batalha");
const Guerreiro_1 = require("./Guerreiro");
const Sacerdote_1 = require("./Sacerdote");
const N = 4;
const personagens = [];
const nomesGuerreiros = ["Ragnar", "Conan", "Leonidas"];
const nomesSacerdotes = ["Gandalf", "Merlin", "Zatanna"];
for (let i = 0; i < N; i++) {
    if (i % 2 === 0 && nomesGuerreiros.length > 0) {
        const nome = nomesGuerreiros.shift() || `Guerreiro ${i}`;
        personagens.push(new Guerreiro_1.Guerreiro(nome));
    }
    else if (nomesSacerdotes.length > 0) {
        const nome = nomesSacerdotes.shift() || `Sacerdote ${i}`;
        personagens.push(new Sacerdote_1.Sacerdote(nome));
    }
    else {
        personagens.push(new Guerreiro_1.Guerreiro(`Lutador Genérico ${i}`));
    }
}
const batalha = new Batalha_1.Batalha(personagens);
batalha.iniciarBatalha();
