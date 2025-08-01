// components/Dashboard.js - แดชบอร์ดหลักสำหรับลูกค้า

export class Dashboard {
    constructor(state, props) {
        this.state = state;
        this.props = props;
    }

    render() {
        const { user, currentView } = this.state;

        switch (currentView) {
            case 'booking':
                return this.renderBooking();
            case 'orders':
                return this.renderOrders();
            case 'pickup-tracking':
                return this.renderPickupTracking();
            case 'profile':
                return this.renderProfile();
            case 'pricing':
                return this.renderPricing();
            default:
                return this.renderDashboard();
        }
    }

    renderDashboard() {
        const { user } = this.state;

        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-7xl mx-auto space-y-8">
                    <!-- Welcome Hero -->
                    <div class="relative overflow-hidden bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl p-8">
                        <div class="relative z-10">
                            <h1 class="text-4xl font-bold text-foreground mb-4">
                                ยินดีต้อนรับกลับมา, คุณ${user?.name?.split(' ')[0] || 'ผู้ใช้'}!
                            </h1>
                            <p class="text-xl text-muted-foreground mb-6">
                                เป็นพาร์ทเนอร์บริการซักรีดที่คุณไว้วางใจ - ทำให้การดูแลเสื้อผ้าง่ายขึ้น
                            </p>
                            <div class="flex flex-wrap gap-4">
                                <button data-action="booking" class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    จองบริการใหม่
                                </button>
                                <button data-action="pickup-tracking" class="px-6 py-3 border border-border bg-card text-foreground rounded-lg hover:bg-accent/50 transition-colors">
                                    ติดตามการรับผ้า
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Service Cards -->
                    <div class="space-y-6">
                        <h2 class="text-2xl font-semibold text-foreground">บริการของเรา</h2>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <!-- แพ็กเกจรายเดือน -->
                            <div class="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group scale-hover">
                                <div class="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-primary/10 to-accent/20">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">📦</div>
                                    </div>
                                </div>
                                <h3 class="text-lg font-semibold mb-2 text-foreground">แพ็กเกจรายเดือน</h3>
                                <p class="text-muted-foreground mb-4">สมัครแพ็กเกจรายเดือนที่คุ้มค่าสำหรับบริการประจำ</p>
                                <div class="space-y-2 mb-4">
                                    <div class="flex justify-between text-sm">
                                        <span>แพ็กเกจเล็ก:</span>
                                        <span class="font-semibold text-primary">฿299/เดือน</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>แพ็กเกจกลาง:</span>
                                        <span class="font-semibold text-primary">฿499/เดือน</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>แพ็กเกจใหญ่:</span>
                                        <span class="font-semibold text-primary">฿799/เดือน</span>
                                    </div>
                                </div>
                                <button data-action="booking" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    เลือกแพ็กเกจ
                                </button>
                            </div>

                            <!-- บริการตามน้ำหนัก -->
                            <div class="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group scale-hover">
                                <div class="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-blue-100 to-blue-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">⚖️</div>
                                    </div>
                                </div>
                                <h3 class="text-lg font-semibold mb-2 text-foreground">บริการคิดตามน้ำหนัก</h3>
                                <p class="text-muted-foreground mb-4">ราคายืดหยุ่นตามน้ำหนักของเสื้อผ้าที่ต้องการซัก</p>
                                <div class="space-y-2 mb-4">
                                    <div class="flex justify-between text-sm">
                                        <span>1 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿80</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>2 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿150</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>3 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿210</span>
                                    </div>
                                </div>
                                <button data-action="booking" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    จองบริการ
                                </button>
                            </div>

                            <!-- บริการตามชิ้น -->
                            <div class="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all group scale-hover">
                                <div class="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-green-100 to-green-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">👕</div>
                                    </div>
                                </div>
                                <h3 class="text-lg font-semibold mb-2 text-foreground">บริการคิดตามชิ้น</h3>
                                <p class="text-muted-foreground mb-4">ราคาแยกตามประเภทเสื้อผ้าแต่ละชิ้นพร้อมการดูแลพิเศษ</p>
                                <div class="space-y-2 mb-4">
                                    <div class="flex justify-between text-sm">
                                        <span>เสื้อเชิ้ต:</span>
                                        <span class="font-semibold text-primary">฿25</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>กางเกงยีนส์:</span>
                                        <span class="font-semibold text-primary">฿35</span>
                                    </div>
                                    <div class="flex justify-between text-sm">
                                        <span>สูท:</span>
                                        <span class="font-semibold text-primary">฿120</span>
                                    </div>
                                </div>
                                <button data-action="booking" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    เลือกรายการ
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Features Section -->
                    <div class="bg-gradient-to-br from-muted/50 to-muted/30 rounded-2xl p-8">
                        <h3 class="text-2xl font-semibold mb-6 text-center text-foreground">ทำไมต้องเลือก CleanEase?</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div class="flex flex-col items-center text-center space-y-3">
                                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                    <span class="text-primary-foreground">✓</span>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-2 text-foreground">รับ-ส่งฟรี</h4>
                                    <p class="text-sm text-muted-foreground">บริการถึงบ้านที่สะดวกโดยไม่คิดค่าใช้จ่ายเพิ่มเติม</p>
                                </div>
                            </div>
                            <div class="flex flex-col items-center text-center space-y-3">
                                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                    <span class="text-primary-foreground">🌿</span>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-2 text-foreground">เป็นมิตรกับสิ่งแวดล้อม</h4>
                                    <p class="text-sm text-muted-foreground">ใช้ผลิตภัณฑ์ทำความสะอาดที่ปลอดภัยต่อสิ่งแวดล้อม</p>
                                </div>
                            </div>
                            <div class="flex flex-col items-center text-center space-y-3">
                                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                    <span class="text-primary-foreground">⚡</span>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-2 text-foreground">ทำงานเร็ว</h4>
                                    <p class="text-sm text-muted-foreground">รับประกันการส่งมอบภายใน 24-48 ชั่วโมง</p>
                                </div>
                            </div>
                            <div class="flex flex-col items-center text-center space-y-3">
                                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                    <span class="text-primary-foreground">⭐</span>
                                </div>
                                <div>
                                    <h4 class="font-semibold mb-2 text-foreground">การดูแลระดับมืออาชีพ</h4>
                                    <p class="text-sm text-muted-foreground">ผู้เชี่ยวชาญด้านการขจัดคราบและดูแลผ้า</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderPricing() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-7xl mx-auto space-y-8">
                    <!-- Header -->
                    <div class="text-center space-y-4">
                        <h2 class="text-3xl font-bold text-foreground">ราคาบริการของเรา</h2>
                        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                            ราคาโปร่งใสและเหมาสมสำหรับบริการซักรีดทุกความต้องการ เลือกแพ็กเกจที่เหมาะกับคุณ
                        </p>
                    </div>

                    <!-- Monthly Packages -->
                    <div class="space-y-6">
                        <div class="text-center">
                            <h3 class="text-2xl font-semibold mb-2 text-foreground">แพ็กเกจรายเดือน</h3>
                            <p class="text-muted-foreground">เหมาะสำหรับลูกค้าประจำที่ต้องการบริการซักรีดสม่ำเสมอ</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                            ${this.renderPackageCard('แพ็กเกจเล็ก', 299, '15 ชิ้น/เดือน', 'เหมาะสำหรับคนเดียว', ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบพื้นฐาน'], false)}
                            ${this.renderPackageCard('แพ็กเกจกลาง', 499, '25 ชิ้น/เดือน', 'เหมาะสำหรับคู่รัก', ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบขั้นสูง', 'ใส่ปรับผ้านุ่ม'], true)}
                            ${this.renderPackageCard('แพ็กเกจใหญ่', 799, '40 ชิ้น/เดือน', 'เหมาะสำหรับครอบครัว', ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบพรีเมียม', 'ใส่ปรับผ้านุ่ม', 'บริการด่วนพิเศษ'], false)}
                        </div>
                    </div>

                    <!-- Pay-per-use Options -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <!-- Per Kg Rates -->
                        <div class="space-y-6">
                            <div class="text-center">
                                <h3 class="text-2xl font-semibold mb-2 text-foreground">บริการคิดตามน้ำหนัก</h3>
                                <p class="text-muted-foreground">ราคายืดหยุ่นตามน้ำหนักเสื้อผ้า</p>
                            </div>

                            <div class="bg-card border border-border rounded-2xl p-6 space-y-4">
                                <div class="aspect-video rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-blue-100 to-blue-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">⚖️</div>
                                    </div>
                                </div>

                                <div class="space-y-3">
                                    ${[{kg: 1, price: 80}, {kg: 2, price: 150}, {kg: 3, price: 210}].map(rate => `
                                        <div class="flex justify-between items-center p-3 bg-muted rounded-lg">
                                            <span class="font-medium">${rate.kg} กิโลกรัม</span>
                                            <span class="font-semibold text-primary">฿${rate.price}</span>
                                        </div>
                                    `).join('')}
                                </div>

                                <button data-action="booking" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    จองบริการตามน้ำหนัก
                                </button>
                            </div>
                        </div>

                        <!-- Per Piece Rates -->
                        <div class="space-y-6">
                            <div class="text-center">
                                <h3 class="text-2xl font-semibold mb-2 text-foreground">บริการคิดตามชิ้น</h3>
                                <p class="text-muted-foreground">ราคาแยกตามประเภทเสื้อผ้าแต่ละชิ้น</p>
                            </div>

                            <div class="bg-card border border-border rounded-2xl p-6 space-y-4">
                                <div class="aspect-video rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-green-100 to-green-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">👕</div>
                                    </div>
                                </div>

                                <div class="space-y-2 max-h-48 overflow-y-auto">
                                    ${[
                                        {item: 'เสื้อเชิ้ต', price: 25},
                                        {item: 'เสื้อยืด', price: 20},
                                        {item: 'กางเกงยีนส์', price: 35},
                                        {item: 'ชุดเดรส', price: 45},
                                        {item: 'สูท', price: 120},
                                        {item: 'ผ้าปูที่นอน', price: 40}
                                    ].map(rate => `
                                        <div class="flex justify-between items-center p-2 hover:bg-muted rounded">
                                            <span>${rate.item}</span>
                                            <span class="font-semibold text-primary">฿${rate.price}</span>
                                        </div>
                                    `).join('')}
                                </div>

                                <button data-action="booking" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    จองบริการตามชิ้น
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderPackageCard(name, price, items, description, features, popular) {
        return `
            <div class="relative bg-card border rounded-2xl p-8 hover:shadow-lg transition-all ${popular ? 'border-primary shadow-md scale-105' : 'border-border'}">
                ${popular ? `
                    <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span class="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                            ยอดนิยม
                        </span>
                    </div>
                ` : ''}

                <div class="text-center space-y-4">
                    <div>
                        <h4 class="text-xl font-semibold text-foreground">${name}</h4>
                        <p class="text-sm text-muted-foreground">${description}</p>
                    </div>

                    <div class="space-y-2">
                        <div class="text-4xl font-bold text-primary">฿${price}</div>
                        <p class="text-muted-foreground">${items}</p>
                    </div>

                    <ul class="space-y-3 text-sm">
                        ${features.map(feature => `
                            <li class="flex items-center gap-3">
                                <div class="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                                <span>${feature}</span>
                            </li>
                        `).join('')}
                    </ul>

                    <button data-action="booking" class="w-full px-4 py-2 ${popular ? 'bg-primary hover:bg-primary/90' : 'border border-primary text-primary hover:bg-primary/10'} ${popular ? 'text-primary-foreground' : ''} rounded-lg transition-colors font-medium">
                        เลือก${name}
                    </button>
                </div>
            </div>
        `;
    }

    renderBooking() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">จองบริการ</h2>
                        <p class="text-muted-foreground">เลือกบริการและจองนัดหมายการรับผ้า</p>
                    </div>
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">กำลังพัฒนา</h3>
                        <p>ฟีเจอร์จองบริการจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderOrders() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">คำสั่งซื้อของฉัน</h2>
                        <p class="text-muted-foreground">ดูประวัติและสถานะคำสั่งซื้อทั้งหมด</p>
                    </div>
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">กำลังพัฒนา</h3>
                        <p>ฟีเจอร์คำสั่งซื้อจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderPickupTracking() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">ติดตามการรับผ้า</h2>
                        <p class="text-muted-foreground">ติดตามสถานะการรับและส่งผ้าของคุณ</p>
                    </div>
                    <div class="text-center py-20 text-muted-foreground">
                        <h3 class="text-lg font-semibold mb-2">กำลังพัฒนา</h3>
                        <p>ฟีเจอร์ติดตามการรับผ้าจะเปิดให้ใช้งานเร็วๆ นี้</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderProfile() {
        const { user } = this.state;

        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-6">
                    <div>
                        <h2 class="text-2xl font-semibold mb-2">โปรไฟล์</h2>
                        <p class="text-muted-foreground">จัดการข้อมูลส่วนตัวและการตั้งค่าบัญชี</p>
                    </div>

                    <div class="bg-card border border-border rounded-2xl p-8">
                        <div class="space-y-6">
                            <div class="flex items-center space-x-4">
                                <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span class="text-primary font-bold text-2xl">${user?.name?.charAt(0) || 'U'}</span>
                                </div>
                                <div>
                                    <h3 class="text-xl font-semibold text-foreground">${user?.name || 'ผู้ใช้'}</h3>
                                    <p class="text-muted-foreground">${user?.email || ''}</p>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-sm font-medium text-foreground mb-2">ชื่อ-นามสกุล</label>
                                    <div class="p-3 bg-muted rounded-lg text-foreground">
                                        ${user?.name || '-'}
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-foreground mb-2">อีเมล</label>
                                    <div class="p-3 bg-muted rounded-lg text-foreground">
                                        ${user?.email || '-'}
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-foreground mb-2">เบอร์โทรศัพท์</label>
                                    <div class="p-3 bg-muted rounded-lg text-foreground">
                                        ${user?.telephone || '-'}
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-foreground mb-2">เลขที่ห้อง/ที่อยู่</label>
                                    <div class="p-3 bg-muted rounded-lg text-foreground">
                                        ${user?.roomNumber || '-'}
                                    </div>
                                </div>
                            </div>

                            <div class="pt-4 border-t border-border">
                                <button class="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    แก้ไขข้อมูล
                                </button>
                            </div>
                        </div>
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

        console.log('📊 Dashboard events attached');
    }
}
