// components/Profile.js - หน้าโปรไฟล์ลูกค้า

import { showToast } from '../utils/toast.js';
import { validateEmail, validatePhone, validateRequired } from '../utils/helpers.js';

export class Profile {
    constructor(props) {
        this.props = props;
        this.user = props.user || {};
        this.state = {
            isEditing: false,
            editedData: { ...this.user },
            activeTab: 'profile'
        };
    }
    
    render() {
        return `
            <div class="p-4 lg:p-6">
                <div class="max-w-4xl mx-auto space-y-6">
                    <!-- Header -->
                    <div class="text-center space-y-4">
                        <div class="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                            <span class="text-primary font-bold text-3xl">${this.user.name?.charAt(0) || 'U'}</span>
                        </div>
                        <div>
                            <h2 class="text-2xl font-semibold text-foreground">${this.user.name || 'ผู้ใช้'}</h2>
                            <p class="text-muted-foreground">${this.user.email || ''}</p>
                        </div>
                    </div>
                    
                    <!-- Tab Navigation -->
                    <div class="bg-card border border-border rounded-2xl p-6">
                        ${this.renderTabNavigation()}
                        
                        <div class="mt-6" id="tab-content">
                            ${this.renderTabContent()}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderTabNavigation() {
        const tabs = [
            { id: 'profile', label: 'ข้อมูลส่วนตัว' },
            { id: 'preferences', label: 'การตั้งค่า' },
            { id: 'security', label: 'ความปลอดภัย' }
        ];
        
        return `
            <div class="flex border-b border-border">
                ${tabs.map(tab => `
                    <button class="tab-btn px-4 py-2 font-medium transition-colors ${
                        this.state.activeTab === tab.id 
                            ? 'text-primary border-b-2 border-primary' 
                            : 'text-muted-foreground hover:text-foreground'
                    }" data-tab="${tab.id}">
                        ${tab.label}
                    </button>
                `).join('')}
            </div>
        `;
    }
    
    renderTabContent() {
        switch (this.state.activeTab) {
            case 'profile':
                return this.state.isEditing ? this.renderEditForm() : this.renderProfileView();
            case 'preferences':
                return this.renderPreferencesTab();
            case 'security':
                return this.renderSecurityTab();
            default:
                return this.renderProfileView();
        }
    }
    
    renderProfileView() {
        return `
            <div class="space-y-6">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-semibold text-foreground">ข้อมูลส่วนตัว</h3>
                    <button id="edit-btn" class="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-accent transition-colors">
                        ✏️ แก้ไข
                    </button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${this.renderUserField('ชื่อ-นามสกุล', this.user.name)}
                    ${this.renderUserField('อีเมล', this.user.email)}
                    ${this.renderUserField('เบอร์โทรศัพท์', this.user.telephone)}
                    ${this.renderUserField('เลขที่ห้อง/ที่อยู่', this.user.roomNumber)}
                </div>
                
                ${this.renderAccountStats()}
            </div>
        `;
    }
    
    renderUserField(label, value) {
        return `
            <div>
                <label class="block text-sm font-medium text-muted-foreground mb-1">${label}</label>
                <div class="p-3 bg-muted rounded-lg text-foreground">${value || '-'}</div>
            </div>
        `;
    }
    
    renderAccountStats() {
        return `
            <div class="border-t border-border pt-6">
                <h4 class="font-semibold text-foreground mb-4">สถิติการใช้งาน</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-muted/50 rounded-lg p-4 text-center">
                        <div class="text-2xl font-bold text-primary">12</div>
                        <div class="text-sm text-muted-foreground">คำสั่งซื้อทั้งหมด</div>
                    </div>
                    <div class="bg-muted/50 rounded-lg p-4 text-center">
                        <div class="text-2xl font-bold text-green-600">3</div>
                        <div class="text-sm text-muted-foreground">เดือนที่ใช้บริการ</div>
                    </div>
                    <div class="bg-muted/50 rounded-lg p-4 text-center">
                        <div class="text-2xl font-bold text-blue-600">฿2,450</div>
                        <div class="text-sm text-muted-foreground">ยอดใช้จ่ายรวม</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderEditForm() {
        return `
            <div class="space-y-6">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-semibold text-foreground">แก้ไขข้อมูลส่วนตัว</h3>
                    <div class="flex gap-2">
                        <button id="cancel-btn" class="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-accent transition-colors">
                            ยกเลิก
                        </button>
                        <button id="save-btn" class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                            บันทึก
                        </button>
                    </div>
                </div>
                
                <form id="profile-form" class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        ${this.renderEditField('name', 'ชื่อ-นามสกุล', 'text')}
                        ${this.renderEditField('email', 'อีเมล', 'email')}
                        ${this.renderEditField('telephone', 'เบอร์โทรศัพท์', 'tel')}
                        ${this.renderEditField('roomNumber', 'เลขที่ห้อง/ที่อยู่', 'text')}
                    </div>
                    
                    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div class="flex items-start space-x-2">
                            <span class="text-yellow-600">⚠️</span>
                            <div class="text-sm">
                                <p class="font-medium text-yellow-800">หมายเหตุ:</p>
                                <p class="text-yellow-700">การเปลี่ยนแปลงข้อมูลอาจส่งผลต่อการรับ-ส่งบริการ กรุณาตรวจสอบความถูกต้อง</p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        `;
    }
    
    renderEditField(id, label, type) {
        return `
            <div>
                <label class="block text-sm font-medium text-foreground mb-2">${label}</label>
                <input 
                    type="${type}" 
                    id="edit-${id}"
                    class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value="${this.state.editedData[id] || ''}"
                >
            </div>
        `;
    }
    
    renderPreferencesTab() {
        return `
            <div class="space-y-6">
                <h3 class="text-lg font-semibold text-foreground">การตั้งค่าการใช้งาน</h3>
                
                ${this.renderNotificationSettings()}
                ${this.renderServicePreferences()}
                
                <button class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                    บันทึกการตั้งค่า
                </button>
            </div>
        `;
    }
    
    renderNotificationSettings() {
        return `
            <div class="border border-border rounded-lg p-4">
                <h4 class="font-semibold text-foreground mb-4">การแจ้งเตือน</h4>
                <div class="space-y-4">
                    ${this.renderToggleSetting('email', 'การแจ้งเตือนทางอีเมล', 'รับการอัปเดตสถานะคำสั่งซื้อทางอีเมล', true)}
                    ${this.renderToggleSetting('sms', 'การแจ้งเตือนทาง SMS', 'รับ SMS เมื่อมีการอัปเดตสำคัญ', false)}
                    ${this.renderToggleSetting('promotion', 'โปรโมชันและข้อเสนอพิเศษ', 'รับข้อมูลส่วนลดและโปรโมชัน', true)}
                </div>
            </div>
        `;
    }
    
    renderToggleSetting(id, title, description, checked) {
        return `
            <div class="flex items-center justify-between">
                <div>
                    <label class="font-medium text-foreground">${title}</label>
                    <p class="text-sm text-muted-foreground">${description}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" class="sr-only peer" ${checked ? 'checked' : ''}>
                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
            </div>
        `;
    }
    
    renderServicePreferences() {
        return `
            <div class="border border-border rounded-lg p-4">
                <h4 class="font-semibold text-foreground mb-4">ความต้องการพิเศษ</h4>
                <div class="space-y-4">
                    ${this.renderSelectField('product-type', 'ผลิตภัณฑ์ที่ต้องการ', [
                        'ผลิตภัณฑ์ปกติ',
                        'ผลิตภัณฑ์สำหรับผิวแพ้ง่าย',
                        'ผลิตภัณฑ์เด็ก',
                        'ผลิตภัณฑ์ออร์แกนิค'
                    ])}
                    ${this.renderSelectField('pickup-time', 'เวลารับผ้าที่ต้องการ', [
                        '09:00 - 12:00',
                        '12:00 - 15:00',
                        '15:00 - 18:00',
                        '18:00 - 21:00'
                    ])}
                    ${this.renderTextareaField('special-notes', 'หมายเหตุพิเศษ', 'ระบุความต้องการพิเศษ เช่น ไม่ใช้ปรับผ้านุ่ม, แยกซักสีขาว เป็นต้น')}
                </div>
            </div>
        `;
    }
    
    renderSelectField(id, label, options) {
        return `
            <div>
                <label class="block text-sm font-medium text-foreground mb-2">${label}</label>
                <select class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    ${options.map(option => `<option>${option}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    renderTextareaField(id, label, placeholder) {
        return `
            <div>
                <label class="block text-sm font-medium text-foreground mb-2">${label}</label>
                <textarea 
                    rows="3"
                    class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="${placeholder}"
                ></textarea>
            </div>
        `;
    }
    
    renderSecurityTab() {
        return `
            <div class="space-y-6">
                <h3 class="text-lg font-semibold text-foreground">ความปลอดภัยบัญชี</h3>
                
                ${this.renderPasswordSection()}
                ${this.renderLoginHistory()}
                ${this.renderTwoFactorAuth()}
                ${this.renderDangerZone()}
            </div>
        `;
    }
    
    renderPasswordSection() {
        return `
            <div class="border border-border rounded-lg p-4">
                <h4 class="font-semibold text-foreground mb-4">เปลี่ยนรหัสผ่าน</h4>
                <form class="space-y-4">
                    <input type="password" placeholder="รหัสผ่านปัจจุบัน" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <input type="password" placeholder="รหัสผ่านใหม่" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <input type="password" placeholder="ยืนยันรหัสผ่านใหม่" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <button type="submit" class="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                        เปลี่ยนรหัสผ่าน
                    </button>
                </form>
            </div>
        `;
    }
    
    renderLoginHistory() {
        return `
            <div class="border border-border rounded-lg p-4">
                <h4 class="font-semibold text-foreground mb-4">ประวัติการเข้าสู่ระบบ</h4>
                <div class="space-y-3">
                    <div class="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                            <div class="font-medium text-foreground">Chrome บน Windows</div>
                            <div class="text-sm text-muted-foreground">IP: 192.168.1.100 (ปัจจุบัน)</div>
                        </div>
                        <div class="text-sm text-muted-foreground">วันนี้ 14:30</div>
                    </div>
                    <div class="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                            <div class="font-medium text-foreground">Safari บน iPhone</div>
                            <div class="text-sm text-muted-foreground">IP: 192.168.1.150</div>
                        </div>
                        <div class="text-sm text-muted-foreground">เมื่อวาน 09:15</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderTwoFactorAuth() {
        return `
            <div class="border border-border rounded-lg p-4">
                <h4 class="font-semibold text-foreground mb-4">การยืนยันตัวตนสองขั้นตอน</h4>
                <div class="flex items-center justify-between">
                    <div>
                        <p class="font-medium text-foreground">เปิดใช้งาน 2FA</p>
                        <p class="text-sm text-muted-foreground">เพิ่มความปลอดภัยให้กับบัญชีของคุณ</p>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" class="sr-only peer">
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            </div>
        `;
    }
    
    renderDangerZone() {
        return `
            <div class="border border-red-200 bg-red-50 rounded-lg p-4">
                <h4 class="font-semibold text-red-800 mb-4">ขั้นตอนอันตราย</h4>
                <div class="space-y-4">
                    <div>
                        <p class="text-sm text-red-700 mb-2">การลบบัญชีจะไม่สามารถกู้คืนได้</p>
                        <button class="px-4 py-2 border border-red-500 text-red-700 rounded-lg hover:bg-red-100 transition-colors">
                            ลบบัญชี
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Tab navigation
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.state.activeTab = btn.getAttribute('data-tab');
                this.refreshTabContent();
            });
        });
        
        // Profile edit events
        this.attachProfileEvents();
        
        console.log('👤 Profile events attached');
    }
    
    attachProfileEvents() {
        const editBtn = document.getElementById('edit-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const saveBtn = document.getElementById('save-btn');
        
        if (editBtn) {
            editBtn.addEventListener('click', () => {
                this.state.isEditing = true;
                this.state.editedData = { ...this.user };
                this.refreshTabContent();
            });
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.state.isEditing = false;
                this.state.editedData = { ...this.user };
                this.refreshTabContent();
            });
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.handleSave();
            });
        }
        
        // Form input events
        this.attachFormEvents();
    }
    
    attachFormEvents() {
        const inputs = ['name', 'email', 'telephone', 'roomNumber'];
        inputs.forEach(field => {
            const input = document.getElementById(`edit-${field}`);
            if (input) {
                input.addEventListener('input', (e) => {
                    this.state.editedData[field] = e.target.value;
                });
            }
        });
    }
    
    handleSave() {
        // Validate form
        if (!this.validateForm()) {
            return;
        }
        
        // Update user data
        Object.assign(this.user, this.state.editedData);
        
        // Update app state if callback provided
        if (this.props.onUserUpdate) {
            this.props.onUserUpdate(this.user);
        }
        
        this.state.isEditing = false;
        this.refreshTabContent();
        
        showToast('บันทึกข้อมูลเรียบร้อย', 'success');
    }
    
    validateForm() {
        const { name, email, telephone, roomNumber } = this.state.editedData;
        
        if (!validateRequired(name)) {
            showToast('กรุณากรอกชื่อ-นามสกุล', 'error');
            return false;
        }
        
        if (!validateRequired(email) || !validateEmail(email)) {
            showToast('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
            return false;
        }
        
        if (!validateRequired(telephone) || !validatePhone(telephone)) {
            showToast('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง', 'error');
            return false;
        }
        
        if (!validateRequired(roomNumber)) {
            showToast('กรุณากรอกเลขที่ห้อง/ที่อยู่', 'error');
            return false;
        }
        
        return true;
    }
    
    refreshTabContent() {
        const tabContent = document.getElementById('tab-content');
        if (tabContent) {
            tabContent.innerHTML = this.renderTabContent();
            
            // Update tab navigation
            const navContainer = tabContent.parentElement;
            const navElement = navContainer.querySelector('.flex.border-b');
            if (navElement) {
                navElement.innerHTML = this.renderTabNavigation().match(/<div[^>]*>(.*?)<\/div>/s)[1];
            }
            
            // Re-attach events for new content
            this.attachProfileEvents();
            
            // Re-attach tab events
            const tabBtns = document.querySelectorAll('.tab-btn');
            tabBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.state.activeTab = btn.getAttribute('data-tab');
                    this.refreshTabContent();
                });
            });
        }
    }
}