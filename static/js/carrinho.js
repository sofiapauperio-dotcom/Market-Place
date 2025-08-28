/**
 * MarketSofia - Página do Carrinho
 * Funcionalidades do carrinho de compras
 */

// Variáveis globais
let cart = JSON.parse(localStorage.getItem('marketSofiaCart')) || [];

// Elementos do DOM
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartMessage = document.getElementById('emptyCart');
const cartCountBadge = document.getElementById('cartCount');
const subtotalElement = document.getElementById('subtotal');
const serviceFeeElement = document.getElementById('serviceFee');
const totalElement = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

/**
 * Inicializa a página do carrinho
 */
function initializeCart() {
    renderCartItems();
    updateCartSummary();
    attachEventListeners();
}

/**
 * Renderiza os itens do carrinho
 */
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        emptyCartMessage.style.display = 'block';
        checkoutBtn.disabled = true;
        return;
    }

    emptyCartMessage.style.display = 'none';
    checkoutBtn.disabled = false;

    const cartHTML = cart.map((item, index) => createCartItemHTML(item, index)).join('');
    cartItemsContainer.innerHTML = cartHTML;
}

/**
 * Cria HTML para um item do carrinho
 * @param {Object} item - Item do carrinho
 * @param {number} index - Índice do item
 * @returns {string} HTML do item
 */
function createCartItemHTML(item, index) {
    const formattedPrice = item.price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    return `
        <div class="cart-item border-bottom py-3" data-index="${index}">
            <div class="row align-items-center">
                <div class="col-md-2 text-center">
                    <div class="service-icon-small">
                        <i class="${item.image} fa-2x text-primary"></i>
                    </div>
                </div>
                <div class="col-md-6">
                    <h6 class="mb-1">${item.name}</h6>
                    <small class="text-muted">
                        <i class="fas fa-user-tie me-1"></i>${item.provider}
                    </small>
                    <div class="mt-1">
                        <span class="badge bg-secondary">${item.category}</span>
                    </div>
                </div>
                <div class="col-md-2 text-center">
                    <div class="quantity-controls">
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2 fw-bold">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${index}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2 text-end">
                    <div class="price-info">
                        <div class="fw-bold text-success">${formattedPrice}</div>
                        ${item.quantity > 1 ? `<small class="text-muted">cada</small>` : ''}
                    </div>
                    <button class="btn btn-sm btn-outline-danger mt-1" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Atualiza a quantidade de um item
 * @param {number} index - Índice do item
 * @param {number} newQuantity - Nova quantidade
 */
function updateQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }

    cart[index].quantity = newQuantity;
    saveCart();
    renderCartItems();
    updateCartSummary();
}

/**
 * Remove um item do carrinho
 * @param {number} index - Índice do item a ser removido
 */
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCartItems();
    updateCartSummary();
}

/**
 * Atualiza o resumo do carrinho
 */
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const serviceFee = subtotal * 0.05; // 5% de taxa de serviço
    const total = subtotal + serviceFee;

    cartCountBadge.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    subtotalElement.textContent = subtotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
    serviceFeeElement.textContent = serviceFee.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
    totalElement.textContent = total.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

/**
 * Limpa o carrinho
 */
function clearCart() {
    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
        cart = [];
        saveCart();
        renderCartItems();
        updateCartSummary();
    }
}

/**
 * Finaliza o pedido
 */
function checkout() {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceFee = total * 0.05;
    const finalTotal = total + serviceFee;

    alert(`Pedido finalizado com sucesso!\\n\\nTotal: ${finalTotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })}\\n\\nEm breve você receberá as informações de contato dos prestadores de serviço.`);

    // Limpar carrinho após finalizar
    cart = [];
    saveCart();
    renderCartItems();
    updateCartSummary();
}

/**
 * Salva o carrinho no localStorage
 */
function saveCart() {
    localStorage.setItem('marketSofiaCart', JSON.stringify(cart));
}

/**
 * Anexa os ouvintes de eventos
 */
function attachEventListeners() {
    clearCartBtn.addEventListener('click', clearCart);
    checkoutBtn.addEventListener('click', checkout);
}

// Inicializa a aplicação quando o DOM é carregado
document.addEventListener('DOMContentLoaded', initializeCart);