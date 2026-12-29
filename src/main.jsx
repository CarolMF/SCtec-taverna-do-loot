import { StrictMode } from "react";
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import { CarrinhoProvider } from "./contexts/CarrinhoProvider.jsx";
import App from "./App.jsx";
import "./index.css";

// Onde o site fica no domínio, sem a barra do final: "/tavernadoloot" (ver `base` em vite.config.js).
// Com o basename, as rotas e os links continuam sendo escritos como "/produtos".
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<BrowserRouter basename={basename}>
			<CarrinhoProvider>
				<App />
			</CarrinhoProvider>
		</BrowserRouter>
	</StrictMode>,
);
