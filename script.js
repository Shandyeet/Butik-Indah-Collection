// ----------------------------------------------------
// DATA MASTER GLOBAL STATE — Butik Indah Collection ERP
// ----------------------------------------------------
let currentUser = { name: "Admin", role: "Staff" };
let currentPrintingPOId = null;

let inventoryData = [
    { code: "BRG-001", name: "Gamis Premium", stock: 120, minStock: 50, unit: "Pcs", location: "Rak A1", reorderPoint: 60, safetyStock: 30, costPerUnit: 250000 },
    { code: "BRG-002", name: "Hijab Pashmina", stock: 200, minStock: 80, unit: "Pcs", location: "Rak B1", reorderPoint: 100, safetyStock: 50, costPerUnit: 85000 },
    { code: "BRG-003", name: "Tunik Modern", stock: 80, minStock: 40, unit: "Pcs", location: "Rak A2", reorderPoint: 50, safetyStock: 25, costPerUnit: 175000 },
    { code: "BRG-004", name: "Hijab Segi Empat", stock: 45, minStock: 60, unit: "Pcs", location: "Rak B2", reorderPoint: 70, safetyStock: 35, costPerUnit: 120000 },
    { code: "BRG-005", name: "Aksesoris Fashion", stock: 300, minStock: 100, unit: "Pcs", location: "Rak C1", reorderPoint: 120, safetyStock: 60, costPerUnit: 45000 }
];

let supplierData = [
    { name: "PT Fashion Textile Indonesia", category: "Kain & Bahan", rating: "4.8 / 5.0", leadTime: "3 Hari", contact: "sales@fashiontextile.co.id", recommended: true, outstandingInvoice: 18500000, deliveryPerf: "98%" },
    { name: "PT Hijab Nusantara", category: "Hijab & Aksesoris", rating: "4.5 / 5.0", leadTime: "2 Hari", contact: "order@hijabnusantara.com", recommended: true, outstandingInvoice: 12500000, deliveryPerf: "95%" },
    { name: "PT Kain Premium Indonesia", category: "Kain Premium", rating: "4.9 / 5.0", leadTime: "5 Hari", contact: "info@kainpremium.co.id", recommended: true, outstandingInvoice: 17500000, deliveryPerf: "92%" }
];

let customerData = [
    { id: "CUST-001", name: "Nurul Aisyah", contact: "0812-3456-7890", orders: 12, totalSpent: 4250000, segment: "Premium", lastTrans: "2026-06-28" },
    { id: "CUST-002", name: "Siti Rahmawati", contact: "0856-7890-1234", orders: 8, totalSpent: 2150000, segment: "Regular", lastTrans: "2026-06-25" },
    { id: "CUST-003", name: "Dewi Sartika", contact: "0878-9012-3456", orders: 15, totalSpent: 5670000, segment: "Premium", lastTrans: "2026-06-29" },
    { id: "CUST-004", name: "Rina Marlina", contact: "0821-2345-6789", orders: 3, totalSpent: 890000, segment: "Casual", lastTrans: "2026-06-20" },
    { id: "CUST-005", name: "Fitri Handayani", contact: "0896-5432-1098", orders: 6, totalSpent: 1875000, segment: "Regular", lastTrans: "2026-06-27" }
];

let purchaseRequisitions = [
    { id: "PR-2026-001", date: "2026-06-22", productCode: "BRG-001", productName: "Gamis Premium", qty: 50, supplier: "PT Fashion Textile Indonesia", estimatedCost: 12500000, status: "Pending", deliveryDate: "2026-07-05", note: "Stok Gamis Premium menipis menjelang musim lebaran" },
    { id: "PR-2026-002", date: "2026-06-24", productCode: "BRG-004", productName: "Hijab Segi Empat", qty: 40, supplier: "PT Hijab Nusantara", estimatedCost: 4800000, status: "Pending", deliveryDate: "2026-07-08", note: "Hijab Segi Empat best seller, perlu stok tambahan" },
    { id: "PR-2026-003", date: "2026-06-20", productCode: "BRG-002", productName: "Hijab Pashmina", qty: 100, supplier: "PT Hijab Nusantara", estimatedCost: 8500000, status: "Approved", deliveryDate: "2026-06-28", note: "Permintaan Hijab Pashmina meningkat 40%" }
];

