import BotaoPixel from '../components/BotaoPixel.jsx';                         
import goblinImg from '../assets/img/ui/goblin.webp';                           
                                                                                
function NaoEncontrada() {                                                     
    return (                                                                   
        <section className="pagina-resultado pagina-nao-encontrada">           
            <img src={goblinImg} alt="Goblin Saqueador Perdido"                
            className="img-resultado" />                                       
            <div className="texto-resultado">                                  
                <h1>404 - Terra Desconhecida</h1>                              
                <p>Você se perdeu nas catacumbas sob a Taverna!</p>            
                <p>Até mesmo este goblin saqueador está segurando o mapa de    
                cabeça para baixo.</p>                                         
                <p>Não há nenhum loot lendário por estas bandas...</p>         
                                                                                
                <BotaoPixel to="/produtos" variant="ouro">                     
                    VOLTAR AO CATÁLOGO                                         
                </BotaoPixel>                                                  
            </div>                                                             
        </section>                                                             
    );                                                                         
}                                                                              
                                                                                
export default NaoEncontrada;