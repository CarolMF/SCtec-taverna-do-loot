export function filtrarProdutos(produtos, termo) {
    if (!Array.isArray(produtos)) return [];                        
    if (!termo || !termo.trim()) return produtos;

    const termoLimpo = termo.trim().toLowerCase();
    return produtos.filter((p) => 
        p.nome.toLowerCase().includes(termoLimpo)
    );
}