let purchaseOrders = [
    { id: "PO-2026-001", date: "2026-06-21", supplier: "PT Hijab Nusantara", value: 8500000, payTerm: "Net 30 Days", status: "On Delivery", derivedFromPR: "PR-2026-003" }
];

let salesOrders = [
    { id: "SO-2026-001", date: "2026-06-27", customer: "Nurul Aisyah", product: "Gamis Premium", qty: 2, total: 1000000, status: "Completed" },
    { id: "SO-2026-002", date: "2026-06-28", customer: "Dewi Sartika", product: "Hijab Pashmina", qty: 5, total: 850000, status: "Completed" },
    { id: "SO-2026-003", date: "2026-06-28", customer: "Siti Rahmawati", product: "Tunik Modern", qty: 1, total: 350000, status: "Delivery" },
    { id: "SO-2026-004", date: "2026-06-29", customer: "Fitri Handayani", product: "Hijab Segi Empat", qty: 3, total: 720000, status: "Pending" },
    { id: "SO-2026-005", date: "2026-06-29", customer: "Rina Marlina", product: "Aksesoris Fashion", qty: 4, total: 360000, status: "Pending" }
];

let analyticsProducts = [
    { name: "Gamis Premium", sold: 520, revenue: 87000000, margin: "45%" },
    { name: "Hijab Pashmina", sold: 380, revenue: 52000000, margin: "40%" },
    { name: "Tunik Modern", sold: 210, revenue: 41000000, margin: "38%" },
    { name: "Hijab Segi Empat", sold: 180, revenue: 33000000, margin: "42%" },
    { name: "Aksesoris Fashion", sold: 450, revenue: 24000000, margin: "50%" }
];

// ----------------------------------------------------
// SYSTEM BOOTSTRAP
// ----------------------------------------------------
window.onload = function() {
    renderAllTables();
};

function renderAllTables() {
    renderDashboardLowStock();
    renderInventoryModule();
    renderPRModule();
    renderPOModule();
    renderSOModule();
    renderSupplierModule();
    renderCustomerModule();
    renderAnalyticsProducts();
    updateKPICounts();
    updateO2CCounts();
    updateInventorySummary();
}

// ----------------------------------------------------
// LOGIN / LOGOUT
// ----------------------------------------------------
function handleLogin() {
    const roleSelect = document.getElementById("login-role").value;
    if (roleSelect === "Staff") {
        currentUser = { name: "Admin", role: "Staff" };
        document.getElementById("display-user-name").innerText = "Admin";
        document.getElementById("display-user-name").style.color = "#C9A84C";
        document.getElementById("display-user-role").innerText = "Staf Operasional";
        document.getElementById("display-user-role").style.background = "#28a745";
    } else {
        currentUser = { name: "Shandy", role: "Manager" };
        document.getElementById("display-user-name").innerText = "Shandy";
        document.getElementById("display-user-name").style.color = "#C9A84C";
        document.getElementById("display-user-role").innerText = "Manajer SCM";
        document.getElementById("display-user-role").style.background = "#6a1b9a";
    }
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("app-container").style.display = "flex";
    switchModule('dashboard');
    renderAllTables();
}

function handleLogout() {
    document.getElementById("app-container").style.display = "none";
    document.getElementById("login-screen").style.display = "flex";
}

function switchModule(moduleId, element) {
    const modules = document.getElementsByClassName("app-module");
    for (let i = 0; i < modules.length; i++) {
        modules[i].classList.remove("active-module");
    }
    document.getElementById("module-" + moduleId).classList.add("active-module");
    if (element) {
        const navItems = document.getElementsByClassName("nav-item");
        for (let j = 0; j < navItems.length; j++) {
            navItems[j].classList.remove("active");
        }
        element.classList.add("active");
    }
}

