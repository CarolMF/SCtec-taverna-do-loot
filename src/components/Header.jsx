import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho.js';
import Badge from '@mui/material/Badge'

export function Header() {
    const { quantidadeTotal } = useCarrinho();

    return (
        <header className="cabecalho-taverna">                                   
            <div className="logo-area">                          
                <Link to="/produtos" className="link-logo">      
                    ⚔️ Taverna do Loot                           
                </Link>                                          
            </div>                                               
                                                                                         
            <nav className="nav-taverna">                        
                <Link to="/produtos" className="nav-link">       
                    Catálogo                                     
                </Link>                                          
                                                                    
                <Link to="/carrinho" className="nav-link         
                nav-carrinho">                                                         
                    <Badge badgeContent={quantidadeTotal}        
                    color="primary">                             
                        🛒 Cesta                                 
                    </Badge>                                     
                </Link>                                          
            </nav>                                               
        </header> 
    )
}
