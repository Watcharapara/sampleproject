// components/MyOrders.js - หน้าคำสั่งซื้อของลูกค้า

export class MyOrders {
    constructor(props) {
        this.props = props;
        this.state = {
            orders: this.getMockOrders(),
            filteredOrders: [],
            selectedFilter: 'all',
            searchTerm: ''
        };
        this.state.filteredOrders = this.state.orders;
    }
    
    getMockOrders() {
        return [
            {
                id: 'ORD-2024-001',
                date: '2024-01-15',
                service: 'แพ็กเกจกลาง',
                status: 'completed',
                amount: 533.93,
                items: 25,
                pickupDate: '2024-01-16',
                deliveryDate: '2024-01-18'
            },
            {
                id: 'ORD-2024-002',
                date: '2024-01-20',
                service: 'บริการตามชิ้น',
                status: 'in-progress',
                amount: 280.00,
                items: 12,
                pickupDate: '2024-01-21',
                deliveryDate: '2024-01-23'
            },
            {
                id: 'ORD-2024-003',
                date: '2024-01-25',
                service: 'บริการตามน้ำหนัก',
                status: 'pending',
                amount: 150.00,
                items: 8,
                pickupDate: '2024-01-26',
                deliveryDate: '2024-01-28'
            },
            {
                id: 'ORD-2024-004',
                date: '2024-01-28',
                service: 'แพ็กเกจเล็ก',
                status: 'cancelled',
                amount: 320.65,
                items: 15,
                pickupDate: '2024-01-29',
                deliveryDate: '2024-01-31'
            }
        ];
    }
    
    render() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <!-- Header -->
                    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h2 class="text-2xl font-semibold text-foreground">คำสั่งซื้อของฉัน</h2>
                            <p class="text-muted-foreground">ดูประวัติและติดตามสถานะคำสั่งซื้อทั้งหมด</p>
                        </div>
                        
                        <button class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                            + สั่งซื้อใหม่
                        </button>
                    </div>
                    
                    <!-- Filters and Search -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <div class="flex flex-col md:flex-row gap-4">
                            <!-- Status Filter -->
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-foreground mb-2">กรองตามสถานะ</label>
                                <select id="status-filter" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                    <option value="all">ทั้งหมด</option>
                                    <option value="pending">รอดำเนินการ</option>
                                    <option value="in-progress">กำลังดำเนินการ</option>
                                    <option value="completed">เสร็จสิ้น</option>
                                    <option value="cancelled">ยกเลิก</option>
                                </select>
                            </div>
                            
                            <!-- Search -->
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-foreground mb-2">ค้นหาคำสั่งซื้อ</label>
                                <input 
                                    type="text" 
                                    id="search-input"
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="ค้นหาด้วยหมายเลขคำสั่งซื้อ..."
                                >
                            </div>
                        </div>
                    </div>
                    
                    <!-- Orders List -->
                    <div class="space-y-4" id="orders-list">
                        ${this.renderOrdersList()}
                    </div>
                    
