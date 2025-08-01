// components/Payment.js - หน้าชำระเงิน

import { showToast } from '../utils/toast.js';

export class Payment {
    constructor(props) {
        this.props = props;
        this.state = {
            paymentMethod: 'credit-card',
            cardInfo: {
                number: '',
                expiry: '',
                cvv: '',
                name: ''
            },
            promptPayInfo: {
                phoneNumber: ''
            },
            isProcessing: false
        };
    }
    
    render() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-8">
                    <!-- Header -->
                    <div class="text-center space-y-4">
                        <h2 class="text-3xl font-bold text-foreground">ชำระเงิน</h2>
                        <p class="text-lg text-muted-foreground">เลือกวิธีการชำระเงินที่สะดวกสำหรับคุณ</p>
                    </div>
                    
                    <!-- Payment Methods -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-6 text-foreground">วิธีการชำระเงิน</h3>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <button class="payment-method p-4 border border-border rounded-lg text-left hover:bg-accent transition-colors ${this.state.paymentMethod === 'credit-card' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card'}" data-method="credit-card">
                                <div class="flex items-center space-x-3">
                                    <div class="text-2xl">💳</div>
                                    <div>
                                        <div class="font-semibold">บัตรเครดิต/เดบิต</div>
                                        <div class="text-sm opacity-80">Visa, Mastercard, JCB</div>
                                    </div>
                                </div>
                            </button>
                            
                            <button class="payment-method p-4 border border-border rounded-lg text-left hover:bg-accent transition-colors ${this.state.paymentMethod === 'promptpay' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card'}" data-method="promptpay">
                                <div class="flex items-center space-x-3">
                                    <div class="text-2xl">📱</div>
                                    <div>
                                        <div class="font-semibold">PromptPay</div>
                                        <div class="text-sm opacity-80">สแกน QR Code</div>
                                    </div>
                                </div>
                            </button>
                        </div>
                        
                        <!-- Payment Form -->
                        <div id="payment-form">
                            ${this.renderPaymentForm()}
                        </div>
                    </div>
                    
                    <!-- Order Summary -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        <h3 class="text-xl font-semibold mb-4 text-foreground">สรุปคำสั่งซื้อ</h3>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex justify-between items-center">
                                <span class="text-foreground">บริการซักรีด</span>
                                <span class="font-semibold text-foreground">฿499</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <span class="text-foreground">ค่าจัดส่ง</span>
                                <span class="font-semibold text-green-600">ฟรี</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <span class="text-foreground">ภาษีมูลค่าเพิ่ม 7%</span>
                                <span class="font-semibold text-foreground">฿34.93</span>
                            </div>
                            <hr class="border-border">
                            <div class="flex justify-between items-center text-lg">
                                <span class="font-semibold text-foreground">ยอดรวม</span>
                                <span class="font-bold text-primary text-2xl">฿533.93</span>
                            </div>
                        </div>
                        
                        <div class="space-y-4 text-sm text-muted-foreground bg-muted/50 rounded-lg p-4">
                            <div class="flex items-start space-x-2">
                                <span class="text-green-600">✓</span>
                                <span>รับประกันการส่งคืนภายใน 24-48 ชั่วโมง</span>
                            </div>
                            <div class="flex items-start space-x-2">
                                <span class="text-green-600">✓</span>
                                <span>บริการรับ-ส่งฟรีถึงหน้าบ้าน</span>
                            </div>
                            <div class="flex items-start space-x-2">
                                <span class="text-green-600">✓</span>
                                <span>ผลิตภัณฑ์ปลอดภัยต่อผ้าและสิ่งแวดล้อม</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="flex gap-4">
                        <button 
                            id="back-btn"
                            class="flex-1 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-accent transition-colors"
                        >
                            ← กลับไปแก้ไข
                        </button>
                        <button 
                            id="pay-btn"
                            class="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            ${this.state.isProcessing ? 'disabled' : ''}
                        >
                            ${this.state.isProcessing ? 'กำลังดำเนินการ...' : 'ชำระเงิน ฿533.93'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderPaymentForm() {
        if (this.state.paymentMethod === 'credit-card') {
            return this.renderCreditCardForm();
        } else if (this.state.paymentMethod === 'promptpay') {
            return this.renderPromptPayForm();
        }
        return '';
    }
    
    renderCreditCardForm() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-foreground mb-2">หมายเลขบัตร</label>
                    <input 
                        type="text" 
                        id="card-number"
                        class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                        maxlength="19"
                        value="${this.state.cardInfo.number}"
                    >
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-foreground mb-2">วันหมดอายุ</label>
                        <input 
                            type="text" 
                            id="card-expiry"
                            class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="MM/YY"
                            maxlength="5"
                            value="${this.state.cardInfo.expiry}"
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-foreground mb-2">CVV</label>
                        <input 
                            type="text" 
                            id="card-cvv"
                            class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="123"
                            maxlength="4"
                            value="${this.state.cardInfo.cvv}"
                        >
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-foreground mb-2">ชื่อบนบัตร</label>
                    <input 
                        type="text" 
                        id="card-name"
                        class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="MR. SOMCHAI JAIDEE"
                        value="${this.state.cardInfo.name}"
                    >
                </div>
                
                <div class="flex items-center space-x-2 mt-4">
                    <input type="checkbox" id="save-card" class="rounded border-border">
                    <label for="save-card" class="text-sm text-muted-foreground">บันทึกข้อมูลบัตรสำหรับการชำระครั้งต่อไป</label>
                </div>
            </div>
        `;
    }
    
    renderPromptPayForm() {
        return `
            <div class="space-y-6">
                <div class="text-center">
                    <div class="bg-white p-8 rounded-xl border border-border inline-block">
                        <div class="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">📱</div>
                                <div class="text-sm text-muted-foreground">QR Code สำหรับ PromptPay</div>
                                <div class="text-xs text-muted-foreground mt-2">จำนวน ฿533.93</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="text-center space-y-4">
                    <h4 class="font-semibold text-foreground">วิธีการชำระเงินผ่าน PromptPay</h4>
                    <ol class="text-sm text-muted-foreground space-y-2 text-left max-w-md mx-auto">
                        <li class="flex items-start space-x-2">
                            <span class="font-semibold text-primary">1.</span>
                            <span>เปิดแอพธนาคารบนมือถือของคุณ</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="font-semibold text-primary">2.</span>
                            <span>เลือกเมนู PromptPay หรือ สแกน QR</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="font-semibold text-primary">3.</span>
                            <span>สแกน QR Code ด้านบน</span>
                        </li>
                        <li class="flex items-start space-x-2">
                            <span class="font-semibold text-primary">4.</span>
                            <span>ตรวจสอบจำนวนเงินและกดยืนยัน</span>
                        </li>
                    </ol>
                </div>
                
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div class="flex items-start space-x-2">
                        <span class="text-yellow-600">⚠️</span>
                        <div class="text-sm">
                            <p class="font-medium text-yellow-800">หมายเหตุ:</p>
                            <p class="text-yellow-700">กรุณาชำระภายใน 15 นาที หลังจากนั้น QR Code จะหมดอายุ</p>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-foreground mb-2">หมายเลขโทรศัพท์สำหรับยืนยัน (ไม่บังคับ)</label>
                    <input 
                        type="tel" 
                        id="promptpay-phone"
                        class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="08x-xxx-xxxx"
                        value="${this.state.promptPayInfo.phoneNumber}"
                    >
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Payment method selection
        const paymentMethods = document.querySelectorAll('.payment-method');
        paymentMethods.forEach(method => {
            method.addEventListener('click', (e) => {
                this.state.paymentMethod = method.getAttribute('data-method');
                this.refreshPaymentForm();
            });
        });
        
        // Credit card inputs
        this.attachCreditCardEvents();
        
        // PromptPay inputs
        this.attachPromptPayEvents();
        
        // Action buttons
        const backBtn = document.getElementById('back-btn');
        const payBtn = document.getElementById('pay-btn');
        
        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onBack();
            });
        }
        
        if (payBtn) {
            payBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePayment();
            });
        }
        
        console.log('💳 Payment events attached');
    }
    
    attachCreditCardEvents() {
        // Card number formatting
        const cardNumber = document.getElementById('card-number');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
                e.target.value = formattedValue;
                this.state.cardInfo.number = value;
            });
        }
        
        // Expiry date formatting
        const cardExpiry = document.getElementById('card-expiry');
        if (cardExpiry) {
            cardExpiry.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
                e.target.value = value;
                this.state.cardInfo.expiry = value;
            });
        }
        
        // CVV
        const cardCvv = document.getElementById('card-cvv');
        if (cardCvv) {
            cardCvv.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
                this.state.cardInfo.cvv = e.target.value;
            });
        }
        
        // Card name
        const cardName = document.getElementById('card-name');
        if (cardName) {
            cardName.addEventListener('input', (e) => {
                this.state.cardInfo.name = e.target.value.toUpperCase();
                e.target.value = this.state.cardInfo.name;
            });
        }
    }
    
    attachPromptPayEvents() {
        const promptPayPhone = document.getElementById('promptpay-phone');
        if (promptPayPhone) {
            promptPayPhone.addEventListener('input', (e) => {
                this.state.promptPayInfo.phoneNumber = e.target.value;
            });
        }
    }
    
    refreshPaymentForm() {
        const paymentForm = document.getElementById('payment-form');
        if (paymentForm) {
            paymentForm.innerHTML = this.renderPaymentForm();
            
            // Re-attach events for new form
            if (this.state.paymentMethod === 'credit-card') {
                this.attachCreditCardEvents();
            } else if (this.state.paymentMethod === 'promptpay') {
                this.attachPromptPayEvents();
            }
        }
        
        // Update button states
        const paymentMethods = document.querySelectorAll('.payment-method');
        paymentMethods.forEach(method => {
            const isSelected = method.getAttribute('data-method') === this.state.paymentMethod;
            if (isSelected) {
                method.className = method.className.replace(/bg-card|text-foreground/, '').trim() + ' bg-primary text-primary-foreground border-primary';
            } else {
                method.className = method.className.replace(/bg-primary|text-primary-foreground|border-primary/, '').trim() + ' bg-card text-foreground border-border';
            }
        });
    }
    
    validatePayment() {
        if (this.state.paymentMethod === 'credit-card') {
            const { number, expiry, cvv, name } = this.state.cardInfo;
            
            if (!number || number.length < 13) {
                showToast('กรุณากรอกหมายเลขบัตรให้ถูกต้อง', 'error');
                return false;
            }
            
            if (!expiry || expiry.length < 5) {
                showToast('กรุณากรอกวันหมดอายุให้ถูกต้อง', 'error');
                return false;
            }
            
            if (!cvv || cvv.length < 3) {
                showToast('กรุณากรอก CVV ให้ถูกต้อง', 'error');
                return false;
            }
            
            if (!name.trim()) {
                showToast('กรุณากรอกชื่อบนบัตร', 'error');
                return false;
            }
        }
        
        return true;
    }
    
    async handlePayment() {
        if (!this.validatePayment()) {
            return;
        }
        
        this.state.isProcessing = true;
        this.updatePayButton();
        
        try {
            // จำลองการชำระเงิน
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            showToast('ชำระเงินสำเร็จ!', 'success');
            
            // แสดงหน้าสำเร็จ
            this.showSuccessPage();
            
        } catch (error) {
            showToast('เกิดข้อผิดพลาดในการชำระเงิน', 'error');
        } finally {
            this.state.isProcessing = false;
            this.updatePayButton();
        }
    }
    
    updatePayButton() {
        const payBtn = document.getElementById('pay-btn');
        if (payBtn) {
            payBtn.disabled = this.state.isProcessing;
            payBtn.textContent = this.state.isProcessing ? 'กำลังดำเนินการ...' : 'ชำระเงิน ฿533.93';
        }
    }
    
    showSuccessPage() {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="p-4 lg:p-6">
                    <div class="max-w-2xl mx-auto text-center space-y-8">
                        <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                            <span class="text-4xl text-green-600">✓</span>
                        </div>
                        
                        <div class="space-y-4">
                            <h2 class="text-3xl font-bold text-foreground">ชำระเงินสำเร็จ!</h2>
                            <p class="text-lg text-muted-foreground">ขอบคุณสำหรับการใช้บริการ CleanEase</p>
                        </div>
                        
                        <div class="bg-card border border-border rounded-2xl p-6 text-left">
                            <h3 class="font-semibold text-foreground mb-4">รายละเอียดคำสั่งซื้อ</h3>
                            <div class="space-y-2 text-sm">
                                <div class="flex justify-between">
                                    <span>หมายเลขคำสั่งซื้อ:</span>
                                    <span class="font-semibold">#CLN-${Date.now()}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>วันที่สั่ง:</span>
                                    <span>${new Date().toLocaleDateString('th-TH')}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span>ยอดรวม:</span>
                                    <span class="font-semibold text-primary">฿533.93</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <button 
                                onclick="window.location.reload()"
                                class="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                กลับสู่หน้าหลัก
                            </button>
                            <p class="text-sm text-muted-foreground">
                                ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง เพื่อนัดหมายรับผ้า
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }
    }
}