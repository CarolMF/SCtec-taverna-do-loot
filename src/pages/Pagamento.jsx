// Formulário com React Hook Form e Zod
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';                                                                     
import { z } from 'zod'; 
import BotaoPixel from '../components/BotaoPixel.jsx'                                                                                                  
import { usePagamento } from "../hooks/usePagamento.js";
import { mascaraValidade } from '../utils/mascaras.js';
import { useCarrinho } from '../hooks/useCarrinho.js';
import { formatarMoeda } from '../utils/formatarMoeda.js';

const pagamentoSchema = z.object({
    titular: z.string().min(1, 'Nome do titular deve ser preenchido').min(3, 'Digite o nome completo').refine((val) => {
        // Verifica se algum dos caracteres é um número
        const temNumero = val.split('').some((c) => c <= 9 && c !== ' ');
        // Retorna true se não tiver números
        return !temNumero;
    }),
    numeroCartao: z.string().min(1, 'Número do cartão deve ser preenchido').refine((val) => {
        // Remove espaços e hífens, mantém apenas números
        const cartaoLimpo = val.replaceAll(' ', '').replaceAll('-', '');
        // Checa tamanho mínimo de 16 caracteres
        const tamanhoMinimo = cartaoLimpo.length === 16;
        // Checa se possui caracteres não numéricos, true se não for NaN
        const apenasNumeros = !isNaN(Number(cartaoLimpo))

        return tamanhoMinimo && apenasNumeros;
    }, 'O cartão deve ter exatamente 16 dígitos'),

    validade: z.string().min(1, 'A validade deve ser preenchida')              
        .refine((val) => {                                                     
            if (val.length !== 5 || !val.includes('/')) return false;          
                                                                                
            const [mesStr, anoStr] = val.split('/');                           
            const mes = Number(mesStr);                                        
            const ano = Number(anoStr);                                        
                                                                                
            return mesStr.length === 2 && !isNaN(mes) && mes >= 1 && mes <= 12 
            && anoStr.length === 2 && !isNaN(ano);                             
        }, 'Validade inválida. Use o formato MM/AA (ex: 12/28)')               
        .refine((val) => {                                                     
            const [mesStr, anoStr] = val.split('/');                           
            const mes = Number(mesStr);                                        
            const ano = Number(anoStr);                                        
                                                                                
            const dataAtual = new Date();                                      
            const anoAtual = dataAtual.getFullYear() % 100; // Ex: 2026 -> 26  
            const mesAtual = dataAtual.getMonth() + 1; // 1 a 12               
                                                                                
            // Se o ano for anterior ao ano atual, venceu                      
            if (ano < anoAtual) return false;                                  
            // Se for o mesmo ano, mas o mês já passou, venceu                 
            if (ano === anoAtual && mes < mesAtual) return false;              
            // Limite de sanidade (cartões não duram mais de 20 anos no futuro)
            if (ano > anoAtual + 20) return false;                             
                                                                                
            return true;                                                       
        }, 'Cartão vencido! Verifique a data de validade'),

    cvv: z.string().min(1, 'O CVV deve ser preenchido').refine((val) => {
        // Checa tamanho mínimo de 3 caracteres
        const tamanhoMinimo = val.length === 3;
        // Checa se possui caracteres não numéricos, true se não for NaN
        const apenasNumeros = !isNaN(Number(val));

        return tamanhoMinimo && apenasNumeros;
    }, 'O CVV deve ter 3 dígitos')
})

function Pagamento() {
    const { isProcessing, processarPagamento } = usePagamento();
    const { valorTotal } = useCarrinho();
    const {
        register, 
        handleSubmit, 
        formState: { errors },
    } = useForm({
        resolver: zodResolver(pagamentoSchema),
    });

    const aoEnviar = (dados) => {
        // Lógica anti-fraude e custom hook
        processarPagamento(dados);
    };

    return (
        <section className="pagina-pagamento">                                                                                    
          <h1>Pagamento</h1>
          <h3>Total: {formatarMoeda(valorTotal)}</h3>                                                                                         
                                                                                                                               
          <form onSubmit={handleSubmit(aoEnviar)} className="form-pagamento">                                                
            {/* Campo Titular */}                                                                                              
            <div className="campo">                                                                                            
              <label htmlFor="titular">Nome do Titular:</label>                                                                
              <input                                                                                                           
                id="titular"                                                                                                   
                type="text"                                                                                                    
                placeholder="Ex: Corvus Corax"                                                                                
                {...register('titular')}                                                                                       
              />                                                                                                               
              {errors.titular && <span className="erro">{errors.titular.message}</span>}                                       
            </div>                                                                                                             
                                                                                                                               
            {/* Número do Cartão */}                                                                                     
            <div className="campo">                                                                                            
              <label htmlFor="numeroCartao">Número do Cartão:</label>                                                          
              <input                                                                                                           
                id="numeroCartao"                                                                                              
                type="text"                                                                                                    
                placeholder="1234 5678 9101 1121"                                                                              
                {...register('numeroCartao')}                                                                                  
              />                                                                                                               
              {errors.numeroCartao && <span className="erro">{errors.numeroCartao.message}</span>}                             
            </div>                                                                                                             
                                                                                                                               
            {/* Grupo Validade + CVV */}                                                                                       
            <div className="grupo-campos">                                                                                     
              <div className="campo">                                                                                          
                <label htmlFor="validade">Validade (MM/AA):</label>                                                            
                <input                                                                                                         
                  id="validade"                                                                                                
                  type="text"                                                                                                  
                  placeholder="12/28"
                  maxLength={5}                                                                                          
                  {...register('validade', {onChange: (e) => {
                    e.target.value = mascaraValidade(e.target.value);
                  },
                })}                                                                                    
                />                                                                                                             
                {errors.validade && <span className="erro">{errors.validade.message}</span>}                                   
              </div>                                                                                                           
                                                                                                                               
              <div className="campo">                                                                                          
                <label htmlFor="cvv">CVV:</label>                                                                              
                <input                                                                                                         
                  id="cvv"                                                                                                     
                  type="text"                                                                                                  
                  maxLength={3}                                                                                                
                  placeholder="123"                                                                                            
                  {...register('cvv')}                                                                                         
                />                                                                                                             
                {errors.cvv && <span className="erro">{errors.cvv.message}</span>}                                             
              </div>                                                                                                           
            </div>                                                                                                             
                                                                                                                               
            <BotaoPixel type="submit" variant="ouro" disabled={isProcessing}>                                                          
              {isProcessing ? 'PROCESSANDO...' : 'FINALIZAR'}                                                                   
            </BotaoPixel>                                                                                                           
          </form>                                                                                                              
                                                                                                                               
          <BotaoPixel to="/" variant="azul">                                                                                         
            VOLTAR                                                                                                                   
          </BotaoPixel>                                                                                                             
        </section>
    )
}
export default Pagamento;