// ----------------------------------------------------
// DASHBOARD KPI
// ----------------------------------------------------
function updateKPICounts() {
    const totalSales = 245000000;
    const totalOrders = 1250;
    const activeCustomers = 580;
    const inventoryLevel = "72%";
    const outstandingPayables = 48500000;
    const outstandingReceivables = 32750000;
    const cashBalance = 127800000;
    const inventoryAccuracy = "95%";

    document.getElementById("kpi-total-sales").innerText = "Rp " + totalSales.toLocaleString('id-ID');
    document.getElementById("kpi-total-orders").innerText = totalOrders;
    document.getElementById("kpi-active-customers").innerText = activeCustomers;
    document.getElementById("kpi-inventory-level").innerText = inventoryLevel;
    document.getElementById("kpi-outstanding-payables").innerText = "Rp " + outstandingPayables.toLocaleString('id-ID');
    document.getElementById("kpi-outstanding-receivables").innerText = "Rp " + outstandingReceivables.toLocaleString('id-ID');
    document.getElementById("kpi-cash-balance").innerText = "Rp " + cashBalance.toLocaleString('id-ID');
    document.getElementById("kpi-inventory-accuracy").innerText = inventoryAccuracy;
}

function renderDashboardLowStock() {
    const tbody = document.getElementById("dashboard-low-stock-table");
    tbody.innerHTML = "";
    const lowStock = inventoryData.filter(i => i.stock <= i.reorderPoint);
    if (lowStock.length === 0) {
        tbody.innerHTML = "<tr><td colspan='7' style='text-align:center; color:green; font-weight:600;'>Semua stok dalam kondisi aman</td></tr>";
        return;
    }
    lowStock.forEach(item => {
        let badgeClass = item.stock <= item.safetyStock ? "badge-danger" : "badge-warning";
        let badgeText = item.stock <= item.safetyStock ? "Kritis" : "Peringatan";
        tbody.innerHTML += `
            <tr>
                <td><strong>${item.code}</strong></td>
                <td>${item.name}</td>
                <td style="color:red; font-weight:700;">${item.stock}</td>
                <td>${item.reorderPoint}</td>
                <td>${item.unit}</td>
                <td><span class="badge ${badgeClass}">${badgeText}</span></td>
                <td><button class="btn btn-sm" onclick="triggerQuickPR('${item.code}')">Buat PR</button></td>
            </tr>`;
    });
}

function triggerQuickPR(matCode) {
    switchModule('inventory');
    runMRPCalculation();
}

// ----------------------------------------------------
// P2P — PURCHASE REQUISITION
// ----------------------------------------------------
function renderPRModule() {
    const tbody = document.getElementById("pr-table-body");
    tbody.innerHTML = "";
    purchaseRequisitions.forEach(pr => {
        let badge = "";
        if (pr.status === "Pending") badge = `<span class="badge badge-warning">Menunggu Approval</span>`;
        if (pr.status === "Approved") badge = `<span class="badge badge-success">Disetujui</span>`;
        if (pr.status === "Rejected") badge = `<span class="badge badge-danger">Ditolak</span>`;
        let actionBtn = `<span class="text-muted">-</span>`;
        if (pr.status === "Pending") {
            if (currentUser.role === "Manager") {
                actionBtn = `
                    <div class="gap-10 d-flex" style="justify-content:center;">
                        <button class="btn btn-sm" style="background-color:var(--success)" onclick="processApproval('${pr.id}', 'Approve')">Setujui</button>
                        <button class="btn btn-sm" style="background-color:var(--danger)" onclick="processApproval('${pr.id}', 'Reject')">Tolak</button>
                    </div>`;
            } else {
                actionBtn = `<button class="btn btn-sm btn-secondary" onclick="deletePR('${pr.id}')">Hapus</button>`;
            }
        }
        tbody.innerHTML += `
            <tr>
                <td><strong>${pr.id}</strong></td>
                <td>${pr.date}</td>
                <td><strong>${pr.productName}</strong><br><small>${pr.qty} ${pr.unit || "Pcs"}</small></td>
                <td>${pr.supplier}</td>
                <td class="text-bold">Rp ${pr.estimatedCost.toLocaleString('id-ID')}</td>
                <td>${badge}</td>
                <td>${actionBtn}</td>
            </tr>`;
    });
}

function deletePR(prId) {
    if (!confirm("Hapus PR " + prId + "?")) return;
    const idx = purchaseRequisitions.findIndex(p => p.id === prId);
    if (idx > -1) purchaseRequisitions.splice(idx, 1);
    renderAllTables();
}

