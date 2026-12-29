// Confirmação da compra
import { useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom'; 
import { useCarrinho } from '../hooks/useCarrinho.js';
import BotaoPixel from '../components/BotaoPixel';
import sucessoImg from '../assets/img/ui/sucess.webp'

function Sucesso() {
    const location = useLocation();
    const { limparCarrinho } = useCarrinho();

    const compraValida = location.state?.compraConfirmada;
    useEffect(() => {                                                          
            if (compraValida) {
                limparCarrinho();                                                      
            }                  
        }, [compraValida, limparCarrinho]);
    if (!compraValida) {
        return <Navigate to="/produtos" replace />;
    }
    return (
        <main className='pagina-resultado pagina-sucesso'>
            <img src={sucessoImg} alt='Sucesso' className='img-resultado' />
            <div className='texto-resultado'>
                <h1>Compra Aprovada!</h1>
                <p>Agradecemos por sua compra na Taverna do Loot.</p>
                <p>Seus itens foram adquiridos com sucesso e em breve estarão a caminho.</p>
                <p>Boas aventuras!</p>
                
                <BotaoPixel to="/produtos" variant="ouro">                                                                                
                VOLTAR À TAVERNA                                                                                                         
                </BotaoPixel>
            </div>
        </main>
    );
}

export default Sucesso;