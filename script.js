const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeSidebarButton = document.getElementById('close-sidebar');
const cartItemsList = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');

let cart = [];

// Abre ou fecha a sidebar do carrinho
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.toggle('open'); 
});

closeSidebarButton.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
}); 

// **Função addToCart permanece, mas não é chamada por botões no HTML agora.**
// Se você quiser testar, pode chamá-la manualmente no console do navegador, por exemplo:
// addToCart('Meu Produto de Teste', 99.99);
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartDisplay();
    cartSidebar.classList.add('open'); // Abre a sidebar ao adicionar um item
}

// Remove um item do carrinho
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartDisplay();
}

// Atualiza a exibição do carrinho
function updateCartDisplay() {
    cartItemsList.innerHTML = ''; // Limpa a lista antes de reconstruir
    let total = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li>Seu carrinho está vazio.</li>';
    } else {
        cart.forEach(item => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}
                <button onclick="removeFromCart('${item.name}')">Remover</button>
            `;
            cartItemsList.appendChild(listItem);
            total += item.price * item.quantity;
        });
    }

    cartTotalSpan.textContent = total.toFixed(2);
}

// Ação ao finalizar compra
checkoutButton.addEventListener('click', () => {
    if (cart.length > 0) {
        alert('Compra finalizada com sucesso! Total: R$ ' + cartTotalSpan.textContent);
        cart = []; // Limpa o carrinho após a compra
        updateCartDisplay();
        cartSidebar.classList.remove('open');
    } else {
        alert('Seu carrinho está vazio. Adicione itens antes de finalizar a compra.');
    }
});

// Inicializa a exibição do carrinho
updateCartDisplay();




//aq esta os produtos que vao ser adicionados ao carrinho

const img1 = document.getElementById("img1")
img1.addEventListener('click', () => {
    addToCart("caixa completa de Semijoias", 3000);
})