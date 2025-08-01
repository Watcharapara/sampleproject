// components/AdminDashboard.js - แดชบอร์ดสำหรับแอดมิน

export class AdminDashboard {
    constructor(state, props) {
        this.state = state;
        this.props = props;
    }
    
    render() {
        const { currentView } = this.state;
        
        switch (currentView) {
            case 'admin-services':
                return this.renderServices();
            case 'admin-orders':
                return this.renderOrders();
            case 'admin-customers':
                return this.renderCustomers();
            case 'admin-reports':
                return this.renderReports();
            default:
                return this.renderDashboard();
        }
    }
    
    renderDashboard() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-7xl mx-auto space-y-8">
                    <!-- Header -->
                    <div>
                        <h1 class="text-3xl font-bold text-foreground">แดชบอร์ดแอดมิน</h1>
                        <p class="text-muted-foreground">ภาพรวมของระบบและการจัดการ</p>
                    </div>
                    
                    <!-- Stats Cards -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm text-muted-foreground">รายได้เดือนนี้</p>
                                    <p class="text-2xl font-bold text-foreground">฿125,450</p>
                                    <p class="text-xs text-green-600">+12.5% จากเดือนก่อน</p>
                                </div>
                                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <span class="text-2xl">💰</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm text-muted-foreground">คำสั่งซื้อเดือนนี้</p>
                                    <p class="text-2xl font-bold text-foreground">342</p>
                                    <p class="text-xs text-blue-600">+8.2% จากเดือนก่อน</p>
                                </div>
                                <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span class="text-2xl">📋</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm text-muted-foreground">ลูกค้าใหม่</p>
                                    <p class="text-2xl font-bold text-foreground">156</p>
                                    <p class="text-xs text-purple-600">+25.1% จากเดือนก่อน</p>
                                </div>
                                <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                    <span class="text-2xl">👥</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm text-muted-foreground">ความพึงพอใจ</p>
                                    <p class="text-2xl font-bold text-foreground">96%</p>
                                    <p class="text-xs text-green-600">+2.1% จากเดือนก่อน</p>
                                </div>
                                <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                    <span class="text-2xl">⭐</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Quick Actions -->
                    <div class="space-y-6">
                        <h2 class="text-2xl font-semibold text-foreground">การจัดการระบบ</h2>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <button data-action="admin-services" class="text-left bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <span class="text-2xl">⚙️</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">จัดการบริการ</h3>
                                        <p class="text-sm text-muted-foreground">จัดการแพ็กเกจและราคาบริการ</p>
                                    </div>
                                </div>
                            </button>
                            
                            <button data-action="admin-orders" class="text-left bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                                        <span class="text-2xl">📋</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">จัดการคำสั่งซื้อ</h3>
                                        <p class="text-sm text-muted-foreground">ติดตามและจัดการคำสั่งซื้อ</p>
                                    </div>
                                </div>
                            </button>
                            
                            <button data-action="admin-customers" class="text-left bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                                        <span class="text-2xl">👥</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">จัดการลูกค้า</h3>
                                        <p class="text-sm text-muted-foreground">ดูข้อมูลและประวัติลูกค้า</p>
                                    </div>
                                </div>
                            </button>
                            
                            <button data-action="admin-reports" class="text-left bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
                                        <span class="text-2xl">📈</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">รายงาน</h3>
                                        <p class="text-sm text-muted-foreground">ดูรายงานและสถิติต่างๆ</p>
                                    </div>
                                </div>
                            </button>
                            
                            <div class="bg-card border border-border rounded-xl p-6 opacity-60">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                        <span class="text-2xl">🔧</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">การตั้งค่า</h3>
                                        <p class="text-sm text-muted-foreground">กำลังพัฒนา</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-card border border-border rounded-xl p-6 opacity-60">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                        <span class="text-2xl">📊</span>
                                    </div>
                                    <div>
                                        <h3 class="font-semibold text-foreground">Analytics</h3>
                                        <p class="text-sm text-muted-foreground">กำลังพัฒนา</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Recent Activities -->
                    <div class="space-y-6">
                        <h2 class="text-2xl font-semibold text-foreground">กิจกรรมล่าสุด</h2>
                        
                        <div class="bg-card border border-border rounded-xl p-6">
                            <div class="space-y-4">
                                <div class="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <div class="flex-1">
                                        <p class="text-sm font-medium text-foreground">คำสั่งซื้อใหม่ #ORD-2024-001</p>
                                        <p class="text-xs text-muted-foreground">ลูกค้า: สมชาย ใจดี - แพ็กเกจกลาง</p>
                                    </div>
                                    <div class="text-xs text-muted-foreground">5 นาทีที่แล้ว</div>
                                </div>
                                
                                <div class="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <div class="flex-1">
                                        <p class="text-sm font-medium text-foreground">เสร็จสิ้นการซัก #ORD-2024-058</p>
                                        <p class="text-xs text-muted-foreground">พร้อมส่งมอบให้ลูกค้า</p>
                                    </div>
                                    <div class="text-xs text-muted-foreground">15 นาทีที่แล้ว</div>
                                </div>
                                
                                <div class="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <div class="flex-1">
                                        <p class="text-sm font-medium text-foreground">ลูกค้าใหม่สมัครสมาชิก</p>
                                        <p class="text-xs text-muted-foreground">สมหญิง รักสะอาด</p>
                                    </div>
                                    <div class="text-xs text-muted-foreground">1 ชั่วโมงที่แล้ว</div>
                                </div>
                                
