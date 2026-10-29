export function filtrarProdutos(produtos, termo) {
    if (!Array.isArray(produtos)) return [];                        
    if (!termo || !termo.trim()) return produtos;

    const termoLimpo = termo.trim().toLowerCase();
    return produtos.filter((p) => {                                            
        const nomeMatch = p.nome?.toLowerCase().includes(termoLimpo);          
        const categoriaMatch = p.categoria?.toLowerCase().includes(termoLimpo);
        return Boolean(nomeMatch || categoriaMatch);                           
    });
}