// components/PickupTracking.js - หน้าติดตามการรับผ้า

export class PickupTracking {
    constructor(props) {
        this.props = props;
        this.state = {
            trackingNumber: '',
            trackingData: null,
            isLoading: false,
            recentTrackings: this.getRecentTrackings()
        };
    }
    
    getRecentTrackings() {
        return [
            {
                id: 'TRK-2024-001',
                orderId: 'ORD-2024-002',
                status: 'in-transit',
                lastUpdate: '2024-01-22T14:30:00',
                estimatedDelivery: '2024-01-23T16:00:00'
            },
            {
                id: 'TRK-2024-002',
                orderId: 'ORD-2024-001',
                status: 'delivered',
                lastUpdate: '2024-01-18T15:45:00',
                estimatedDelivery: '2024-01-18T15:45:00'
            }
        ];
    }
    
    getMockTrackingData(trackingId) {
        const mockData = {
            'TRK-2024-001': {
                id: 'TRK-2024-001',
                orderId: 'ORD-2024-002',
                status: 'in-transit',
                customerName: 'สมชาย ใจดี',
                phoneNumber: '08x-xxx-xxxx',
                address: 'ห้อง A-101, อาคาร ABC',
                pickupDate: '2024-01-21T09:00:00',
                estimatedDelivery: '2024-01-23T16:00:00',
                timeline: [
                    {
                        status: 'order-confirmed',
                        title: 'รับคำสั่งซื้อ',
                        description: 'ได้รับคำสั่งซื้อและยืนยันแล้ว',
                        timestamp: '2024-01-20T20:15:00',
                        completed: true
                    },
                    {
                        status: 'pickup-scheduled',
                        title: 'นัดหมายรับผ้า',
                        description: 'ได้นัดหมายการรับผ้าแล้ว',
                        timestamp: '2024-01-20T20:30:00',
                        completed: true
                    },
                    {
                        status: 'picked-up',
                        title: 'รับผ้าแล้ว',
                        description: 'พนักงานได้รับผ้าจากลูกค้าแล้ว',
                        timestamp: '2024-01-21T09:15:00',
                        completed: true
                    },
                    {
                        status: 'washing',
                        title: 'กำลังซัก',
                        description: 'ผ้าอยู่ในขั้นตอนการซัก',
                        timestamp: '2024-01-21T14:00:00',
                        completed: true
                    },
                    {
                        status: 'quality-check',
                        title: 'ตรวจสอบคุณภาพ',
                        description: 'กำลังตรวจสอบคุณภาพและพับผ้า',
                        timestamp: '2024-01-22T10:00:00',
                        completed: true
                    },
                    {
                        status: 'out-for-delivery',
                        title: 'กำลังจัดส่ง',
                        description: 'อยู่ระหว่างการจัดส่งให้ลูกค้า',
                        timestamp: '2024-01-22T14:30:00',
                        completed: true,
                        current: true
                    },
                    {
                        status: 'delivered',
                        title: 'ส่งมอบแล้ว',
                        description: 'ส่งมอบผ้าให้ลูกค้าเรียบร้อย',
                        timestamp: null,
                        completed: false
                    }
                ]
            },
            'TRK-2024-002': {
                id: 'TRK-2024-002',
                orderId: 'ORD-2024-001',
                status: 'delivered',
                customerName: 'สมชาย ใจดี',
                phoneNumber: '08x-xxx-xxxx',
                address: 'ห้อง A-101, อาคาร ABC',
                pickupDate: '2024-01-16T10:00:00',
                estimatedDelivery: '2024-01-18T15:45:00',
                timeline: [
                    {
                        status: 'order-confirmed',
                        title: 'รับคำสั่งซื้อ',
                        description: 'ได้รับคำสั่งซื้อและยืนยันแล้ว',
                        timestamp: '2024-01-15T19:30:00',
                        completed: true
                    },
                    {
                        status: 'pickup-scheduled',
                        title: 'นัดหมายรับผ้า',
                        description: 'ได้นัดหมายการรับผ้าแล้ว',
                        timestamp: '2024-01-15T19:45:00',
                        completed: true
                    },
                    {
                        status: 'picked-up',
                        title: 'รับผ้าแล้ว',
                        description: 'พนักงานได้รับผ้าจากลูกค้าแล้ว',
                        timestamp: '2024-01-16T10:15:00',
                        completed: true
                    },
                    {
                        status: 'washing',
                        title: 'กำลังซัก',
                        description: 'ผ้าอยู่ในขั้นตอนการซัก',
                        timestamp: '2024-01-16T15:00:00',
                        completed: true
                    },
                    {
                        status: 'quality-check',
                        title: 'ตรวจสอบคุณภาพ',
                        description: 'ตรวจสอบคุณภาพและพับผ้าเรียบร้อย',
                        timestamp: '2024-01-17T11:00:00',
                        completed: true
                    },
                    {
                        status: 'out-for-delivery',
                        title: 'กำลังจัดส่ง',
                        description: 'อยู่ระหว่างการจัดส่งให้ลูกค้า',
                        timestamp: '2024-01-18T13:00:00',
                        completed: true
                    },
                    {
                        status: 'delivered',
                        title: 'ส่งมอบแล้ว',
                        description: 'ส่งมอบผ้าให้ลูกค้าเรียบร้อย',
                        timestamp: '2024-01-18T15:45:00',
                        completed: true,
                        current: true
                    }
                ]
            }
        };
        
        return mockData[trackingId] || null;
    }
    
