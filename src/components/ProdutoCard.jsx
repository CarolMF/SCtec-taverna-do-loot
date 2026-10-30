import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho.js';
import { formatarMoeda } from '../utils/formatarMoeda.js';
import PropTypes from 'prop-types';
import styles from './ProdutoCard.module.css';
import BotaoPixel from './BotaoPixel';
import Badge from '@mui/material/Badge';

export function ProdutoCard({ produto, onSelecionarCategoria }) {
    const { itens, adicionarItem } = useCarrinho();
    // Descobre quantas unidades deste produto já estão na cesta               
    const itemNoCarrinho = itens.find((i) => i.id === produto.id);             
    const quantidadeNoCarrinho = itemNoCarrinho ? itemNoCarrinho.quantidade : 0; 
    return (
        <article className={styles.card}>                                   
            <Link to={`/produtos/${produto.id}`} className="nav-link">
                <img className={styles.imagem} src={produto.imagem}             
                alt={produto.nome} />                                           
                <h3 className={styles.nome}>{produto.nome}</h3>
            </Link>
            <button 
                type="button" 
                className={styles.categoria} 
                onClick={() => onSelecionarCategoria?.(produto.categoria)}
            >
                {produto.categoria}
            </button>
            <p>{formatarMoeda(produto.preco)}</p>
            <Badge                                                                         
                badgeContent={quantidadeNoCarrinho}                                        
                sx={{                                                                      
                    '& .MuiBadge-badge': {                                                 
                        backgroundColor: 'var(--cor-ouro)',                                
                        color: '#1a0f00',                                                  
                        fontWeight: 'bold',                                                
                        border: '1px solid #1a0f00',                                       
                        fontFamily: 'inherit',                                             
                        fontSize: '0.75rem',                                               
                        boxShadow: '0 2px 5px rgba(0,0,0,0.5)',                            
                    }                                                                      
                }}                                                                         
            >                                                                              
                <BotaoPixel                                                                
                    onClick={() => adicionarItem(produto)}                                 
                    disabled={produto.estoque === 0}                                       
                >                                                                          
                    Adicionar
                </BotaoPixel>                                                              
            </Badge>
        </article>
    )
}

ProdutoCard.propTypes = {                                           
    produto: PropTypes.shape({                                      
        id: PropTypes.string.isRequired,                            
        nome: PropTypes.string.isRequired,                          
        preco: PropTypes.number.isRequired,                         
        categoria: PropTypes.string.isRequired,                     
        imagem: PropTypes.string.isRequired,                        
        estoque: PropTypes.number.isRequired,                       
    }).isRequired,
    onSelecionarCategoria: PropTypes.func,                                                  
};