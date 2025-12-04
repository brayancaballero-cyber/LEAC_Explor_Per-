// Funcionalidad de filtrado
        document.addEventListener('DOMContentLoaded', function() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            const destinationCards = document.querySelectorAll('[data-category]');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Actualizar botón activo
                    filterButtons.forEach(btn => {
                        btn.classList.remove('filter-active');
                        btn.classList.add('bg-white', 'text-gray-700');
                    });
                    
                    button.classList.add('filter-active');
                    button.classList.remove('bg-white', 'text-gray-700');
                    
                    const filter = button.dataset.filter;
                    
                    // Filtrar tarjetas
                    destinationCards.forEach(card => {
                        const categories = card.dataset.category;
                        
                        if (filter === 'all' || categories.includes(filter)) {
                            card.style.display = 'block';
                            anime({
                                targets: card,
                                opacity: [0, 1],
                                scale: [0.8, 1],
                                duration: 300,
                                easing: 'easeOutQuad'
                            });
                        } else {
                            anime({
                                targets: card,
                                opacity: [1, 0],
                                scale: [1, 0.8],
                                duration: 300,
                                easing: 'easeOutQuad',
                                complete: () => {
                                    card.style.display = 'none';
                                }
                            });
                        }
                    });
                });
            });
        });