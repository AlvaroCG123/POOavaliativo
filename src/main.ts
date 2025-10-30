import { Batalha } from "./Batalha";
import { Guerreiro } from "./Guerreiro";
import { Sacerdote } from "./Sacerdote";
import { Personagem } from "./Personagem";

const N = 4;
const personagens: Personagem[] = [];

const nomesGuerreiros = ["Ragnar", "Conan", "Leonidas"];
const nomesSacerdotes = ["Gandalf", "Merlin", "Zatanna"];

for (let i = 0; i < N; i++) {
    if (i % 2 === 0 && nomesGuerreiros.length > 0) {
        const nome = nomesGuerreiros.shift() || `Guerreiro ${i}`;
        personagens.push(new Guerreiro(nome));
    } else if (nomesSacerdotes.length > 0) {
        const nome = nomesSacerdotes.shift() || `Sacerdote ${i}`;
        personagens.push(new Sacerdote(nome));
    } else {
        personagens.push(new Guerreiro(`Lutador Genérico ${i}`));
    }
}

const batalha = new Batalha(personagens);
batalha.iniciarBatalha();