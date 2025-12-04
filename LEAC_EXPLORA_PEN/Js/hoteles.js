 // Inicializar mapa
        document.addEventListener('DOMContentLoaded', function() {
            const map = L.map('map').setView([-13.1631, -72.5450], 6);

            // Capa satelital de Esri
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                attribution: '&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
            }).addTo(map);
            
            // Ubicación de hoteles
            const hotels = [
                { name: "Hotel Machu Picchu Sanctuary", lat: -13.1631, lng: -72.5450, price: "$189" },
                { name: "Casa Andina Premium Cusco", lat: -13.5160, lng: -71.9783, price: "$179" },
                { name: "Tierra Viva Valle Sagrado", lat: -13.3250, lng: -72.1136, price: "$159" },
                { name: "Sonesta Hotel Lima", lat: -12.0464, lng: -77.0428, price: "$99" },
                { name: "Jose Antonio Cusco", lat: -13.5160, lng: -71.9783, price: "$79" },
                { name: "Amazon EcoLodge Iquitos", lat: -3.7437, lng: -73.2519, price: "$149" },
                { name: "Casa Colonial Arequipa", lat: -16.3988, lng: -71.5350, price: "$119" },
                { name: "Paracas Luxury Resort", lat: -13.8590, lng: -76.2046, price: "$219" },
                { name: "Hotel Nazca Lines", lat: -14.8315, lng: -74.9340, price: "$230" },
                { name: "Huaraz Mountain Lodge", lat: -9.5261, lng: -77.5288, price: "$99" },
                { name: "Casa Boutique Trujillo", lat: -8.1120, lng: -79.0280, price: "$139" },
                { name: "Hotel Terraces Puno", lat: -15.8402, lng: -70.0219, price: "$109" }
];
            
            hotels.forEach(hotel => {
                const marker = L.marker([hotel.lat, hotel.lng]).addTo(map);
                marker.bindPopup(`<b>${hotel.name}</b><br>Precio: ${hotel.price}/noche`);
            });
            
            // Funcionalidad de filtrado
            const applyFiltersBtn = document.getElementById('applyFilters');
            const hotelCards = document.querySelectorAll('[data-category]');
            
            applyFiltersBtn.addEventListener('click', () => {
                const categoryFilter = document.getElementById('categoryFilter').value;
                const priceFilter = document.getElementById('priceFilter').value;
                const ratingFilter = document.getElementById('ratingFilter').value;
                
                hotelCards.forEach(card => {
                    let show = true;
                    
                    // Filtro por categoría
                    if (categoryFilter !== 'all') {
                        const category = card.dataset.category;
                        if (category !== categoryFilter) {
                            show = false;
                        }
                    }
                    
                    // Filtro por precio
                    if (priceFilter !== 'all' && show) {
                        const price = parseInt(card.dataset.price);
                        switch (priceFilter) {
                            case '0-50':
                                if (price > 50) show = false;
                                break;
                            case '50-100':
                                if (price <= 50 || price > 100) show = false;
                                break;
                            case '100-200':
                                if (price <= 100 || price > 200) show = false;
                                break;
                            case '200+':
                                if (price <= 200) show = false;
                                break;
                        }
                    }
                    
                    // Filtro por valoración
                    if (ratingFilter !== 'all' && show) {
                        const rating = parseFloat(card.dataset.rating);
                        const minRating = parseInt(ratingFilter);
                        if (rating < minRating) {
                            show = false;
                        }
                    }
                    
                    // Aplicar animación
                    if (show) {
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