function processApproval(prId, decision) {
    const pr = purchaseRequisitions.find(p => p.id === prId);
    if (!pr) return;
    if (decision === 'Approve') {
        pr.status = "Approved";
        const newPo = {
            id: "PO-2026-0" + (purchaseOrders.length + 1),
            date: new Date().toISOString().split('T')[0],
            supplier: pr.supplier,
            value: pr.estimatedCost,
            payTerm: "Net 30 Days",
            status: "Waiting Supplier Confirmation",
            derivedFromPR: pr.id
        };
        purchaseOrders.push(newPo);
        alert("PR " + prId + " disetujui! PO " + newPo.id + " otomatis dibuat.");
    } else {
        pr.status = "Rejected";
        alert("PR " + prId + " ditolak.");
    }
    renderAllTables();
}

function openNewPRModal() {
    const select = document.getElementById("pr-material-select");
    select.innerHTML = "";
    inventoryData.forEach(i => {
        select.innerHTML += `<option value="${i.code}">${i.name}</option>`;
    });
    autoFillSupplierRecommendation();
    document.getElementById("modal-new-pr").style.display = "flex";
}

function closeNewPRModal() {
    document.getElementById("modal-new-pr").style.display = "none";
}

function autoFillSupplierRecommendation() {
    const matCode = document.getElementById("pr-material-select").value;
    const mat = inventoryData.find(i => i.code === matCode);
    let match = supplierData.find(s => s.category.includes("Kain") && mat && mat.name.includes("Gamis")) ||
                supplierData.find(s => s.category.includes("Hijab") && mat && mat.name.includes("Hijab")) ||
                supplierData.find(s => s.category.includes("Kain Premium") && mat && (mat.name.includes("Tunik") || mat.name.includes("Segi"))) ||
                supplierData[0];
    document.getElementById("pr-supplier-input").value = match ? match.name : supplierData[0].name;
}

function submitNewPR() {
    const matCode = document.getElementById("pr-material-select").value;
    const mat = inventoryData.find(i => i.code === matCode);
    const qty = parseInt(document.getElementById("pr-qty-input").value);
    const supplier = document.getElementById("pr-supplier-input").value;
    const note = document.getElementById("pr-notes-input").value;
    if (!mat || !qty) return alert("Lengkapi data pengajuan.");
    const cost = qty * (mat.costPerUnit || 100000);
    const newPr = {
        id: "PR-2026-0" + (purchaseRequisitions.length + 1),
        date: new Date().toISOString().split('T')[0],
        productCode: matCode,
        productName: mat.name,
        qty: qty,
        unit: mat.unit,
        supplier: supplier,
        estimatedCost: cost,
        status: "Pending",
        deliveryDate: "2026-07-15",
        note: note || "Pengadaan rutin operasional."
    };
    purchaseRequisitions.push(newPr);
    closeNewPRModal();
    renderAllTables();
    alert("PR " + newPr.id + " berhasil dibuat.");
}

// ----------------------------------------------------
// P2P — PURCHASE ORDER
// ----------------------------------------------------
function renderPOModule() {
    const tbody = document.getElementById("po-table-body");
    tbody.innerHTML = "";
    purchaseOrders.forEach(po => {
        let badgeStatus = `<span class="badge badge-info">${po.status}</span>`;
        if (po.status === "Completed") badgeStatus = `<span class="badge badge-success">Completed</span>`;
        if (po.status === "On Delivery") badgeStatus = `<span class="badge badge-warning">On Delivery</span>`;
        tbody.innerHTML += `
            <tr>
                <td><strong>${po.id}</strong></td>
                <td>${po.date}</td>
                <td>${po.supplier}</td>
                <td class="text-bold">Rp ${po.value.toLocaleString('id-ID')}</td>
                <td><code>${po.payTerm}</code></td>
                <td>${badgeStatus}</td>
                <td><button class="btn btn-outline btn-sm" onclick="openPrintPO('${po.id}')"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg> Cetak</button></td>
            </tr>`;
    });
}

// ----------------------------------------------------
// O2C — SALES ORDER
// ----------------------------------------------------
function updateO2CCounts() {
    const total = salesOrders.length;
    const pending = salesOrders.filter(s => s.status === "Pending").length;
    const delivery = salesOrders.filter(s => s.status === "Delivery").length;
    const completed = salesOrders.filter(s => s.status === "Completed").length;
    document.getElementById("so-total").innerText = total;
    document.getElementById("so-pending").innerText = pending;
    document.getElementById("so-delivery").innerText = delivery;
    document.getElementById("so-completed").innerText = completed;
}

