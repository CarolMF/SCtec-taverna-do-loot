// Botão reutilizável com efeito ripple
import { useNavigate } from "react-router-dom";

function BotaoPixel({
    children,                                                                                                                
    to,                                                                                                                      
    onClick,                                                                                                                 
    variant = 'ouro', // Cor 'ouro' ou 'azul'                                                                                    
    type = 'button',                                                                                                         
    disabled = false,                                                                                                        
    className = ''                                                                                                           
    }) {
        const navigate = useNavigate();
        
        const dispararEfeito = (e) => {
            // Cria a onda de iluminação no local do clique
            // Pega posição do clique 
            const botao = e.currentTarget;
            const circulo = document.createElement('span');
            const diametro = Math.max(botao.clientWidth, botao.clientHeight);
            const raio = diametro/2;
            const rect = botao.getBoundingClientRect();

            circulo.style.width = circulo.style.height = `${diametro}px`;                                                          
            circulo.style.left = `${e.clientX - rect.left - raio}px`;                                                              
            circulo.style.top = `${e.clientY - rect.top - raio}px`;                                                                
            circulo.classList.add('ripple-onda');

            const ondaAntiga = botao.querySelector('.ripple-onda');                                                                
            if (ondaAntiga) ondaAntiga.remove();                                                                                   
            botao.appendChild(circulo);
            
            // Executa função onClick, se existir
            if (onClick) onClick(e);

            // Navega para a rota, se tiver
            if(to) {
                navigate(to);
            }
        };

    return (
        <button
            type={type}
            disabled={disabled}                                                                                                  
            onClick={dispararEfeito}                                                                                             
            className={`btn-pixel btn-${variant} ${className}`}                                                                  
        >                                                                                                                      
          {children}                                                                                                           
        </button>            
    );
}

export default BotaoPixel;