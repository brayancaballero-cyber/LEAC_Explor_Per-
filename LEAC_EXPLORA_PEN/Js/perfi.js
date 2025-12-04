document.addEventListener('DOMContentLoaded', function() {
            // Inicializar gráfico de puntos
            const chartDom = document.getElementById('pointsChart');
            const myChart = echarts.init(chartDom);
            
            const option = {
                title: {
                    text: 'Puntos ganados por mes',
                    textStyle: {
                        color: '#C65D00',
                        fontSize: 16
                    }
                },
                tooltip: {
                    trigger: 'axis'
                },
                xAxis: {
                    type: 'category',
                    data: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
                },
                yAxis: {
                    type: 'value'
                },
                series: [{
                    data: [500, 320, 280, 450, 680, 520, 380, 420, 580, 750, 620, 0],
                    type: 'line',
                    smooth: true,
                    lineStyle: {
                        color: '#C65D00',
                        width: 3
                    },
                    itemStyle: {
                        color: '#C65D00'
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(198, 93, 0, 0.3)'
                            }, {
                                offset: 1, color: 'rgba(198, 93, 0, 0.1)'
                            }]
                        }
                    }
                }]
            };
            
            myChart.setOption(option);
            
            // Animar barra de progreso
            setTimeout(() => {
                const progressBar = document.querySelector('.progress-bar');
                progressBar.style.width = '49%';
            }, 500);
            
            // Comprobar si el usuario ha iniciado sesión
            const savedUser = localStorage.getItem('leacUser');
            if (!savedUser) {
                // Mostrar mensaje de inicio de sesión requerido
                document.body.innerHTML = `
                    <div class="min-h-screen flex items-center justify-center bg-gray-50">
                        <div class="text-center">
                            <h1 class="font-display text-4xl font-bold text-primary mb-4">Acceso restringido</h1>
                            <p class="text-gray-600 mb-8">Por favor inicia sesión para acceder a tu perfil</p>
                            <button onclick="window.location.href='index.html'" class="bg-primary text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-colors">
                                Volver al Inicio
                            </button>
                        </div>
                    </div>
                `;
            }
        });