import { useState, useEffect, useMemo } from 'react';                           
import { buscarProdutos } from '../services/api.js';                            
import { filtrarProdutos } from '../utils/busca.js';                            
import { ProdutoCard } from '../components/ProdutoCard.jsx';
import CircularProgress from '@mui/material/CircularProgress';

export function Produtos() {                                                    
    // Estados dos dados e requisição                                        
    const [produtos, setProdutos] = useState([]);                               
    const [carregando, setCarregando] = useState(true);                         
    const [erro, setErro] = useState(null);                                     
                                                                                
    // Estado do campo de busca controlado                                   
    const [termoBusca, setTermoBusca] = useState(""); 

    // Filtro com useMemo
    const produtosFiltrados = useMemo(() => {                                       
        return filtrarProdutos(produtos, termoBusca);                               
    }, [produtos, termoBusca]);

    useEffect(() => {                                                               
        async function carregarCatalogo() {                                         
            try {                                                                   
                setCarregando(true);                                                
                setErro(null);                                                      
                const dados = await buscarProdutos();                               
                setProdutos(dados);                                                 
            } catch (err) {                                                         
                console.error("Erro ao carregar catálogo:", err);                   
                setErro("Não foi possível carregar os itens da Taverna. O bardo deve ter tropeçado nos cabos!");                                         
            } finally {                                                             
                setCarregando(false);                                               
            }                                                                       
        }                                                                           
                                                                                    
        carregarCatalogo();                                                         
    }, []);
    return (                                                                        
        <section className="pagina-produtos">                                       
            <h1>Catálogo de Equipamentos</h1>                                       
                                                                                                                        
            <div className="area-busca">                                            
                <input                                                              
                    type="text"                                                     
                    placeholder="Buscar pelo nome..."
                    aria-label="Buscar equipamento pelo nome"                   
                    value={termoBusca}                                              
                    onChange={(e) => setTermoBusca(e.target.value)}                 
                    className="input-busca"                                         
                />                                                                  
                                                        
                {termoBusca && (                                                    
                    <button type="button" onClick={() => setTermoBusca("")}         
                    className="btn-limpar">                                         
                        Limpar                                                      
                    </button>                                                       
                )}                                                                  
            </div>                                                                  
                                                                                    
            {/* Estado de Carregamento */}                                       
            {carregando && (                                                               
                <div style={{ display: 'flex', flexDirection: 'column', alignItems:        
                'center', gap: '12px', margin: '40px 0' }}>                                
                    <CircularProgress sx={{ color: 'var(--cor-ouro)' }} />                 
                    <p className="status-mensagem">Consultando os pergaminhos da           
                    taverna...</p>                                                         
                </div>                                                                     
            )}                                                      
                                                                                    
            {/* Estado de Erro */}                                               
            {erro && <p className="status-erro">{erro}</p>}                         
                                                                                    
            {/* Estado de Busca Sem Resultados */}                               
            {!carregando && !erro && produtosFiltrados.length === 0 && (            
                <div className="busca-vazia">                                       
                    <p>Nenhum produto encontrado com o nome                         
                    &quot;{termoBusca}&quot;.</p>                                   
                    <button type="button" onClick={() => setTermoBusca("")}         
                    className="btn-limpar-busca">                                   
                        Limpar busca                                                
                    </button>                                                       
                </div>                                                              
            )}                                                                      
                                                                                    
            {/* Grade de Produtos */}                                            
            {!carregando && !erro && produtosFiltrados.length > 0 && (              
                <div className="grade-produtos">                                    
                    {produtosFiltrados.map((produto) => (                           
                        <ProdutoCard                                                
                            key={produto.id}                                        
                            produto={produto}                                       
                            onSelecionarCategoria={(cat) => setTermoBusca(cat)} 
                        />                                                          
                    ))}                                                             
                </div>                                                              
            )}                                                                      
        </section>                                                                  
    );
}

