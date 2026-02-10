//classe brinco
import { Produto } from "./Produto";

export class Brinco extends Produto {
    private _fecho: string;

    constructor(id: number, nome: string, tipo: number, preco: number, fecho: string) {
        super(id, nome, tipo, preco);
        this._fecho = fecho;
    }

    public get fecho(): string { return this._fecho; }
    public set fecho(value: string) { this._fecho = value; }

    public visualizar(): void {
        super.visualizar();
        console.log(`Tipo de Fecho: ${this._fecho}`);
    }
}