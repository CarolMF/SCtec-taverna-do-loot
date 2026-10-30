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

    // Novos estados para categoria e ordenação                                
    const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas"); 
    const [ordenacao, setOrdenacao] = useState("padrao");                      
                                                                                
    // Extrai categorias únicas dinamicamente dos produtos carregados          
    const categorias = useMemo(() => {                                         
        const lista = produtos.map((p) => p.categoria);                        
        return ["Todas", ...Array.from(new Set(lista))];                       
    }, [produtos]);

    // Pipeline com useMemo: busca -> categoria -> ordenação                   
    const produtosFiltrados = useMemo(() => {                                  
        // 1. Filtragem textual                                                
        let resultado = filtrarProdutos(produtos, termoBusca);                 
                                                                                
        // 2. Filtragem por categoria                                          
        if (categoriaSelecionada !== "Todas") {                                
            resultado = resultado.filter((p) => p.categoria ===                
            categoriaSelecionada);                                             
        }                                                                      
                                                                                
        // 3. Ordenação                                                        
        if (ordenacao === "menor-preco") {                                     
            resultado = [...resultado].sort((a, b) => a.preco - b.preco);      
        } else if (ordenacao === "maior-preco") {                              
            resultado = [...resultado].sort((a, b) => b.preco - a.preco);      
        } else if (ordenacao === "nome-az") {                                  
            resultado = [...resultado].sort((a, b) =>                          
            a.nome.localeCompare(b.nome));                                     
        }                                                                      
                                                                                
        return resultado;                                                      
    }, [produtos, termoBusca, categoriaSelecionada, ordenacao]);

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

            {/* Controles de Filtros por Categoria e Ordenação */}             
            <div className="controles-catalogo">                               
                <div className="filtro-categorias" role="group"                
                aria-label="Filtrar por categoria">                            
                    {categorias.map((cat) => (                                 
                        <button                                                
                            key={cat}                                          
                            type="button"                                      
                            onClick={() => setCategoriaSelecionada(cat)}       
                            className={`btn-categoria ${categoriaSelecionada   
                            === cat ? 'btn-categoria-ativo' : ''}`}            
                        >                                                      
                            {cat}                                              
                        </button>                                              
                    ))}                                                        
                </div>                                                         
                                                                                
                <div className="area-ordenacao">                               
                    <label htmlFor="select-ordenar"                            
                    className="label-ordenar">Ordenar:</label>                 
                    <select                                                    
                        id="select-ordenar"                                    
                        value={ordenacao}                                      
                        onChange={(e) => setOrdenacao(e.target.value)}         
                        className="select-ordenacao"                           
                    >                                                          
                        <option value="padrao">Padrão</option>                 
                        <option value="menor-preco">Menor Preço 🪙</option>    
                        <option value="maior-preco">Maior Preço 💰</option>    
                        <option value="nome-az">Nome (A-Z) 🔤</option>         
                    </select>                                                  
                </div>                                                         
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
                            onSelecionarCategoria={(cat) => setCategoriaSelecionada(cat)} 
                        />                                                          
                    ))}                                                             
                </div>                                                              
            )}                                                                      
        </section>                                                                  
    );
}

