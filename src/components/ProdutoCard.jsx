import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho.js';
import { formatarMoeda } from '../utils/formatarMoeda.js';
import PropTypes from 'prop-types';
import styles from './ProdutoCard.module.css';
import BotaoPixel from './BotaoPixel';

export function ProdutoCard({ produto, onSelecionarCategoria }) {
    const { adicionarItem } = useCarrinho();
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
            <BotaoPixel onClick={() => adicionarItem(produto)} 
                disabled={produto.estoque === 0}>Adicionar</BotaoPixel>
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