import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";                
import { RotaPrivada } from "./routes/RotaPrivada.jsx";
import Carrinho from "./pages/Carrinho.jsx";
import Pagamento from "./pages/Pagamento.jsx";
import Sucesso from "./pages/Sucesso.jsx";
import Falha from "./pages/Falha.jsx";
import NaoEncontrada from "./pages/NaoEncontrada.jsx";
import { Produtos } from "./pages/Produtos.jsx";
import { DetalheProduto } from "./pages/DetalheProduto.jsx";


function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route path='/' element={
					<Navigate to='/produtos'               
                    replace />} />
				<Route path='/produtos' element={<Produtos />} />
				<Route path="/produtos/:id" element={<DetalheProduto />} />
				<Route path='/carrinho' element={<Carrinho />} />
				<Route path='/sucesso' element={<Sucesso />} />
				<Route path='/falha' element={<Falha />} />
				<Route path='*' element={<NaoEncontrada />} />
				<Route 
					path='/pagamento' 
					element={
						<RotaPrivada>
							<Pagamento />
						</RotaPrivada>
					}
				/>
			</Route>
		</Routes>
	);
}

export default App;
