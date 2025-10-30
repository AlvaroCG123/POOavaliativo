import { Personagem } from "./Personagem";
import * as readline from 'readline';

const askQuestion = (query: string) => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    return new Promise(resolve => rl.question(query, ans => {
        rl.close();
        resolve(ans);
    }))
}

export class Batalha {
    private personagens: Personagem[];

    constructor(personagens: Personagem[]) {
        this.personagens = personagens;
    }

    private mostrarStatus(): void {
        const vivos = this.personagens.filter(p => p.estaVivo());
        console.log(`\n===== Personagens vivos (${vivos.length}) =====`);
        vivos.forEach(p => console.log(p.getStatus()));
        console.log("===============================\n");
    }

    public async iniciarBatalha(): Promise<void> {
        console.log("A BATALHA COMEÇOU!");
        this.mostrarStatus();

        while (this.personagens.filter(p => p.estaVivo()).length > 1) {
            await askQuestion("Tecle ENTER para rodar o próximo round");

            const vivos = this.personagens.filter(p => p.estaVivo());
            
            const atacante = vivos[Math.floor(Math.random() * vivos.length)];
            
            let alvo: Personagem;
            do {
                alvo = vivos[Math.floor(Math.random() * vivos.length)];
            } while (alvo === atacante && vivos.length > 1);

            const logAcao = atacante.usarHabilidade(alvo);
            console.log(logAcao);

            if (!alvo.estaVivo()) {
                console.log(`${alvo.getNome()} foi derrotado.`);
            }

            this.mostrarStatus();
        }

        const vencedor = this.personagens.find(p => p.estaVivo());
        console.log(`O vencedor foi ${vencedor?.getNome()}!`);
    }
}