    render() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-8">
                    <!-- Header -->
                    <div class="text-center space-y-4">
                        <h2 class="text-3xl font-bold text-foreground">ติดตามการรับผ้า</h2>
                        <p class="text-lg text-muted-foreground">ติดตามสถานะการรับและส่งผ้าของคุณ</p>
                    </div>
                    
                    <!-- Tracking Search -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">ค้นหาการติดตาม</h3>
                        <div class="flex gap-4">
                            <input 
                                type="text" 
                                id="tracking-input"
                                class="flex-1 px-4 py-3 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="กรอกหมายเลขติดตาม เช่น TRK-2024-001"
                                value="${this.state.trackingNumber}"
                            >
                            <button 
                                id="track-btn"
                                class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                ${this.state.isLoading ? 'disabled' : ''}
                            >
                                ${this.state.isLoading ? 'กำลังค้นหา...' : '🔍 ติดตาม'}
                            </button>
                        </div>
                        
                        <!-- Quick Access -->
                        <div class="mt-4">
                            <p class="text-sm text-muted-foreground mb-2">ติดตามด่วน:</p>
                            <div class="flex flex-wrap gap-2">
                                ${this.state.recentTrackings.map(tracking => `
                                    <button 
                                        class="quick-track px-3 py-1 text-sm border border-border rounded-lg hover:bg-accent transition-colors"
                                        data-tracking-id="${tracking.id}"
                                    >
                                        ${tracking.id}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Tracking Results -->
                    <div id="tracking-results">
                        ${this.state.trackingData ? this.renderTrackingResults() : this.renderEmptyState()}
                    </div>
                    
                    <!-- Help Section -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">ความช่วยเหลือ</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 class="font-semibold text-foreground mb-2">📞 ติดต่อเรา</h4>
                                <p class="text-sm text-muted-foreground mb-2">หากมีปัญหาในการติดตาม สามารถติดต่อเราได้</p>
                                <p class="text-sm font-medium text-foreground">โทร: 02-xxx-xxxx</p>
                                <p class="text-sm font-medium text-foreground">LINE: @cleanease</p>
                            </div>
                            <div>
                                <h4 class="font-semibold text-foreground mb-2">❓ คำถามที่พบบ่อย</h4>
                                <div class="space-y-2 text-sm">
                                    <p class="text-muted-foreground">• หมายเลขติดตามจะได้รับเมื่อไหร่?</p>
                                    <p class="text-foreground">หลังจากรับผ้าแล้ว 2 ชั่วโมง</p>
                                    <p class="text-muted-foreground">• ใช้เวลาซักกี่วัน?</p>
                                    <p class="text-foreground">ปกติ 24-48 ชั่วโมง</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderTrackingResults() {
        const data = this.state.trackingData;
        
        return `
            <div class="bg-card border border-border rounded-2xl p-6 space-y-6">
                <!-- Header Info -->
                <div class="border-b border-border pb-6">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="text-xl font-semibold text-foreground">${data.id}</h3>
                            <p class="text-muted-foreground">คำสั่งซื้อ: ${data.orderId}</p>
                        </div>
                        ${this.renderStatusBadge(data.status)}
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                            <span class="text-muted-foreground">ลูกค้า:</span>
                            <p class="font-medium text-foreground">${data.customerName}</p>
                        </div>
                        <div>
                            <span class="text-muted-foreground">เบอร์โทร:</span>
                            <p class="font-medium text-foreground">${data.phoneNumber}</p>
                        </div>
                        <div>
                            <span class="text-muted-foreground">ที่อยู่:</span>
                            <p class="font-medium text-foreground">${data.address}</p>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
                        <div>
                            <span class="text-muted-foreground">วันที่รับผ้า:</span>
                            <p class="font-medium text-foreground">${this.formatDateTime(data.pickupDate)}</p>
                        </div>
                        <div>
                            <span class="text-muted-foreground">คาดการณ์ส่งคืน:</span>
                            <p class="font-medium text-foreground">${this.formatDateTime(data.estimatedDelivery)}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Timeline -->
                <div>
                    <h4 class="font-semibold text-foreground mb-6">ความคืบหน้า</h4>
                    <div class="space-y-6">
                        ${data.timeline.map((step, index) => this.renderTimelineStep(step, index === data.timeline.length - 1)).join('')}
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="border-t border-border pt-6 flex gap-4">
                    <button class="flex-1 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-accent transition-colors">
                        📞 ติดต่อฝ่ายบริการลูกค้า
                    </button>
                    <button 
                        id="refresh-tracking"
                        class="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        data-tracking-id="${data.id}"
                    >
                        🔄 อัปเดตข้อมูล
                    </button>
                </div>
            </div>
        `;
    }
    
    renderTimelineStep(step, isLast) {
        const isCompleted = step.completed;
        const isCurrent = step.current;
        
        return `
            <div class="flex items-start space-x-4">
                <!-- Timeline Indicator -->
                <div class="flex flex-col items-center">
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        isCompleted 
                            ? 'bg-primary text-primary-foreground' 
                            : isCurrent
                                ? 'bg-yellow-500 text-white animate-pulse'
                                : 'bg-muted text-muted-foreground'
                    }">
                        ${isCompleted ? '✓' : isCurrent ? '○' : '○'}
                    </div>
                    ${!isLast ? `
                        <div class="w-0.5 h-12 mt-2 ${
                            isCompleted ? 'bg-primary' : 'bg-muted'
                        }"></div>
                    ` : ''}
                </div>
                
                <!-- Content -->
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                        <h5 class="font-medium ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}">${step.title}</h5>
                        ${step.timestamp ? `
                            <time class="text-sm text-muted-foreground">${this.formatDateTime(step.timestamp)}</time>
                        ` : ''}
                    </div>
                    <p class="text-sm ${isCompleted ? 'text-muted-foreground' : 'text-muted-foreground'} mt-1">
                        ${step.description}
                    </p>
                    ${isCurrent ? `
                        <div class="mt-2 text-sm text-yellow-600 font-medium">
                            🔄 กำลังดำเนินการ...
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    renderStatusBadge(status) {
        const statusConfig = {
            'pending': { text: 'รอดำเนินการ', class: 'bg-yellow-100 text-yellow-800' },
            'in-transit': { text: 'กำลังจัดส่ง', class: 'bg-blue-100 text-blue-800' },
            'delivered': { text: 'ส่งมอบแล้ว', class: 'bg-green-100 text-green-800' },
            'cancelled': { text: 'ยกเลิก', class: 'bg-red-100 text-red-800' }
        };
        
        const config = statusConfig[status] || statusConfig['pending'];
        
        return `
            <span class="px-3 py-1 rounded-full text-sm font-medium ${config.class}">
                ${config.text}
            </span>
        `;
    }
    
    renderEmptyState() {
        return `
            <div class="text-center py-12 bg-card border border-border rounded-2xl">
                <div class="text-6xl mb-4">🚚</div>
                <h3 class="text-lg font-semibold text-foreground mb-2">ค้นหาการติดตาม</h3>
                <p class="text-muted-foreground mb-4">กรอกหมายเลขติดตามเพื่อดูสถานะการรับและส่งผ้า</p>
                <p class="text-sm text-muted-foreground">
                    ตัวอย่าง: TRK-2024-001, TRK-2024-002
                </p>
            </div>
        `;
    }
    
    formatDateTime(dateString) {
        if (!dateString) return '-';
        
        const date = new Date(dateString);
        return date.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    attachEvents() {
        // Tracking input
        const trackingInput = document.getElementById('tracking-input');
        if (trackingInput) {
            trackingInput.addEventListener('input', (e) => {
                this.state.trackingNumber = e.target.value;
            });
            
            trackingInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleTrack();
                }
            });
        }
        
        // Track button
        const trackBtn = document.getElementById('track-btn');
        if (trackBtn) {
            trackBtn.addEventListener('click', () => {
                this.handleTrack();
            });
        }
        
        // Quick track buttons
        const quickTrackBtns = document.querySelectorAll('.quick-track');
        quickTrackBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const trackingId = btn.getAttribute('data-tracking-id');
                this.state.trackingNumber = trackingId;
                if (trackingInput) trackingInput.value = trackingId;
                this.handleTrack();
            });
        });
        
        // Refresh button
        const refreshBtn = document.getElementById('refresh-tracking');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', (e) => {
                const trackingId = refreshBtn.getAttribute('data-tracking-id');
                this.refreshTracking(trackingId);
            });
        }
        
        console.log('🚚 PickupTracking events attached');
    }
    
    async handleTrack() {
        if (!this.state.trackingNumber.trim()) {
            alert('กรุณากรอกหมายเลขติดตาม');
            return;
        }
        
        this.state.isLoading = true;
        this.updateTrackButton();
        
        try {
            // จำลองการค้นหา
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const trackingData = this.getMockTrackingData(this.state.trackingNumber);
            
            if (trackingData) {
                this.state.trackingData = trackingData;
                this.refreshResults();
            } else {
                alert('ไม่พบข้อมูลการติดตาม กรุณาตรวจสอบหมายเลขอีกครั้ง');
                this.state.trackingData = null;
                this.refreshResults();
            }
        } catch (error) {
            alert('เกิดข้อผิดพลาดในการค้นหา');
        } finally {
            this.state.isLoading = false;
            this.updateTrackButton();
        }
    }
    
    async refreshTracking(trackingId) {
        this.state.isLoading = true;
        
        try {
            // จำลองการรีเฟรช
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const trackingData = this.getMockTrackingData(trackingId);
            if (trackingData) {
                this.state.trackingData = trackingData;
                this.refreshResults();
                alert('อัปเดตข้อมูลเรียบร้อย');
            }
        } catch (error) {
            alert('เกิดข้อผิดพลาดในการอัปเดต');
        } finally {
            this.state.isLoading = false;
        }
    }
    
    updateTrackButton() {
        const trackBtn = document.getElementById('track-btn');
        if (trackBtn) {
            trackBtn.disabled = this.state.isLoading;
            trackBtn.textContent = this.state.isLoading ? 'กำลังค้นหา...' : '🔍 ติดตาม';
        }
    }
    
    refreshResults() {
        const resultsContainer = document.getElementById('tracking-results');
        if (resultsContainer) {
            resultsContainer.innerHTML = this.state.trackingData ? this.renderTrackingResults() : this.renderEmptyState();
            
            // Re-attach refresh button event
            const refreshBtn = document.getElementById('refresh-tracking');
            if (refreshBtn) {
                refreshBtn.addEventListener('click', (e) => {
                    const trackingId = refreshBtn.getAttribute('data-tracking-id');
                    this.refreshTracking(trackingId);
                });
            }
        }
    }
}