function renderSOModule() {
    const tbody = document.getElementById("so-table-body");
    tbody.innerHTML = "";
    salesOrders.forEach(so => {
        let badge = `<span class="badge badge-info">${so.status}</span>`;
        if (so.status === "Completed") badge = `<span class="badge badge-success">Completed</span>`;
        if (so.status === "Delivery") badge = `<span class="badge badge-warning">Delivery</span>`;
        if (so.status === "Pending") badge = `<span class="badge badge-secondary">Pending</span>`;
        tbody.innerHTML += `
            <tr>
                <td><strong>${so.id}</strong></td>
                <td>${so.date}</td>
                <td>${so.customer}</td>
                <td>${so.product}</td>
                <td>${so.qty}</td>
                <td class="text-bold">Rp ${so.total.toLocaleString('id-ID')}</td>
                <td>${badge}</td>
            </tr>`;
    });
}

function openNewSalesOrderModal() {
    const custSelect = document.getElementById("so-customer-select");
    const prodSelect = document.getElementById("so-product-select");
    custSelect.innerHTML = "";
    prodSelect.innerHTML = "";
    customerData.forEach(c => {
        custSelect.innerHTML += `<option value="${c.name}">${c.name}</option>`;
    });
    inventoryData.forEach(i => {
        prodSelect.innerHTML += `<option value="${i.code}">${i.name} - Rp ${(i.costPerUnit * 2).toLocaleString('id-ID')}</option>`;
    });
    document.getElementById("modal-new-so").style.display = "flex";
}

function closeNewSalesOrderModal() {
    document.getElementById("modal-new-so").style.display = "none";
}

function submitNewSO() {
    const customer = document.getElementById("so-customer-select").value;
    const prodCode = document.getElementById("so-product-select").value;
    const qty = parseInt(document.getElementById("so-qty-input").value);
    const prod = inventoryData.find(i => i.code === prodCode);
    if (!customer || !prod || !qty) return alert("Lengkapi data.");
    const price = prod.costPerUnit * 2;
    const total = price * qty;
    const newSO = {
        id: "SO-2026-00" + (salesOrders.length + 1),
        date: new Date().toISOString().split('T')[0],
        customer: customer,
        product: prod.name,
        qty: qty,
        total: total,
        status: "Pending"
    };
    salesOrders.push(newSO);
    prod.stock -= qty;
    closeNewSalesOrderModal();
    renderAllTables();
    alert("Sales Order " + newSO.id + " berhasil dibuat (VA01).");
}

// ----------------------------------------------------
// INVENTORY
// ----------------------------------------------------
function updateInventorySummary() {
    const totalStock = inventoryData.reduce((sum, i) => sum + i.stock, 0);
    document.getElementById("inv-stock-level").innerText = totalStock;
    document.getElementById("inv-incoming").innerText = "350";
    document.getElementById("inv-outgoing").innerText = "180";
    document.getElementById("inv-top-selling").innerText = "Gamis Premium";
}

function renderInventoryModule() {
    const tbody = document.getElementById("inventory-table-body");
    tbody.innerHTML = "";
    inventoryData.forEach(item => {
        let badge = `<span class="badge badge-success">Aman</span>`;
        if (item.stock <= item.safetyStock) badge = `<span class="badge badge-danger">Kritis</span>`;
        else if (item.stock <= item.reorderPoint) badge = `<span class="badge badge-warning">Reorder</span>`;
        tbody.innerHTML += `
            <tr>
                <td><code>${item.code}</code></td>
                <td class="text-bold">${item.name}</td>
                <td>${item.stock}</td>
                <td>${item.reorderPoint}</td>
                <td>${item.safetyStock}</td>
                <td>${item.unit}</td>
                <td>${badge}</td>
                <td><small>${item.location}</small></td>
            </tr>`;
    });
}

