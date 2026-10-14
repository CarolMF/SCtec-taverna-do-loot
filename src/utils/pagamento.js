// Regra que identifica se os dígitos são todos iguais
function validaCartao(cartao) {
    const cartaoLimpo = cartao.replaceAll(' ', '').replaceAll('-', '');
    // Checa se todos os dígitos são iguais ao primeiro
    const digitosIguais = [...cartaoLimpo].every(c => c === cartaoLimpo[0]);
    // Retorna retorna false (inválido) se todos os dígitos forem iguais
    return !digitosIguais
}

export default validaCartao;