                                <div class="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                                    <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                    <div class="flex-1">
                                        <p class="text-sm font-medium text-foreground">อัปเดตราคาบริการ</p>
                                        <p class="text-xs text-muted-foreground">ปรับราคาแพ็กเกจตามชิ้น</p>
                                    </div>
                                    <div class="text-xs text-muted-foreground">2 ชั่วโมงที่แล้ว</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderServices() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div class="flex justify-between items-center">
                        <div>
                            <h2 class="text-2xl font-semibold mb-2">จัดการบริการ</h2>
                            <p class="text-muted-foreground">จัดการแพ็กเกจ ราคา และรายละเอียดบริการ</p>
                        </div>
                        <button class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                            เพิ่มบริการใหม่
                        </button>
                    </div>
                    
                    <!-- Service Categories -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <!-- Monthly Packages -->
                        <div class="bg-card border border-border rounded-xl p-6">
                            <h3 class="font-semibold text-foreground mb-4">แพ็กเกจรายเดือน</h3>
                            <div class="space-y-3">
                                ${this.renderServiceItem('แพ็กเกจเล็ก', '฿299/เดือน', '15 ชิ้น')}
                                ${this.renderServiceItem('แพ็กเกจกลาง', '฿499/เดือน', '25 ชิ้น')}
                                ${this.renderServiceItem('แพ็กเกจใหญ่', '฿799/เดือน', '40 ชิ้น')}
                            </div>
                        </div>
                        
                        <!-- Per Weight -->
                        <div class="bg-card border border-border rounded-xl p-6">
                            <h3 class="font-semibold text-foreground mb-4">บริการตามน้ำหนัก</h3>
                            <div class="space-y-3">
                                ${this.renderServiceItem('1 กิโลกรัม', '฿80', 'ราคาต่อ 1 กก.')}
                                ${this.renderServiceItem('2 กิโลกรัม', '฿150', 'ราคาต่อ 2 กก.')}
                                ${this.renderServiceItem('3 กิโลกรัม', '฿210', 'ราคาต่อ 3 กก.')}
                            </div>
                        </div>
                        
                        <!-- Per Piece -->
                        <div class="bg-card border border-border rounded-xl p-6">
                            <h3 class="font-semibold text-foreground mb-4">บริการตามชิ้น</h3>
                            <div class="space-y-3">
                                ${this.renderServiceItem('เสื้อเชิ้ต', '฿25', 'ราคาต่อชิ้น')}
                                ${this.renderServiceItem('กางเกงยีนส์', '฿35', 'ราคาต่อชิ้น')}
                                ${this.renderServiceItem('สูท', '฿120', 'ราคาต่อชิ้น')}
                            </div>
                        </div>
                    </div>
                    
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">ฟีเจอร์จัดการบริการแบบละเอียด</h3>
                        <p>จะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderServiceItem(name, price, description) {
        return `
            <div class="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <div>
                    <p class="font-medium text-foreground">${name}</p>
                    <p class="text-xs text-muted-foreground">${description}</p>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="font-semibold text-primary">${price}</span>
                    <button class="text-xs text-primary hover:text-primary/80">แก้ไข</button>
                </div>
            </div>
        `;
    }
    
    renderOrders() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">จัดการคำสั่งซื้อ</h2>
                        <p class="text-muted-foreground">จัดการและติดตามสถานะคำสั่งซื้อทั้งหมด</p>
                    </div>
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">กำลังพัฒนา</h3>
                        <p>ฟีเจอร์จัดการคำสั่งซื้อจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderCustomers() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">จัดการลูกค้า</h2>
                        <p class="text-muted-foreground">จัดการข้อมูลลูกค้าและประวัติการใช้บริการ</p>
                    </div>
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">กำลังพัฒนา</h3>
                        <p>ฟีเจอร์จัดการลูกค้าจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderReports() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">รายงาน</h2>
                        <p class="text-muted-foreground">รายงานและสถิติการดำเนินงาน</p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                            <div class="text-3xl font-bold text-primary mb-2">฿125,450</div>
                            <div class="text-sm text-muted-foreground">รายได้เดือนนี้</div>
                        </div>
                        <div class="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                            <div class="text-3xl font-bold text-green-600 mb-2">342</div>
                            <div class="text-sm text-muted-foreground">คำสั่งซื้อเดือนนี้</div>
                        </div>
                        <div class="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                            <div class="text-3xl font-bold text-blue-600 mb-2">156</div>
                            <div class="text-sm text-muted-foreground">ลูกค้าใหม่</div>
                        </div>
                        <div class="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                            <div class="text-3xl font-bold text-purple-600 mb-2">96%</div>
                            <div class="text-sm text-muted-foreground">ความพึงพอใจ</div>
                        </div>
                    </div>
                    
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">รายงานโดยละเอียดกำลังพัฒนา</h3>
                        <p>ฟีเจอร์รายงานขั้นสูงจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Action buttons
        const actionButtons = document.querySelectorAll('[data-action]');
        actionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const action = btn.getAttribute('data-action');
                if (action && this.props.onNavigate) {
                    this.props.onNavigate(action);
                }
            });
        });
        
        console.log('👨‍💼 AdminDashboard events attached');
    }
}