function runMRPCalculation() {
    const tbody = document.getElementById("mrp-table-body");
    tbody.innerHTML = "";
    inventoryData.forEach(item => {
        let grossRequirement = Math.round(item.reorderPoint * 1.5);
        let netRequirement = grossRequirement - item.stock;
        if (netRequirement < 0) netRequirement = 0;
        let recommendedOrder = netRequirement > 0 ? netRequirement + 20 : 0;
        let matchSupplier = supplierData.find(s => s.category.includes("Kain") && item.name.includes("Gamis")) ||
                           supplierData.find(s => s.category.includes("Hijab") && item.name.includes("Hijab")) ||
                           supplierData[0];
        let estimatedTotalCost = recommendedOrder * item.costPerUnit;
        let actionBtn = recommendedOrder > 0
            ? `<button class="btn btn-sm" onclick="createPRFromMRP('${item.code}', ${recommendedOrder}, '${matchSupplier.name}', ${estimatedTotalCost})">Buat PR</button>`
            : `<span class="text-muted">Terpenuhi</span>`;
        tbody.innerHTML += `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td>${grossRequirement} ${item.unit}</td>
                <td>${item.stock} ${item.unit}</td>
                <td class="text-bold" style="color:${recommendedOrder > 0 ? 'var(--primary-color)' : 'inherit'}">${recommendedOrder} ${item.unit}</td>
                <td>Rp ${estimatedTotalCost.toLocaleString('id-ID')}</td>
                <td><small>${matchSupplier.name}</small></td>
                <td>${actionBtn}</td>
            </tr>`;
    });
}

function createPRFromMRP(matCode, qty, supplierName, cost) {
    const mat = inventoryData.find(i => i.code === matCode);
    if (!mat) return;
    const newPr = {
        id: "PR-2026-0" + (purchaseRequisitions.length + 1),
        date: new Date().toISOString().split('T')[0],
        productCode: matCode,
        productName: mat.name,
        qty: qty,
        unit: mat.unit,
        supplier: supplierName,
        estimatedCost: cost,
        status: "Pending",
        deliveryDate: "2026-07-20",
        note: "Dibuat otomatis oleh sistem MRP"
    };
    purchaseRequisitions.push(newPr);
    alert("PR " + newPr.id + " berhasil digenerate.");
    renderAllTables();
    switchModule('p2p');
}

// ----------------------------------------------------
// SUPPLIER
// ----------------------------------------------------
function renderSupplierModule() {
    const tbody = document.getElementById("supplier-table-body");
    tbody.innerHTML = "";
    supplierData.forEach(sup => {
        let recBadge = sup.recommended ? `<span class="badge badge-success">Direkomendasikan</span>` : `<span class="badge badge-secondary">Reguler</span>`;
        tbody.innerHTML += `
            <tr>
                <td class="text-bold">${sup.name}</td>
                <td>${sup.category}</td>
                <td style="color:var(--primary-color); font-weight:700;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C" stroke="none" style="vertical-align:middle;margin-right:2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> ${sup.rating}</td>
                <td>${sup.leadTime}</td>
                <td class="text-bold">Rp ${sup.outstandingInvoice.toLocaleString('id-ID')}</td>
                <td>${sup.deliveryPerf}</td>
                <td>${recBadge}</td>
            </tr>`;
    });
}

