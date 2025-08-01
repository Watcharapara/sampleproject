// components/Register.js - หน้าสมัครสมาชิก

export class Register {
    constructor(props) {
        this.props = props;
    }
    
    render() {
        return `
            <div class="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex items-center justify-center py-12 px-4">
                <div class="max-w-md w-full space-y-8">
                    <!-- Header -->
                    <div class="text-center">
                        <div class="flex items-center justify-center mb-6">
                            <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                                <span class="text-primary-foreground font-bold text-xl">C</span>
                            </div>
                        </div>
                        <h2 class="text-3xl font-bold text-foreground">สมัครสมาชิก</h2>
                        <p class="mt-2 text-muted-foreground">เริ่มต้นใช้บริการ CleanEase</p>
                    </div>
                    
                    <!-- Register Form -->
                    <div class="bg-card border border-border rounded-2xl p-8 shadow-lg">
                        <form id="register-form" class="space-y-6">
                            <div>
                                <label for="name" class="block text-sm font-medium text-foreground mb-2">
                                    ชื่อ-นามสกุล
                                </label>
                                <input 
                                    id="name" 
                                    type="text" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกชื่อ-นามสกุล"
                                >
                            </div>
                            
                            <div>
                                <label for="email" class="block text-sm font-medium text-foreground mb-2">
                                    อีเมล
                                </label>
                                <input 
                                    id="email" 
                                    type="email" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกอีเมล"
                                >
                            </div>
                            
                            <div>
                                <label for="telephone" class="block text-sm font-medium text-foreground mb-2">
                                    เบอร์โทรศัพท์
                                </label>
                                <input 
                                    id="telephone" 
                                    type="tel" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกเบอร์โทรศัพท์"
                                >
                            </div>
                            
                            <div>
                                <label for="roomNumber" class="block text-sm font-medium text-foreground mb-2">
                                    เลขที่ห้อง/ที่อยู่
                                </label>
                                <input 
                                    id="roomNumber" 
                                    type="text" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกเลขที่ห้องหรือที่อยู่"
                                >
                            </div>
                            
                            <div>
                                <label for="password" class="block text-sm font-medium text-foreground mb-2">
                                    รหัสผ่าน
                                </label>
                                <input 
                                    id="password" 
                                    type="password" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกรหัสผ่าน"
                                >
                            </div>
                            
                            <div>
                                <label for="confirmPassword" class="block text-sm font-medium text-foreground mb-2">
                                    ยืนยันรหัสผ่าน
                                </label>
                                <input 
                                    id="confirmPassword" 
                                    type="password" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="ยืนยันรหัสผ่าน"
                                >
                            </div>
                            
                            <div class="flex items-start">
                                <input 
                                    id="terms" 
                                    type="checkbox" 
                                    required
                                    class="h-4 w-4 text-primary border-border rounded focus:ring-primary mt-1"
                                >
                                <label for="terms" class="ml-2 text-sm text-muted-foreground">
                                    ฉันยอมรับ <a href="#" class="text-primary hover:text-primary/80">ข้อกำหนดการใช้บริการ</a> และ 
                                    <a href="#" class="text-primary hover:text-primary/80">นโยบายความเป็นส่วนตัว</a>
                                </label>
                            </div>
                            
                            <button 
                                type="submit"
                                class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                            >
                                สมัครสมาชิก
                            </button>
                        </form>
                        
                        <div class="mt-6 text-center">
                            <p class="text-sm text-muted-foreground">
                                มีบัญชีอยู่แล้ว? 
                                <button id="switch-to-login" class="text-primary hover:text-primary/80 font-medium">
                                    เข้าสู่ระบบ
                                </button>
                            </p>
                        </div>
                        
                        <div class="mt-6 text-center">
                            <button id="back-to-landing" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                ← กลับหน้าแรก
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Register form submission
        const form = document.getElementById('register-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
        
        // Switch to login
        const switchBtn = document.getElementById('switch-to-login');
        if (switchBtn) {
            switchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onSwitchToLogin();
            });
        }
        
        // Back to landing
        const backBtn = document.getElementById('back-to-landing');
        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onBackToLanding();
            });
        }
        
        console.log('📝 Register events attached');
    }
    
    handleSubmit() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const telephone = document.getElementById('telephone').value;
        const roomNumber = document.getElementById('roomNumber').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;
        
        // ตรวจสอบข้อมูล
        if (!name || !email || !telephone || !roomNumber || !password || !confirmPassword) {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('รหัสผ่านไม่ตรงกัน');
            return;
        }
        
        if (!terms) {
            alert('กรุณายอมรับข้อกำหนดการใช้บริการ');
            return;
        }
        
        // สมัครสมาชิกสำเร็จ (จำลอง)
        this.props.onRegister({
            name,
            email,
            telephone,
            roomNumber
        });
    }
}