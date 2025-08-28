/**
 * MarketSofia - Marketplace de Serviços Locais
 * Catálogo dinâmico de serviços com capacidades de filtragem e busca
 */

// Estrutura de dados dos serviços
const services = [
    {
        id: 1,
        name: "Limpeza Residencial Premium",
        description: "Serviço completo de limpeza residencial com produtos ecológicos e profissionais experientes.",
        category: "Limpeza",
        price: 120.00,
        rating: 4.8,
        provider: "Clean House Pro",
        image: "fas fa-broom",
        tags: ["residencial", "ecológico", "premium"]
    },
    {
        id: 2,
        name: "Manutenção Elétrica Residencial",
        description: "Instalação e reparo de sistemas elétricos residenciais com garantia e certificação.",
        category: "Elétrica",
        price: 80.00,
        rating: 4.9,
        provider: "ElétricaTech",
        image: "fas fa-bolt",
        tags: ["residencial", "instalação", "reparo"]
    },
    {
        id: 3,
        name: "Jardinagem e Paisagismo",
        description: "Criação e manutenção de jardins, poda de árvores e design paisagístico personalizado.",
        category: "Jardinagem",
        price: 150.00,
        rating: 4.7,
        provider: "Verde Vida",
        image: "fas fa-seedling",
        tags: ["paisagismo", "poda", "design"]
    },
    {
        id: 4,
        name: "Encanamento e Hidráulica",
        description: "Reparos hidráulicos, instalação de torneiras, chuveiros e sistemas de aquecimento.",
        category: "Hidráulica",
        price: 90.00,
        rating: 4.6,
        provider: "AquaFix",
        image: "fas fa-wrench",
        tags: ["reparo", "instalação", "aquecimento"]
    },
    {
        id: 5,
        name: "Pintura Residencial e Comercial",
        description: "Pintura interna e externa com tintas de alta qualidade e acabamento profissional.",
        category: "Pintura",
        price: 200.00,
        rating: 4.8,
        provider: "Cores & Arte",
        image: "fas fa-paint-roller",
        tags: ["residencial", "comercial", "acabamento"]
    },
    {
        id: 6,
        name: "Montagem de Móveis",
        description: "Montagem profissional de móveis planejados, estantes, guarda-roupas e móveis em geral.",
        category: "Montagem",
        price: 60.00,
        rating: 4.5,
        provider: "MontaFácil",
        image: "fas fa-screwdriver-wrench",
        tags: ["móveis", "planejados", "montagem"]
    },
    {
        id: 7,
        name: "Serviços de Marcenaria",
        description: "Móveis sob medida, reparos em madeira e projetos de marcenaria personalizada.",
        category: "Marcenaria",
        price: 180.00,
        rating: 4.9,
        provider: "Madeira & Arte",
        image: "fas fa-hammer",
        tags: ["sob medida", "madeira", "personalizada"]
    },
    {
        id: 8,
        name: "Dedetização e Controle de Pragas",
        description: "Eliminação de insetos, roedores e pragas urbanas com produtos seguros e eficazes.",
        category: "Dedetização",
        price: 100.00,
        rating: 4.7,
        provider: "PragaZero",
        image: "fas fa-bug-slash",
        tags: ["insetos", "roedores", "urbanas"]
    },
    {
        id: 9,
        name: "Limpeza de Piscinas",
        description: "Manutenção completa de piscinas, tratamento químico da água e limpeza de filtros.",
        category: "Limpeza",
        price: 85.00,
        rating: 4.6,
        provider: "AquaClean",
        image: "fas fa-water",
        tags: ["piscina", "químico", "filtros"]
    },
    {
        id: 10,
        name: "Instalação de Ar Condicionado",
        description: "Instalação, manutenção e reparo de sistemas de ar condicionado residencial e comercial.",
        category: "Climatização",
        price: 160.00,
        rating: 4.8,
        provider: "ClimaConfort",
        image: "fas fa-snowflake",
        tags: ["ar condicionado", "manutenção", "comercial"]
    },
    {
        id: 11,
        name: "Chaveiro 24 Horas",
        description: "Abertura de fechaduras, cópia de chaves e instalação de sistemas de segurança.",
        category: "Segurança",
        price: 50.00,
        rating: 4.4,
        provider: "ChaveMaster",
        image: "fas fa-key",
        tags: ["fechaduras", "chaves", "24 horas"]
    },
    {
        id: 12,
        name: "Lavagem de Carros Premium",
        description: "Lavagem completa, enceramento e limpeza detalhada de veículos com produtos premium.",
        category: "Automotivo",
        price: 45.00,
        rating: 4.7,
        provider: "AutoShine",
        image: "fas fa-car",
        tags: ["lavagem", "enceramento", "premium"]
    }
];

// Variáveis globais
let filteredServices = [...services];
let currentCategory = '';
let currentSearchTerm = '';

// Elementos do DOM
const servicesGrid = document.getElementById('servicesGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');

/**
 * Inicializa a aplicação do marketplace
 */
function initializeMarketplace() {
    populateCategoryFilter();
    renderServices(services);
    updateResultCount();
    attachEventListeners();
}