// ----------------------------------------------------
// CUSTOMER
// ----------------------------------------------------
function renderCustomerModule() {
    const tbody = document.getElementById("customer-table-body");
    tbody.innerHTML = "";
    customerData.forEach((c, idx) => {
        let segBadge = `<span class="badge badge-success">${c.segment}</span>`;
        if (c.segment === "Regular") segBadge = `<span class="badge badge-info">${c.segment}</span>`;
        if (c.segment === "Casual") segBadge = `<span class="badge badge-secondary">${c.segment}</span>`;
        tbody.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td class="text-bold">${c.name}</td>
                <td><small>${c.contact}</small></td>
                <td>${c.orders}</td>
                <td class="text-bold">Rp ${c.totalSpent.toLocaleString('id-ID')}</td>
                <td>${segBadge}</td>
                <td>${c.lastTrans}</td>
            </tr>`;
    });
}

// ----------------------------------------------------
// ANALYTICS
// ----------------------------------------------------
function renderAnalyticsProducts() {
    const tbody = document.getElementById("analytics-product-body");
    tbody.innerHTML = "";
    analyticsProducts.forEach(p => {
        let trendIcon, trendText;
        if (p.name === "Gamis Premium" || p.name === "Aksesoris Fashion") {
            trendIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#dc3545\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:2px;\"><polyline points=\"23 18 13.5 8.5 8.5 13.5 1 6\"></polyline><polyline points=\"17 18 23 18 23 12\"></polyline></svg>"; trendText = "Turun";
        } else {
            trendIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#28a745\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:2px;\"><polyline points=\"23 6 13.5 15.5 8.5 10.5 1 18\"></polyline><polyline points=\"17 6 23 6 23 12\"></polyline></svg>"; trendText = "Naik";
        }
        tbody.innerHTML += `
            <tr>
                <td class="text-bold">${p.name}</td>
                <td>${p.sold}</td>
                <td>Rp ${p.revenue.toLocaleString('id-ID')}</td>
                <td style="color:var(--success);">${p.margin}</td>
                <td>${trendIcon} ${trendText}</td>
            </tr>`;
    });
}

// ----------------------------------------------------
// PRINT PO
// ----------------------------------------------------
function openPrintPO(poId) {
    currentPrintingPOId = poId;
    const po = purchaseOrders.find(o => o.id === poId);
    const pr = purchaseRequisitions.find(p => p.id === po.derivedFromPR) || { productName: "Produk Fashion", qty: 100 };
    const area = document.getElementById("po-print-area");
    area.innerHTML = `
        <div class="print-header">
            <h2>BUTIK INDAH COLLECTION</h2>
            <p>Sawangan, Depok — Jawa Barat</p>
            <h3>DOKUMEN PURCHASE ORDER (PO)</h3>
        </div>
        <div class="print-meta-grid">
            <div>
                <strong>No. PO :</strong> ${po.id}<br>
                <strong>Tanggal :</strong> ${po.date}<br>
                <strong>Ref PR  :</strong> ${po.derivedFromPR}
            </div>
            <div>
                <strong>Supplier :</strong> ${po.supplier}<br>
                <strong>Term     :</strong> ${po.payTerm}<br>
                <strong>Currency :</strong> IDR
            </div>
        </div>
        <table style="width:100%; border:1px solid #111; border-collapse:collapse; margin-bottom:20px; font-size:12px;">
            <thead>
                <tr style="background:#eee;">
                    <th style="padding:5px; text-align:left;">Produk</th>
                    <th style="padding:5px;">Qty</th>
                    <th style="padding:5px; text-align:right;">Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding:5px;">${pr.productName}</td>
                    <td style="padding:5px; text-align:center;">${pr.qty} Pcs</td>
                    <td style="padding:5px; text-align:right;">Rp ${po.value.toLocaleString('id-ID')}</td>
                </tr>
            </tbody>
        </table>
        <div style="font-size:11px; margin-bottom:40px;">
            * Barang wajib sesuai spesifikasi fashion muslim yang telah disepakati.
        </div>
        <div class="d-flex justify-between" style="font-size:12px;">
            <div style="text-align:center; width:150px;">
                Dibuat Oleh,<br><br><br><br><strong>Admin</strong><br>Staff Operasional
            </div>
            <div style="text-align:center; width:150px;">
                Disetujui,<br><br><br><br><strong>Shandy</strong><br>Manajer SCM
            </div>
        </div>`;
    document.getElementById("modal-print-po").style.display = "flex";
}

function closePrintPOModal() {
    document.getElementById("modal-print-po").style.display = "none";
}

function downloadPOAsPDF() {
    const printArea = document.getElementById("po-print-area");
    const downloadBtn = document.getElementById("btn-download-pdf");
    if (!printArea || !printArea.innerHTML.trim()) {
        alert("Tidak ada dokumen PO.");
        return;
    }
    const originalText = downloadBtn.innerText;
    downloadBtn.innerText = "Memproses...";
    downloadBtn.disabled = true;
    html2canvas(printArea, { scale: 2, backgroundColor: "#ffffff", useCORS: true })
        .then(function(canvas) {
            const imgData = canvas.toDataURL("image/png");
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
            const imgWidth = pdf.internal.pageSize.getWidth() - 20;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
            pdf.save((currentPrintingPOId || "PO") + "_ButikIndahCollection.pdf");
            downloadBtn.innerText = originalText;
            downloadBtn.disabled = false;
        })
        .catch(function() {
            alert("Gagal membuat PDF.");
            downloadBtn.innerText = originalText;
            downloadBtn.disabled = false;
        });
}
