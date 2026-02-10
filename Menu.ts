import { ProdutoController } from './src/controller/Controller';
import { Brinco } from './src/model/Brinco';
import { Colar } from './src/model/Colar';
import { Colors } from './src/util/Colors';
import { Input } from "./src/util/Input";

//  Objeto Global da Classe ProdutoController
const produtos = new ProdutoController();

// array contendo os tipos de produtos (Folheados)
const tipoProdutos = ["Brinco", "Colar"];

export function main() {

    let opcao: number;

    // Cria produtos de teste para validar a aplicação
    criarProdutosTeste();

    while (true) {

        console.log(Colors.bg.black, Colors.fg.yellow, 
                    "*****************************************************");
        console.log("                                                     ");
        console.log("                  LUMINA FOLHEADOS                   ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Listar todos os Produtos             ");
        console.log("            2 - Listar Produto pelo ID               ");
        console.log("            3 - Cadastrar Produto                    ");
        console.log("            4 - Atualizar Produto                    ");
        console.log("            5 - Deletar Produto                      ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", 
        Colors.reset);

        console.log("Entre com a opção desejada:");
        opcao = Input.questionInt("");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nLumina Folheados - Realçando sua beleza com qualidade!");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\n\nListar todos os Produtos\n\n", Colors.reset);
                listarTodosProdutos();
                keyPress();
                break;
            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar Produto pelo ID\n\n", Colors.reset);
                buscarProdutoPorId();
                keyPress();
                break;
            case 3:
                console.log(Colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", Colors.reset);
                cadastrarProduto();
                keyPress();
                break;
            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar Produto\n\n", Colors.reset);
                atualizarProduto();
                keyPress();
                break;
            case 5:
                console.log(Colors.fg.whitestrong, "\n\nDeletar Produto\n\n", Colors.reset);
                deletarProduto();
                keyPress();
                break;
            default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);
                keyPress();
        }
    }
}

function cadastrarProduto() {
    console.log("Digite o nome do produto: ");
    const nome = Input.question("");

    console.log("Selecione o tipo do folheado: ");
    const tipo = Input.keyInSelect(tipoProdutos, "", { cancel: false }) + 1;

    console.log("Digite o preço: ");
    const preco = Input.questionFloat("");

    switch (tipo) {
        case 1: // Brinco
            console.log("Digite o tipo de fecho: ");
            const fecho = Input.question("");
            produtos.cadastrar(new Brinco(produtos.gerarId(), nome, tipo, preco, fecho));
            break;
        case 2: // Colar
            console.log("Digite o comprimento (cm): ");
            const comprimento = Input.questionInt("");
            produtos.cadastrar(new Colar(produtos.gerarId(), nome, tipo, preco, comprimento));
            break;
    }
}

function listarTodosProdutos(): void {
    produtos.listarTodas();
}

function buscarProdutoPorId(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");
    produtos.procurarPorId(id);
}

function atualizarProduto(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");

    const produto = produtos.buscarNoArray(id);

    if (produto !== null) {
        let nome = produto.nome;
        const tipo = produto.tipo;
        let preco = produto.preco;

        console.log(`\nNome atual: ${nome}`);
        nome = Input.question("Digite o novo nome: ", { defaultInput: nome });

        console.log(`\nPreço atual: ${preco}`);
        preco = Input.questionFloat("Digite o novo preço: ", { defaultInput: preco });

        switch (tipo) {
            case 1: // Brinco
                let fecho = (produto as Brinco).fecho;
                console.log(`\nFecho atual: ${fecho}`);
                fecho = Input.question("Digite o novo fecho: ", { defaultInput: fecho });
                produtos.atualizar(new Brinco(id, nome, tipo, preco, fecho));
                break;
            case 2: // Colar
                let comprimento = (produto as Colar).comprimento;
                console.log(`\nComprimento atual: ${comprimento}`);
                comprimento = Input.questionInt("Digite o novo comprimento: ", { defaultInput: comprimento });
                produtos.atualizar(new Colar(id, nome, tipo, preco, comprimento));
                break;
        }
    } else {
        console.log(Colors.fg.red, `O produto ID ${id} não foi encontrado!`, Colors.reset);
    }
}

function deletarProduto(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");
    const produto = produtos.buscarNoArray(id);

    if (produto !== null) {
        console.log(Colors.fg.whitestrong, `\nConfirmar exclusão do produto ID ${id} [y/n]?`, Colors.reset);
        if (Input.keyInYNStrict("")) {
            produtos.deletar(id);
        } else {
            console.log(Colors.fg.red, "\nOperação cancelada!", Colors.reset);
        }
    } else {
        console.log(Colors.fg.red, `O produto ID ${id} não foi encontrado!`, Colors.reset);
    }
}

function sobre(): void {
    console.log("\n****************************************************************");
    console.log("Projeto Desenvolvido por:Wallace Espce ");
    console.log("Gmail - wallace17.esp@gmail.com");
    console.log("GITHUB - https://github.com/wallaceespy");
    console.log("Portifolio - https://portfolio-we-dev.vercel.app/ ");
    console.log("Linkedin: https://www.linkedin.com/in/wallace-espece-26abb1273/")
    console.log("******************************************************************");
}

function keyPress(): void {
    console.log(Colors.reset, "\nPressione enter para continuar...");
    Input.prompt();
}

function criarProdutosTeste(): void {
    produtos.cadastrar(new Brinco(produtos.gerarId(), "Brinco Argola Ouro", 1, 159.90, "Tarraxa"));
    produtos.cadastrar(new Colar(produtos.gerarId(), "Colar Trevo Prata", 2, 89.00, 45));
}

main();