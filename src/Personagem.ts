// src/Personagem.ts
export abstract class Personagem {
    protected nome: string;
    protected hpMax: number;
    protected hpAtual: number;
    protected ataqueBase: number;

    constructor(nome: string, hpMax: number, ataqueBase: number) {
        this.nome = nome;
        this.hpMax = hpMax;
        this.hpAtual = hpMax;
        this.ataqueBase = ataqueBase;
    }

    public getNome(): string {
        return this.nome;
    }

    public getStatus(): string {
        return `${this.nome}: ${this.hpAtual.toFixed(1)}/${this.hpMax}`;
    }

    public estaVivo(): boolean {
        return this.hpAtual > 0;
    }

    public receberDano(dano: number): void {
        this.hpAtual -= dano;
        if (this.hpAtual < 0) {
            this.hpAtual = 0;
        }
    }

    public abstract usarHabilidade(alvo: Personagem): string;
}