// components/BookingService.js - หน้าจองบริการซักรีด

import { showToast } from '../utils/toast.js';
import { MONTHLY_PACKAGES, WEIGHT_OPTIONS, ITEM_TYPES, TIME_SLOTS } from '../utils/constants.js';
import { calculateWeightPrice, calculatePiecePrice } from '../utils/helpers.js';

export class BookingService {
    constructor(props) {
        this.props = props;
        this.packages = props.packages || MONTHLY_PACKAGES;
        this.state = {
            selectedService: 'monthly',
            selectedPackage: null,
            selectedItems: {},
            totalWeight: 0,
            totalPrice: 0,
            customerInfo: {
                pickupDate: '',
                pickupTime: '',
                specialInstructions: ''
            }
        };
    }
    
    render() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-6xl mx-auto space-y-8">
                    <!-- Header -->
                    <div class="text-center space-y-4">
                        <h2 class="text-3xl font-bold text-foreground">จองบริการซักรีด</h2>
                        <p class="text-lg text-muted-foreground">เลือกบริการที่เหมาะกับความต้องการของคุณ</p>
                    </div>
                    
                    <!-- Service Type Selector -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">เลือกประเภทบริการ</h3>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button data-service="monthly" class="service-btn p-4 border border-border rounded-lg text-left hover:bg-accent transition-colors ${this.state.selectedService === 'monthly' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card'}">
                                <div class="text-lg font-semibold mb-2">📦 แพ็กเกจรายเดือน</div>
                                <p class="text-sm opacity-80">เหมาะสำหรับการใช้งานประจำ</p>
                            </button>
                            <button data-service="weight" class="service-btn p-4 border border-border rounded-lg text-left hover:bg-accent transition-colors ${this.state.selectedService === 'weight' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card'}">
                                <div class="text-lg font-semibold mb-2">⚖️ ตามน้ำหนัก</div>
                                <p class="text-sm opacity-80">ราคายืดหยุ่นตามน้ำหนัก</p>
                            </button>
                            <button data-service="piece" class="service-btn p-4 border border-border rounded-lg text-left hover:bg-accent transition-colors ${this.state.selectedService === 'piece' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card'}">
                                <div class="text-lg font-semibold mb-2">👕 ตามชิ้น</div>
                                <p class="text-sm opacity-80">ราคาแยกตามประเภทเสื้อผ้า</p>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Service Content -->
                    <div id="service-content">
                        ${this.renderServiceContent()}
                    </div>
                    
                    <!-- Pickup Information -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">ข้อมูลการรับผ้า</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-medium text-foreground mb-2">วันที่รับผ้า</label>
                                <input 
                                    type="date" 
                                    id="pickup-date"
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    value="${this.state.customerInfo.pickupDate}"
                                >
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-foreground mb-2">เวลารับผ้า</label>
                                <select 
                                    id="pickup-time"
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                >
                                    <option value="">เลือกเวลา</option>
                                    ${TIME_SLOTS.map(slot => `
                                        <option value="${slot}">${slot}</option>
                                    `).join('')}
                                </select>
                            </div>
                        </div>
                        
                        <div class="mt-6">
                            <label class="block text-sm font-medium text-foreground mb-2">คำแนะนำพิเศษ (ถ้ามี)</label>
                            <textarea 
                                id="special-instructions"
                                rows="3"
                                class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="เช่น คราบติดมาก, ผ้าบอบบาง, อื่นๆ"
                            ></textarea>
                        </div>
                    </div>
                    
                    <!-- Order Summary -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">สรุปคำสั่งซื้อ</h3>
                        <div class="space-y-4">
                            <div class="flex justify-between items-center pb-4 border-b border-border">
                                <span class="text-foreground">ประเภทบริการ:</span>
                                <span class="font-semibold text-foreground">${this.getServiceName()}</span>
                            </div>
                            <div class="flex justify-between items-center pb-4 border-b border-border">
                                <span class="text-foreground">ราคารวม:</span>
                                <span class="text-2xl font-bold text-primary">฿${this.state.totalPrice.toLocaleString()}</span>
                            </div>
                            <div class="flex justify-between items-center text-sm text-muted-foreground">
                                <span>รวมค่าส่ง (ฟรี)</span>
                                <span>฿0</span>
                            </div>
                        </div>
                        
                        <div class="mt-6 flex gap-4">
                            <button 
                                id="proceed-payment"
                                class="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                ${this.state.totalPrice === 0 ? 'disabled' : ''}
                            >
                                ดำเนินการชำระเงิน
                            </button>
                            <button 
                                id="save-draft"
                                class="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-accent transition-colors"
                            >
                                บันทึกแบบร่าง
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderServiceContent() {
        switch (this.state.selectedService) {
            case 'monthly':
                return this.renderMonthlyPackages();
            case 'weight':
                return this.renderWeightBased();
            case 'piece':
                return this.renderPieceBased();
            default:
                return '';
        }
    }
    
    renderMonthlyPackages() {
        return `
            <div class="bg-card border border-border rounded-2xl p-6">
                <h3 class="text-xl font-semibold mb-6 text-foreground">เลือกแพ็กเกจรายเดือน</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    ${this.packages.map(pkg => `
                        <div class="relative border border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer package-card ${this.state.selectedPackage === pkg.id ? 'border-primary bg-primary/5' : ''} ${pkg.popular ? 'border-primary shadow-md' : ''}" data-package="${pkg.id}">
                            ${pkg.popular ? `
                                <div class="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <span class="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">ยอดนิยม</span>
                                </div>
                            ` : ''}
                            
                            <div class="text-center space-y-4">
                                <div>
                                    <h4 class="text-lg font-semibold text-foreground">${pkg.name}</h4>
                                    <p class="text-sm text-muted-foreground">${pkg.description}</p>
                                </div>
                                
                                <div class="space-y-2">
                                    <div class="text-3xl font-bold text-primary">฿${pkg.price}</div>
                                    <p class="text-muted-foreground">${pkg.items}</p>
                                </div>
                                
                                <ul class="space-y-2 text-sm">
                                    ${pkg.features.map(feature => `
                                        <li class="flex items-center gap-2">
                                            <div class="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                            <span>${feature}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    renderWeightBased() {
        return `
            <div class="bg-card border border-border rounded-2xl p-6">
                <h3 class="text-xl font-semibold mb-6 text-foreground">เลือกน้ำหนักผ้า</h3>
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-foreground mb-2">น้ำหนักโดยประมาณ (กิโลกรัม)</label>
                        <input 
                            type="number" 
                            id="weight-input"
                            min="0.5" 
                            max="20" 
                            step="0.5"
                            class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="กรอกน้ำหนัก"
                        >
                    </div>
                    
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                        ${WEIGHT_OPTIONS.map(option => `
                            <button 
                                class="weight-option p-3 border border-border rounded-lg hover:bg-accent transition-colors text-center"
                                data-weight="${option.weight}"
                            >
                                <div class="font-semibold">${option.weight} กก.</div>
                                <div class="text-sm text-primary">฿${option.price}</div>
                            </button>
                        `).join('')}
                    </div>
                    
                    <div class="mt-6 p-4 bg-muted rounded-lg">
                        <div class="flex justify-between items-center">
                            <span>น้ำหนักที่เลือก:</span>
                            <span class="font-semibold" id="selected-weight">${this.state.totalWeight} กก.</span>
                        </div>
                        <div class="flex justify-between items-center mt-2">
                            <span>ราคา:</span>
                            <span class="font-bold text-primary" id="weight-price">฿${calculateWeightPrice(this.state.totalWeight)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderPieceBased() {
        return `
            <div class="bg-card border border-border rounded-2xl p-6">
                <h3 class="text-xl font-semibold mb-6 text-foreground">เลือกรายการเสื้อผ้า</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${ITEM_TYPES.map(item => `
                        <div class="border border-border rounded-lg p-4 hover:bg-accent transition-colors">
                            <div class="flex justify-between items-center mb-3">
                                <span class="font-medium">${item.name}</span>
                                <span class="text-primary font-semibold">฿${item.price}</span>
                            </div>
                            <div class="flex items-center gap-3">
                                <button class="item-decrease w-8 h-8 border border-border rounded-md flex items-center justify-center hover:bg-muted" data-item="${item.id}">-</button>
                                <span class="item-count w-8 text-center font-semibold" id="count-${item.id}">${this.state.selectedItems[item.id] || 0}</span>
                                <button class="item-increase w-8 h-8 border border-border rounded-md flex items-center justify-center hover:bg-muted" data-item="${item.id}">+</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-6 p-4 bg-muted rounded-lg">
                    <div class="flex justify-between items-center">
                        <span>จำนวนชิ้นทั้งหมด:</span>
                        <span class="font-semibold" id="total-pieces">${Object.values(this.state.selectedItems).reduce((a, b) => a + b, 0)} ชิ้น</span>
                    </div>
                    <div class="flex justify-between items-center mt-2">
                        <span>ราคารวม:</span>
                        <span class="font-bold text-primary" id="piece-price">฿${calculatePiecePrice(this.state.selectedItems)}</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    getServiceName() {
        switch (this.state.selectedService) {
            case 'monthly':
                if (this.state.selectedPackage) {
                    const pkg = this.packages.find(p => p.id === this.state.selectedPackage);
                    return pkg ? pkg.name : 'แพ็กเกจรายเดือน';
                }
                return 'แพ็กเกจรายเดือน';
            case 'weight':
                return 'บริการตามน้ำหนัก';
            case 'piece':
                return 'บริการตามชิ้น';
            default:
                return 'ไม่ได้เลือก';
        }
    }
    
    updateTotalPrice() {
        let price = 0;
        
        switch (this.state.selectedService) {
            case 'monthly':
                if (this.state.selectedPackage) {
                    const pkg = this.packages.find(p => p.id === this.state.selectedPackage);
                    price = pkg ? pkg.price : 0;
                }
                break;
            case 'weight':
                price = calculateWeightPrice(this.state.totalWeight);
                break;
            case 'piece':
                price = calculatePiecePrice(this.state.selectedItems);
                break;
        }
        
        this.state.totalPrice = price;
    }
    
    attachEvents() {
        // Service type buttons
        const serviceBtns = document.querySelectorAll('.service-btn');
        serviceBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.state.selectedService = btn.getAttribute('data-service');
                this.state.selectedPackage = null;
                this.state.selectedItems = {};
                this.state.totalWeight = 0;
                this.updateTotalPrice();
                this.refreshContent();
            });
        });
        
        // Attach service-specific events
        this.attachServiceSpecificEvents();
        
        // Form inputs
        const pickupDate = document.getElementById('pickup-date');
        const pickupTime = document.getElementById('pickup-time');
        const specialInstructions = document.getElementById('special-instructions');
        
        if (pickupDate) {
            pickupDate.addEventListener('change', (e) => {
                this.state.customerInfo.pickupDate = e.target.value;
            });
        }
        
        if (pickupTime) {
            pickupTime.addEventListener('change', (e) => {
                this.state.customerInfo.pickupTime = e.target.value;
            });
        }
        
        if (specialInstructions) {
            specialInstructions.addEventListener('input', (e) => {
                this.state.customerInfo.specialInstructions = e.target.value;
            });
        }
        
        // Action buttons
        const proceedBtn = document.getElementById('proceed-payment');
        const saveDraftBtn = document.getElementById('save-draft');
        
        if (proceedBtn) {
            proceedBtn.addEventListener('click', (e) => {
                if (this.state.totalPrice === 0) {
                    showToast('กรุณาเลือกบริการก่อน', 'warning');
                    return;
                }
                
                if (!this.state.customerInfo.pickupDate || !this.state.customerInfo.pickupTime) {
                    showToast('กรุณาเลือกวันและเวลารับผ้า', 'warning');
                    return;
                }
                
                showToast('กำลังดำเนินการชำระเงิน...', 'info');
                this.props.onNavigateToPayment();
            });
        }
        
        if (saveDraftBtn) {
            saveDraftBtn.addEventListener('click', (e) => {
                showToast('บันทึกแบบร่างเรียบร้อย', 'success');
            });
        }
        
        console.log('📅 BookingService events attached');
        console.log('📦 Loaded packages:', this.packages.length);
    }
    
    attachServiceSpecificEvents() {
        if (this.state.selectedService === 'monthly') {
            this.attachPackageEvents();
        } else if (this.state.selectedService === 'weight') {
            this.attachWeightEvents();
        } else if (this.state.selectedService === 'piece') {
            this.attachPieceEvents();
        }
    }
    
    attachPackageEvents() {
        const packageCards = document.querySelectorAll('.package-card');
        packageCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const packageId = card.getAttribute('data-package');
                this.state.selectedPackage = packageId;
                this.updateTotalPrice();
                this.refreshContent();
            });
        });
    }
    
    attachWeightEvents() {
        const weightInput = document.getElementById('weight-input');
        const weightOptions = document.querySelectorAll('.weight-option');
        
        if (weightInput) {
            weightInput.addEventListener('input', (e) => {
                this.state.totalWeight = parseFloat(e.target.value) || 0;
                this.updateTotalPrice();
                this.refreshWeightDisplay();
            });
        }
        
        weightOptions.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const weight = parseFloat(btn.getAttribute('data-weight'));
                this.state.totalWeight = weight;
                if (weightInput) weightInput.value = weight;
                this.updateTotalPrice();
                this.refreshWeightDisplay();
            });
        });
    }
    
    attachPieceEvents() {
        const increaseButtons = document.querySelectorAll('.item-increase');
        const decreaseButtons = document.querySelectorAll('.item-decrease');
        
        increaseButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = btn.getAttribute('data-item');
                this.state.selectedItems[itemId] = (this.state.selectedItems[itemId] || 0) + 1;
                this.updateTotalPrice();
                this.refreshPieceDisplay();
            });
        });
        
        decreaseButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = btn.getAttribute('data-item');
                if (this.state.selectedItems[itemId] > 0) {
                    this.state.selectedItems[itemId]--;
                    if (this.state.selectedItems[itemId] === 0) {
                        delete this.state.selectedItems[itemId];
                    }
                }
                this.updateTotalPrice();
                this.refreshPieceDisplay();
            });
        });
    }
    
    refreshContent() {
        const serviceContent = document.getElementById('service-content');
        if (serviceContent) {
            serviceContent.innerHTML = this.renderServiceContent();
            this.attachServiceSpecificEvents();
        }
        this.refreshSummary();
    }
    
    refreshWeightDisplay() {
        const selectedWeight = document.getElementById('selected-weight');
        const weightPrice = document.getElementById('weight-price');
        
        if (selectedWeight) selectedWeight.textContent = `${this.state.totalWeight} กก.`;
        if (weightPrice) weightPrice.textContent = `฿${calculateWeightPrice(this.state.totalWeight)}`;
        
        this.refreshSummary();
    }
    
    refreshPieceDisplay() {
        // Update individual item counts
        for (const [itemId, count] of Object.entries(this.state.selectedItems)) {
            const countElement = document.getElementById(`count-${itemId}`);
            if (countElement) countElement.textContent = count;
        }
        
        // Update totals
        const totalPieces = document.getElementById('total-pieces');
        const piecePrice = document.getElementById('piece-price');
        
        const totalCount = Object.values(this.state.selectedItems).reduce((a, b) => a + b, 0);
        
        if (totalPieces) totalPieces.textContent = `${totalCount} ชิ้น`;
        if (piecePrice) piecePrice.textContent = `฿${calculatePiecePrice(this.state.selectedItems)}`;
        
        this.refreshSummary();
    }
    
    refreshSummary() {
        // This could update the summary section if needed
        // For now we'll let the render cycle handle it
    }
}