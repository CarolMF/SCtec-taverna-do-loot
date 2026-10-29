import ItemCarrinho from "../components/ItemCarrinho.jsx";
import ResumoCompra from "../components/ResumoCompra.jsx";
import { useCarrinho } from "../hooks/useCarrinho.js";
import BotaoPixel from "../components/BotaoPixel.jsx";

function Carrinho() {
    const { itens, valorTotal } = useCarrinho();

    if (itens.length === 0) {                                                      
        return (                                                                   
            <section className="carrinho-vazio pagina-carrinho">                                   
                <h1>Sua Cesta está Vazia!</h1>                                     
                <p>Você ainda não escolheu nenhum item lendário para sua           
                aventura.</p>                                                      
                <BotaoPixel to="/produtos" variant="ouro">                         
                    EXPLORAR A TAVERNA                                             
                </BotaoPixel>                                                      
            </section>                                                             
        );                                                                         
    }

    return (
        <section className="pagina-carrinho">
            <h1>Cesta de Compras</h1>
            <ul className="lista-produtos">
                {itens.map((produto) => (
                    <ItemCarrinho
                    key={produto.id} 
                    item={produto}
                    />
                ))}
            </ul>

            <section className="secao-resumo">
                <ResumoCompra total={valorTotal}/>
            </section>
        </section>
    )
}

export default Carrinho;