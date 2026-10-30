import PropTypes from 'prop-types';                                            
    import { useCarrinho } from '../hooks/useCarrinho.js';                         
    import { formatarMoeda } from '../utils/formatarMoeda.js';                     
    import styles from './ItemCarrinho.module.css';                                
                                                                                   
    export function ItemCarrinho({ item }) {                                       
        const { alterarQuantidade, removerItem } = useCarrinho();                  
        const subtotal = item.preco * item.quantidade;                             
                                                                                   
        return (                                                                   
            <li className={styles.itemCarrinho}>                                   
                <div className={styles.itemTitulo}>                                
                    <img src={item.imagem} alt={item.nome}                         
                    className={styles.imagem} />                                   
                    <h3>{item.nome}</h3>                                           
                </div>                                                             
                                                                                   
                <div className={styles.itemInfos}>                                 
                    {/* Preço Unitário */}                                         
                    <div className={styles.coluna}>                                
                        <span>Unitário:</span>                                     
                        <p>{formatarMoeda(item.preco)}</p>                         
                    </div>                                                         
                                                                                   
                    {/* Controles de Quantidade */}                                
                    <div className={styles.coluna}>                                
                        <span>Qtd:</span>                                          
                        <div className={styles.controlesQtd}>                      
                            <button                                                
                                type="button"                                      
                                onClick={() => alterarQuantidade(item.id,          
                                item.quantidade - 1)}                              
                                disabled={item.quantidade <= 1}                    
                                className={styles.btnQtd}                          
                            >                                                      
                                -                                                  
                            </button>                                              
                            <span                                                  
                            className={styles.numeroQtd}>{item.quantidade}</span>  
                            <button                                                
                                type="button"                                      
                                onClick={() => alterarQuantidade(item.id,          
                                item.quantidade + 1)}                              
                                disabled={item.quantidade >= item.estoque}         
                                className={styles.btnQtd}                          
                            >                                                      
                                +                                                  
                            </button>                                              
                        </div>                                                     
                    </div>                                                         
                                                                                   
                    {/* Subtotal */}                                               
                    <div className={styles.coluna}>                                
                        <span>Subtotal:</span>                                     
                        <strong>{formatarMoeda(subtotal)}</strong>                 
                    </div>                                                         
                                                                                   
                    {/* Botão Remover */}                                          
                    <button                                                        
                        type="button"                                              
                        onClick={() => removerItem(item.id)}                       
                        className={styles.btnRemover}                              
                        title="Remover item da cesta"                              
                    >                                                              
                        ✕                                                          
                    </button>                                                      
                </div>                                                             
            </li>                                                                  
        );                                                                         
    }                                                                              
                                                                                   
    ItemCarrinho.propTypes = {                                                     
        item: PropTypes.shape({                                                    
            id: PropTypes.string.isRequired,                                       
            nome: PropTypes.string.isRequired,                                     
            preco: PropTypes.number.isRequired,                                    
            quantidade: PropTypes.number.isRequired,                               
            imagem: PropTypes.string.isRequired,                                   
            estoque: PropTypes.number.isRequired,                                  
        }).isRequired,                                                             
    };                                                                             
                                                                                   
    export default ItemCarrinho;