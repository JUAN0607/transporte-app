const crypto = require('crypto');

/**
 * Genera un Salt aleatorio de 16 bytes en formato hexadecimal.
 */
function generarSalt() {
    return crypto.randomBytes(16).toString('hex');
}

/**
 * Algoritmo de Hashing Criptográfico Propio.
 * Combina la contraseña con el Salt mediante una técnica de salpimentado inverso 
 * y aplica el algoritmo SHA-256 nativo de Node.js.
 */
function generarHash(password, salt) {
    // Técnica propia: Invertimos estructuralmente el salt y concatenamos la contraseña en medio
    const saltInvertido = salt.split('').reverse().join('');
    const entradaCombinada = saltInvertido + password + salt;
    
    // Generación del hash usando SHA-256 nativo
    return crypto.createHash('sha256').update(entradaCombinada).digest('hex');
}

/**
 * Valida las credenciales comparando el hash generado con el almacenado.
 */
function verificarContrasena(passwordIngresada, saltAlmacenado, hashAlmacenado) {
    const nuevoHash = generarHash(passwordIngresada, saltAlmacenado);
    return nuevoHash === hashAlmacenado;
}

module.exports = {
    generarSalt,
    generarHash,
    verificarContrasena
};