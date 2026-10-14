// Exibição de um produto usando props
import { formatarMoeda } from '../utils/formatarMoeda.js'
function ItemCarrinho({ nome, preco, quantidade, img }) {
	const subtotal = preco * quantidade;

	return (
		<li className='item-carrinho'>
			<div className='item-titulo'>
				<img src={img} alt={nome} className="imagem-produto" />
				<h3>{nome}</h3>
			</div>
			<div className='item-infos'>
				<p>Valor:<br/>{formatarMoeda(preco)}</p>
				<p>Qtd:<br/>{quantidade}</p>
				<p>
					<strong>Subtotal:<br/>{formatarMoeda(subtotal)}</strong>
				</p>
			</div>
		</li>
	);
}

export default ItemCarrinho;