/**
 * Popula o dropdown de filtro de categoria com categorias únicas
 */
function populateCategoryFilter() {
    const categories = [...new Set(services.map(service => service.category))];
    categories.sort();
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

/**
 * Renderiza os serviços na grade
 * @param {Array} servicesToRender - Array de objetos de serviço para exibir
 */
function renderServices(servicesToRender) {
    if (servicesToRender.length === 0) {
        servicesGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    servicesGrid.style.display = 'flex';
    noResults.style.display = 'none';
    
    servicesGrid.innerHTML = servicesToRender.map(service => createServiceCard(service)).join('');
    
    // Adiciona animação aos cartões
    const cards = servicesGrid.querySelectorAll('.service-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

/**
 * Cria HTML para um cartão de serviço
 * @param {Object} service - Objeto do serviço
 * @returns {string} String HTML para o cartão de serviço
 */
function createServiceCard(service) {
    const stars = generateStarRating(service.rating);
    const formattedPrice = service.price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    return `
        <div class="col-lg-4 col-md-6">
            <div class="card h-100 service-card shadow-sm border-0">
                <div class="card-body d-flex flex-column">
                    <!-- Ícone e Categoria do Serviço -->
                    <div class="d-flex align-items-center mb-3">
                        <div class="service-icon me-3">
                            <i class="${service.image} fa-2x text-primary"></i>
                        </div>
                        <div>
                            <span class="badge bg-secondary mb-1">${service.category}</span>
                            <h5 class="card-title mb-0">${service.name}</h5>
                        </div>
                    </div>
                    
                    <!-- Descrição do Serviço -->
                    <p class="card-text text-muted mb-3 flex-grow-1">
                        ${service.description}
                    </p>
                    
                    <!-- Informações do Prestador -->
                    <div class="d-flex align-items-center mb-3">
                        <i class="fas fa-user-tie me-2 text-muted"></i>
                        <small class="text-muted">${service.provider}</small>
                    </div>
                    
                    <!-- Avaliação e Preço -->
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="rating">
                            ${stars}
                            <small class="text-muted ms-1">(${service.rating})</small>
                        </div>
                        <div class="price">
                            <span class="h5 text-success mb-0">${formattedPrice}</span>
                        </div>
                    </div>
                    
                    <!-- Botão de Ação -->
                    <button class="btn btn-outline-primary w-100" onclick="addToCart(${service.id})">
                        <i class="fas fa-shopping-cart me-2"></i>Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Gera HTML da avaliação por estrelas
 * @param {number} rating - Valor da avaliação (0-5)
 * @returns {string} String HTML para avaliação por estrelas
 */
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHtml = '';
    
    // Estrelas cheias
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star text-warning"></i>';
    }
    
    // Meia estrela
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    // Estrelas vazias
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star text-warning"></i>';
    }
    
    return starsHtml;
}

/**
 * Filtra serviços baseado no termo de busca atual e categoria
 */
function filterServices() {
    filteredServices = services.filter(service => {
        const matchesSearch = currentSearchTerm === '' || 
            service.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            service.description.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            service.provider.toLowerCase().includes(currentSearchTerm.toLowerCase());
            
        const matchesCategory = currentCategory === '' || service.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    renderServices(filteredServices);
    updateResultCount();
}

/**
 * Atualiza o contador de resultados
 */
function updateResultCount() {
    resultCount.textContent = filteredServices.length;
}

/**
 * Gerencia a entrada de busca
 */
function handleSearch() {
    currentSearchTerm = searchInput.value.trim();
    filterServices();
}

/**
 * Gerencia a mudança do filtro de categoria
 */
function handleCategoryChange() {
    currentCategory = categoryFilter.value;
    filterServices();
}

/**
 * Adiciona serviço ao carrinho
 * @param {number} serviceId - ID do serviço
 */
function addToCart(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (service) {
        // Recupera carrinho do localStorage ou cria um novo
        let cart = JSON.parse(localStorage.getItem('marketSofiaCart')) || [];
        
        // Verifica se o serviço já está no carrinho
        const existingItemIndex = cart.findIndex(item => item.id === serviceId);
        
        if (existingItemIndex !== -1) {
            // Se já existe, incrementa a quantidade
            cart[existingItemIndex].quantity += 1;
        } else {
            // Se não existe, adiciona novo item
            cart.push({
                ...service,
                quantity: 1
            });
        }
        
        // Salva no localStorage
        localStorage.setItem('marketSofiaCart', JSON.stringify(cart));
        
        // Redireciona para a página do carrinho
        window.location.href = '/carrinho';
    }
}

/**
 * Anexa os ouvintes de eventos
 */
function attachEventListeners() {
    // Entrada de busca com debounce
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(handleSearch, 300);
    });
    
    // Filtro de categoria
    categoryFilter.addEventListener('change', handleCategoryChange);
    
    // Limpa busca ao pressionar tecla Escape
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            currentSearchTerm = '';
            filterServices();
        }
    });
}

// Inicializa a aplicação quando o DOM é carregado
document.addEventListener('DOMContentLoaded', initializeMarketplace);
