// Usa .toLocaleString para transformar o valor em uma string usando o formato de R$
export const formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
};