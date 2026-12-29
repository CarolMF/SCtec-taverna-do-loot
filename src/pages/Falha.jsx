// Mensagem "Tentativa de golpe identificada"
import BotaoPixel from '../components/BotaoPixel.jsx'
import falhaImg from '../assets/img/ui/fail.webp'

function Falha() {
    return (
        <main className='pagina-resultado pagina-falha'>
            <img src={falhaImg} alt='Falha' className='img-resultado' />
            <div className='texto-resultado'>
                <h1>Tentativa de Golpe</h1>
                <p>Atenção, o guarda foi alertado!</p>
                <p>Todos os números do cartão são iguais.</p>
                <p>Seus truques não funcionam aqui!</p>
                
                <BotaoPixel to="/pagamento" variant="ouro">                                                                                
                TENTAR NOVAMENTE                                                                                                         
                </BotaoPixel>                
            </div>
        </main>
    );
}

export default Falha;