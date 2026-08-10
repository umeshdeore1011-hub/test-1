const orders = [
    { id: 101, customer: 'John', item: 'Pizza', price: 12, status: 'Completed' },
    { id: 102, customer: 'Emma', item: 'Burger', price: 8, status: 'Preparing' },
    { id: 103, customer: 'David', item: 'Pasta', price: 10, status: 'Pending' },
];

let nextOrderId = 104;
const uniqueCustomers = new Set(orders.map(order => order.customer));

const totalOrdersElement = document.getElementById('total-orders');
const revenueElement = document.getElementById('revenue');
const customersElement = document.getElementById('customers');
const availableTablesElement = document.getElementById('available-tables');
const orderTable = document.getElementById('order-table');

function renderOrders() {
    const rows = [
        '<tr>',
        '    <th>Order ID</th>',
        '    <th>Customer</th>',
        '    <th>Item</th>',
        '    <th>Status</th>',
        '</tr>',
    ];

    orders.forEach(order => {
        rows.push(`        <tr>`);
        rows.push(`            <td>#${order.id}</td>`);
        rows.push(`            <td>${order.customer}</td>`);
        rows.push(`            <td>${order.item}</td>`);
        rows.push(`            <td>${order.status}</td>`);
        rows.push(`        </tr>`);
    });

    orderTable.innerHTML = rows.join('\n');
}

function updateStats() {
    const totalOrders = orders.length;
    const revenue = orders.reduce((sum, order) => sum + order.price, 0);
    const customers = uniqueCustomers.size;
    const occupiedTables = orders.filter(order => order.status !== 'Completed').length;
    const availableTables = Math.max(0, 12 - occupiedTables);

    totalOrdersElement.textContent = totalOrders;
    revenueElement.textContent = `$${revenue}`;
    customersElement.textContent = customers;
    availableTablesElement.textContent = availableTables;
}

function addOrder(item, price) {
    const customerName = `Guest ${nextOrderId - 100}`;
    const newOrder = {
        id: nextOrderId,
        customer: customerName,
        item,
        price,
        status: 'Pending',
    };

    orders.push(newOrder);
    uniqueCustomers.add(customerName);
    nextOrderId += 1;

    renderOrders();
    updateStats();
}

function initialize() {
    document.querySelectorAll('.order-btn').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.dataset.item;
            const price = Number(button.dataset.price);
            addOrder(item, price);
        });
    });

    renderOrders();
    updateStats();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
