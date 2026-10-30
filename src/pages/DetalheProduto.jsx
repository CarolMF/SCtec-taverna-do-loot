import { useState, useEffect } from 'react';                                   
import { useParams, Link } from 'react-router-dom';                            
import { buscarProdutoPorId } from '../services/api.js';                       
import { useCarrinho } from '../hooks/useCarrinho.js';                         
import { formatarMoeda } from '../utils/formatarMoeda.js';                     
import BotaoPixel from '../components/BotaoPixel.jsx';                         
                                                                                
export function DetalheProduto() {                                             
                                                
    const { id } = useParams();                                                
                                                                                                              
    const { adicionarItem } = useCarrinho();                                   
                                                                                                                                   
    const [produto, setProduto] = useState(null);                              
    const [carregando, setCarregando] = useState(true);                        
    const [erro, setErro] = useState(null);

    useEffect(() => {
        async function carregarDetalhes() {
            try {
                setCarregando(true);
                setErro(null);

                const dados = await buscarProdutoPorId(id);
                setProduto(dados);
            } catch (err){
                console.error("Erro ao buscar detalhes do item: ", err);
                setErro("Falha ao se comunicar com a Taverna.");
            } finally {
                setCarregando(false);
            }
        }
        carregarDetalhes();
    }, [id]);

    if (carregando) {
        return <p className="status-mensagem">Consultando os pergaminhos da        
        taverna...</p>;
    }

    if (erro) {                                                                    
        return (                                                                   
            <section className="produto-nao-encontrado">                                                                                                         
                    <p className="status-erro">{erro}</p>                                                                                                            
                    <BotaoPixel to="/produtos" variant="ouro">                     
                        VOLTAR AO CATÁLOGO                                         
                    </BotaoPixel>                                                  
                </section>                                                                 
        );                                                                         
    }

    if (!produto) {                                                                
        return (                                                                   
            <section className="produto-nao-encontrado">                                                                                                  
            <h2>Produto não encontrado!</h2>                                                                                                          
            <p>Esse item lendário não consta nos registros desta           
            Taverna.</p>                                                   
            <BotaoPixel to="/produtos" variant="ouro">                                                                                                
                VOLTAR AO CATÁLOGO                                                                                                                     
            </BotaoPixel>                                                                                                                             
        </section>                                                             
        );                                                                         
    } 

    return (
        <article className="pagina-detalhe-produto">                               
            {/* Link para voltar */}                                               
            <Link to="/produtos" className="link-voltar">                          
                ← Voltar ao Catálogo                                               
            </Link>                                                                
                                                                                   
            <div className="detalhe-conteudo">                                     
                {/* Imagem do sprite */}                                           
                <img                                                               
                    src={produto.imagem}                                           
                    alt={produto.nome}                                             
                    className="detalhe-imagem"                                     
                />                                                                 
                                                                                   
                <div className="detalhe-info">                                     
                    <span className="detalhe-categoria">{produto.categoria}</span> 
                    <h1>{produto.nome}</h1>                                        
                                                                                                      
                    <p className="detalhe-descricao">{produto.descricao}</p>       
                                                                                                                        
                    <p className="detalhe-preco">{formatarMoeda(produto.preco)}</p>
                                                                                                                     
                    <p className="detalhe-estoque">                                
                        {produto.estoque > 0                                       
                            ? `Estoque disponível: ${produto.estoque} unidades`    
                            : "Item esgotado no momento!"}                      
                    </p>                                                           
                                                                                                          
                    <BotaoPixel                                                    
                        onClick={() => adicionarItem(produto)}                     
                        disabled={produto.estoque === 0}                           
                        variant="ouro"                                             
                    >                                                              
                        {produto.estoque === 0 ? "ESGOTADO" : "ADICIONAR À CESTA"} 
                    </BotaoPixel>                                                  
                </div>                                                             
            </div>                                                                 
        </article>
    )
}