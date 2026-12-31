/* Hace editable el texto de la pieza al abrirla en el navegador. Para guardar: Ctrl+P, Guardar como PDF. */
for (const campo of document.querySelectorAll('[data-c]')) {
  campo.contentEditable = 'plaintext-only';
  campo.spellcheck = true;
}
