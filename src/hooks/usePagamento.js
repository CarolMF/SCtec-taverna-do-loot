// Estado e processamento da compra simulada
import { useState } from 'react';                                                                                          
import { useNavigate } from 'react-router-dom';                                                                            
import validaCartao from '../utils/pagamento.js';

export function usePagamento() {
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();

    const processarPagamento = async (dadosFormulario) => {
        setIsProcessing(true);

        // Simula operação assíncrona de 2 segundos
        try {
            // Cria Promise com o setTimeout
            await new Promise((resolve) => setTimeout(resolve, 2000));
            const cartaoValido = validaCartao(dadosFormulario.numeroCartao);
            
            if(cartaoValido) {
                navigate('/sucesso', { state: { compraConfirmada: true } });
            } else {
                navigate('/falha')
            }

        } catch(erro) {
            console.error('Erro ao processar pagamento:', erro);
        } finally {
            setIsProcessing(false);
        }
    };

    return{ isProcessing, processarPagamento }
}