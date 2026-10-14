// Produtos, subtotais e total da compra
import produtos from "../data/produtos.js";
import ItemCarrinho from "../components/ItemCarrinho.jsx";
import ResumoCompra from "../components/ResumoCompra.jsx";

function Carrinho() {
    const total = produtos.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
    return (
        <main className="pagina-carrinho">
            <h1>Cesta de Compras</h1>
            <ul className="lista-produtos">
                {produtos.map((produto) => (
                    <ItemCarrinho 
                    key={produto.id}
                    nome={produto.nome}
                    preco={produto.preco}
                    quantidade={produto.quantidade}
                    img={produto.img}
                    />
                ))}
            </ul>

            <section className="secao-resumo">
                <ResumoCompra total={total}/>
            </section>
        </main>
    )
}

export default Carrinho;