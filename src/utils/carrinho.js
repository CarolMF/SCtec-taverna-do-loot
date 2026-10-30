export function validarQuantidade(quantidadeDesejada, estoqueDisponivel) {
    if (estoqueDisponivel <= 0) {                             
        return { quantidade: 0, atingiuLimite: true, motivo:  
        "esgotado" };                                         
    }                                                         
    if (quantidadeDesejada > estoqueDisponivel) {             
        return { quantidade: estoqueDisponivel, atingiuLimite:
        true, motivo: "maximo" };                             
    }                                                         
    if (quantidadeDesejada < 1) {                             
        return { quantidade: 1, atingiuLimite: true, motivo:  
        "minimo" };                                           
    }                                                         
    return { quantidade: quantidadeDesejada, atingiuLimite:   
    false, motivo: null };                                    
}