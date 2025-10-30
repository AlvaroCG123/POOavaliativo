import { Personagem } from "./Personagem";

export class Guerreiro extends Personagem {
    constructor(nome: string) {
        super(nome, 100, 15); 
    }

    public usarHabilidade(alvo: Personagem): string {
        const dano = this.ataqueBase + Math.random() * 10;
        alvo.receberDano(dano);
        return `${this.getNome()} usou Ataque Feroz contra ${alvo.getNome()} causando ${dano.toFixed(1)} de dano!`;
    }
}