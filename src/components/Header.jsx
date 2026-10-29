import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho.js';
import Badge from '@mui/material/Badge'
import styles from './Header.module.css';

export function Header() {
    const { quantidadeTotal } = useCarrinho();

    return (
        <header className={styles.cabecalhoTaverna}>                                   
            <div className="logo-area">                          
                <Link to="/produtos" className={styles.linkLogo}>                              
                    <span className={styles.logoCompleto}>⚔️ Taverna do Loot</span>            
                    <span className={styles.logoCompacto}>⚔️ TL</span>                         
                </Link>                                          
            </div>                                               
                                                                                         
            <nav className={styles.navTaverna}>                        
                <Link to="/produtos" className={styles.navLink}>       
                    Catálogo                                     
                </Link>                                          
                                                                    
                <Link to="/carrinho" className={`${styles.navLink} nav-carrinho`}> 
                    <Badge 
                        badgeContent={quantidadeTotal}                                             
                        sx={{                                                                      
                            '& .MuiBadge-badge': {                                                 
                                backgroundColor: 'var(--cor-ouro)',                                
                                color: '#1a0f00',                                                  
                                fontWeight: 'bold',                                                
                                border: '1px solid #1a0f00',                                       
                                fontFamily: 'inherit'                                              
                            }                                                                      
                        }}>                             
                        <span className={styles.iconeCarrinho}>🛒</span>                       
                        <span className={styles.textoCesta}> Cesta</span>                                 
                    </Badge>                                     
                </Link>                                          
            </nav>                                               
        </header> 
    )
}
