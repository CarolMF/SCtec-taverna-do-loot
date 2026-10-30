import { Navigate } from 'react-router-dom';                     
import { useCarrinho } from '../hooks/useCarrinho.js';           
                                                                    
export function RotaPrivada({ children }) {                      
    const { quantidadeTotal } = useCarrinho();                   
                                                                                                
    if (quantidadeTotal === 0) {                                 
        return <Navigate to="/carrinho" replace />;              
    }                                                            
                                      
    return children;                                             
} 