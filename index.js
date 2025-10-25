const Produto = require("./Produto");
const Cliente = require("./Cliente");
const Pedido = require("./Pedido");
const Conexao = require("./conexao");
const Logger = require("./Logger");

(async () => {
  try {
    // garante conexão
    await Conexao.conectar();

    const produtoDAO = new Produto();
    const clienteDAO = new Cliente();
    const pedidoDAO = new Pedido();
    let p = null;
    let resP = null;

    // Exemplo: criar produto
    p = { nome: "Caneta", preco: 1.5 };
    resP = await produtoDAO.criarProduto(p);
    Logger.info(`Produto criado com id ${resP.insertedId}`);

    p = { nome: "Lapis", preco: 4 };
    resP = await produtoDAO.criarProduto(p);
    Logger.info(`Produto criado com id ${resP.insertedId}`);

    p = { nome: "Borracha", preco: 3 };
    resP = await produtoDAO.criarProduto(p);
    Logger.info(`Produto criado com id ${resP.insertedId}`);

    p = { nome: "Caderno", preco: 8 };
    resP = await produtoDAO.criarProduto(p);
    Logger.info(`Produto criado com id ${resP.insertedId}`);

    p = { nome: "Apostila", preco: 10 };
    resP = await produtoDAO.criarProduto(p);
    Logger.info(`Produto criado com id ${resP.insertedId}`);

    // Exemplo: criar cliente
    let c = null;
    let resC = null;

    c = { nome: "João", email: "joao@example.com" };
    resC = await clienteDAO.criarCliente(c);
    Logger.info(`Cliente criado com id ${resC.insertedId}`);

    c = { nome: "Marcos", email: "marcos@example.com" };
    resC = await clienteDAO.criarCliente(c);
    Logger.info(`Cliente criado com id ${resC.insertedId}`);

    c = { nome: "Marcelo", email: "marcelo@example.com" };
    resC = await clienteDAO.criarCliente(c);
    Logger.info(`Cliente criado com id ${resC.insertedId}`);

    // Exemplo: criar pedido
    const pedido = {
      clienteId: resC.insertedId.toString(),
      itens: [{ produtoId: resP.insertedId.toString(), quantidade: 2 }]
    };
    const resPedido = await pedidoDAO.criarPedido(pedido);
    Logger.info(`Pedido criado com id ${resPedido.insertedId}`);

    // Listagens
    const produtos = await produtoDAO.listarProdutos();
    console.log("Produtos:", produtos);

    const clientes = await clienteDAO.listarClientes();
    console.log("Clientes:", clientes);

    const pedidos = await pedidoDAO.listarPedidos();
    console.log("Pedidos:", pedidos);

  } catch (err) {
    Logger.error("Falha na execução principal: " + err.message);
    console.error(err);
  } finally {
    await Conexao.fechar();
  }
})();