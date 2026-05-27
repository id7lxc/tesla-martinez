/* FORM — WhatsApp form submit */
export function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre   = form.querySelector('input[type="text"]').value;
    const telefono = form.querySelector('input[type="tel"]').value;
    const servicio = form.querySelector('select').value;
    const mensaje  = form.querySelector('textarea').value;
    const text = `Hola, mi nombre es ${nombre}. Teléfono: ${telefono}. Necesito: ${servicio}.${mensaje ? ' Mensaje: ' + mensaje : ''}`;
    window.open(`https://wa.me/529671113296?text=${encodeURIComponent(text)}`, '_blank');
  });
}
