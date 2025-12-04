// Funcionalidad del acordeón
        function toggleAccordion(header) {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.accordion-icon');
            
            if (content.classList.contains('active')) {
                content.classList.remove('active');
                icon.textContent = '+';
            } else {
                // Cerrar todos los demás acordeones
                document.querySelectorAll('.accordion-content.active').forEach(item => {
                    item.classList.remove('active');
                });
                document.querySelectorAll('.accordion-icon').forEach(item => {
                    item.textContent = '+';
                });
                
                // Abrir el acordeón actual
                content.classList.add('active');
                icon.textContent = '−';
            }
        }
        
        // Envío del formulario de contacto
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular el envío del formulario
            const submitBtn = e.target.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Mostrar mensaje de éxito
                if (window.LEAC && window.LEAC.showNotification) {
                    window.LEAC.showNotification('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
                }
                
                // Restablecer formulario
                e.target.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });