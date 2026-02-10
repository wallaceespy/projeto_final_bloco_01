//colar
import { Produto } from "./Produto";

export class Colar extends Produto {
    private _comprimento: number;

    constructor(id: number, nome: string, tipo: number, preco: number, comprimento: number) {
        super(id, nome, tipo, preco);
        this._comprimento = comprimento;
    }

    public get comprimento(): number { return this._comprimento; }
    public set comprimento(value: number) { this._comprimento = value; }

    public visualizar(): void {
        super.visualizar();
        console.log(`Comprimento: ${this._comprimento}cm`);
    }
}