                    <!-- Empty State -->
                    <div id="empty-state" class="text-center py-12 ${this.state.filteredOrders.length > 0 ? 'hidden' : ''}">
                        <div class="text-6xl mb-4">📋</div>
                        <h3 class="text-lg font-semibold text-foreground mb-2">ไม่พบคำสั่งซื้อ</h3>
                        <p class="text-muted-foreground mb-4">ลองปรับเปลี่ยนตัวกรองหรือสร้างคำสั่งซื้อใหม่</p>
                        <button class="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                            สั่งซื้อเลย
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderOrdersList() {
        return this.state.filteredOrders.map(order => `
            <div class="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div class="flex flex-col md:flex-row justify-between items-start gap-4">
                    <!-- Order Info -->
                    <div class="flex-1 space-y-3">
                        <div class="flex items-center justify-between">
                            <h3 class="font-semibold text-foreground">${order.id}</h3>
                            ${this.renderStatusBadge(order.status)}
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span class="text-muted-foreground">บริการ:</span>
                                <span class="font-medium text-foreground ml-2">${order.service}</span>
                            </div>
                            <div>
                                <span class="text-muted-foreground">จำนวนชิ้น:</span>
                                <span class="font-medium text-foreground ml-2">${order.items} ชิ้น</span>
                            </div>
                            <div>
                                <span class="text-muted-foreground">วันที่รับผ้า:</span>
                                <span class="font-medium text-foreground ml-2">${this.formatDate(order.pickupDate)}</span>
                            </div>
                            <div>
                                <span class="text-muted-foreground">วันที่ส่ง:</span>
                                <span class="font-medium text-foreground ml-2">${this.formatDate(order.deliveryDate)}</span>
                            </div>
                        </div>
                        
                        <!-- Progress Bar -->
                        <div class="mt-4">
                            ${this.renderProgressBar(order.status)}
                        </div>
                    </div>
                    
                    <!-- Order Actions -->
                    <div class="flex flex-col items-end space-y-3">
                        <div class="text-right">
                            <div class="text-2xl font-bold text-primary">฿${order.amount.toLocaleString()}</div>
                            <div class="text-sm text-muted-foreground">${this.formatDate(order.date)}</div>
                        </div>
                        
                        <div class="flex gap-2">
                            <button class="view-details px-3 py-1 text-sm border border-border text-foreground rounded-lg hover:bg-accent transition-colors" data-order-id="${order.id}">
                                ดูรายละเอียด
                            </button>
                            ${order.status === 'pending' ? `
                                <button class="cancel-order px-3 py-1 text-sm border border-destructive text-destructive rounded-lg hover:bg-destructive/10 transition-colors" data-order-id="${order.id}">
                                    ยกเลิก
                                </button>
                            ` : ''}
                            ${order.status === 'completed' ? `
                                <button class="reorder px-3 py-1 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors" data-order-id="${order.id}">
                                    สั่งซื้อซ้ำ
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    renderStatusBadge(status) {
        const statusConfig = {
            'pending': { text: 'รอดำเนินการ', class: 'bg-yellow-100 text-yellow-800' },
            'in-progress': { text: 'กำลังดำเนินการ', class: 'bg-blue-100 text-blue-800' },
            'completed': { text: 'เสร็จสิ้น', class: 'bg-green-100 text-green-800' },
            'cancelled': { text: 'ยกเลิก', class: 'bg-red-100 text-red-800' }
        };
        
        const config = statusConfig[status] || statusConfig['pending'];
        
        return `
            <span class="px-3 py-1 rounded-full text-sm font-medium ${config.class}">
                ${config.text}
            </span>
        `;
    }
    
    renderProgressBar(status) {
        const steps = [
            { key: 'pending', label: 'รับคำสั่งซื้อ' },
            { key: 'in-progress', label: 'กำลังซัก' },
            { key: 'completed', label: 'เสร็จสิ้น' }
        ];
        
        const statusIndex = {
            'pending': 0,
            'in-progress': 1,
            'completed': 2,
            'cancelled': -1
        };
        
        const currentIndex = statusIndex[status] || 0;
        
        if (status === 'cancelled') {
            return `
                <div class="text-center py-2">
                    <span class="text-red-600 font-medium">คำสั่งซื้อถูกยกเลิก</span>
                </div>
            `;
        }
        
        return `
            <div class="flex items-center space-x-2">
                ${steps.map((step, index) => `
                    <div class="flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}">
                        <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            index <= currentIndex 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted text-muted-foreground'
                        }">
                            ${index <= currentIndex ? '✓' : index + 1}
                        </div>
                        <span class="ml-2 text-sm ${
                            index <= currentIndex ? 'text-foreground font-medium' : 'text-muted-foreground'
                        }">${step.label}</span>
                        ${index < steps.length - 1 ? `
                            <div class="flex-1 h-0.5 mx-4 ${
                                index < currentIndex ? 'bg-primary' : 'bg-muted'
                            }"></div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    
    filterOrders() {
        let filtered = this.state.orders;
        
        // Filter by status
        if (this.state.selectedFilter !== 'all') {
            filtered = filtered.filter(order => order.status === this.state.selectedFilter);
        }
        
        // Filter by search term
        if (this.state.searchTerm) {
            filtered = filtered.filter(order => 
                order.id.toLowerCase().includes(this.state.searchTerm.toLowerCase()) ||
                order.service.toLowerCase().includes(this.state.searchTerm.toLowerCase())
            );
        }
        
        this.state.filteredOrders = filtered;
        this.refreshOrdersList();
    }
    
    refreshOrdersList() {
        const ordersList = document.getElementById('orders-list');
        const emptyState = document.getElementById('empty-state');
        
        if (ordersList) {
            ordersList.innerHTML = this.renderOrdersList();
            this.attachOrderEvents();
        }
        
        if (emptyState) {
            emptyState.className = this.state.filteredOrders.length > 0 ? 'text-center py-12 hidden' : 'text-center py-12';
        }
    }
    
    attachEvents() {
        // Status filter
        const statusFilter = document.getElementById('status-filter');
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.state.selectedFilter = e.target.value;
                this.filterOrders();
            });
        }
        
        // Search input
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.state.searchTerm = e.target.value;
                this.filterOrders();
            });
        }
        
        // Order-specific events
        this.attachOrderEvents();
        
        console.log('📋 MyOrders events attached');
    }
    
    attachOrderEvents() {
        // View details buttons
        const viewDetailsButtons = document.querySelectorAll('.view-details');
        viewDetailsButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orderId = btn.getAttribute('data-order-id');
                this.showOrderDetails(orderId);
            });
        });
        
        // Cancel order buttons
        const cancelButtons = document.querySelectorAll('.cancel-order');
        cancelButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orderId = btn.getAttribute('data-order-id');
                this.cancelOrder(orderId);
            });
        });
        
        // Reorder buttons
        const reorderButtons = document.querySelectorAll('.reorder');
        reorderButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orderId = btn.getAttribute('data-order-id');
                this.reorder(orderId);
            });
        });
    }
    
    showOrderDetails(orderId) {
        const order = this.state.orders.find(o => o.id === orderId);
        if (!order) return;
        
        // สร้าง modal หรือหน้าใหม่สำหรับแสดงรายละเอียด
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-card border border-border rounded-2xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-semibold text-foreground">รายละเอียดคำสั่งซื้อ ${order.id}</h3>
                    <button class="close-modal w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center">
                        <span class="text-lg">×</span>
                    </button>
                </div>
                
                <div class="space-y-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="text-sm text-muted-foreground">หมายเลขคำสั่งซื้อ</label>
                            <p class="font-semibold">${order.id}</p>
                        </div>
                        <div>
                            <label class="text-sm text-muted-foreground">สถานะ</label>
                            <div class="mt-1">${this.renderStatusBadge(order.status)}</div>
                        </div>
                        <div>
                            <label class="text-sm text-muted-foreground">วันที่สั่ง</label>
                            <p class="font-semibold">${this.formatDate(order.date)}</p>
                        </div>
                        <div>
                            <label class="text-sm text-muted-foreground">บริการ</label>
                            <p class="font-semibold">${order.service}</p>
                        </div>
                        <div>
                            <label class="text-sm text-muted-foreground">วันที่รับผ้า</label>
                            <p class="font-semibold">${this.formatDate(order.pickupDate)}</p>
                        </div>
                        <div>
                            <label class="text-sm text-muted-foreground">วันที่ส่งคืน</label>
                            <p class="font-semibold">${this.formatDate(order.deliveryDate)}</p>
                        </div>
                    </div>
                    
                    <div>
                        <label class="text-sm text-muted-foreground">ความคืบหน้า</label>
                        <div class="mt-2">${this.renderProgressBar(order.status)}</div>
                    </div>
                    
                    <div class="border-t border-border pt-4">
                        <div class="flex justify-between items-center">
                            <span class="text-lg font-semibold">ยอดรวม</span>
                            <span class="text-2xl font-bold text-primary">฿${order.amount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal event
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    cancelOrder(orderId) {
        if (confirm('คุณแน่ใจหรือไม่ที่ต้องการยกเลิกคำสั่งซื้อนี้?')) {
            // อัปเดตสถานะใน mock data
            const orderIndex = this.state.orders.findIndex(o => o.id === orderId);
            if (orderIndex !== -1) {
                this.state.orders[orderIndex].status = 'cancelled';
                this.filterOrders();
                alert('ยกเลิกคำสั่งซื้อเรียบร้อยแล้ว');
            }
        }
    }
    
    reorder(orderId) {
        const order = this.state.orders.find(o => o.id === orderId);
        if (order) {
            alert(`กำลังสร้างคำสั่งซื้อใหม่จาก ${order.service}`);
            // นำทางไปหน้าจองบริการ
        }
    }
}
