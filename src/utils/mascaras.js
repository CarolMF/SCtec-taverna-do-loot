// Máscara para validade no formato MM/AA                                                                                  
export const mascaraValidade = (valor) => {                                                                                
    const numeros = valor.split('').filter((c) => c >= '0' && c <= '9').join('');                                            
                                                                                                                            
    if (numeros.length > 2) {                                                                                                
    return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}`;                                                                
    }                                                                                                                        
                                                                                                                            
    return numeros;                                                                                                          
};