// components/Login.js - หน้าเข้าสู่ระบบ

export class Login {
    constructor(props) {
        this.props = props;
    }
    
    render() {
        const title = this.props.isAdmin ? 'Admin Login' : 'เข้าสู่ระบบ';
        const subtitle = this.props.isAdmin ? 'เข้าสู่ระบบแอดมิน' : 'ยินดีต้อนรับกลับมา';
        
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
                        <h2 class="text-3xl font-bold text-foreground">${title}</h2>
                        <p class="mt-2 text-muted-foreground">${subtitle}</p>
                    </div>
                    
                    <!-- Login Form -->
                    <div class="bg-card border border-border rounded-2xl p-8 shadow-lg">
                        <form id="login-form" class="space-y-6">
                            <div>
                                <label for="email" class="block text-sm font-medium text-foreground mb-2">
                                    อีเมล
                                </label>
                                <input 
                                    id="email" 
                                    type="email" 
                                    required 
                                    class="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="กรอกอีเมลของคุณ"
                                    value="demo@cleanease.com"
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
                                    value="password123"
                                >
                            </div>
                            
                            <div class="flex items-center justify-between">
                                <div class="flex items-center">
                                    <input 
                                        id="remember-me" 
                                        type="checkbox" 
                                        class="h-4 w-4 text-primary border-border rounded focus:ring-primary"
                                    >
                                    <label for="remember-me" class="ml-2 text-sm text-muted-foreground">
                                        จดจำการเข้าสู่ระบบ
                                    </label>
                                </div>
                                <a href="#" class="text-sm text-primary hover:text-primary/80">
                                    ลืมรหัสผ่าน?
                                </a>
                            </div>
                            
                            <button 
                                type="submit"
                                class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                            >
                                ${this.props.isAdmin ? 'เข้าสู่ระบบแอดมิน' : 'เข้าสู่ระบบ'}
                            </button>
                        </form>
                        
                        ${!this.props.isAdmin ? `
                            <div class="mt-6 text-center">
                                <p class="text-sm text-muted-foreground">
                                    ยังไม่มีบัญชี? 
                                    <button id="switch-to-register" class="text-primary hover:text-primary/80 font-medium">
                                        สมัครสมาชิก
                                    </button>
                                </p>
                            </div>
                        ` : ''}
                        
                        <div class="mt-6 text-center">
                            <button id="back-to-landing" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                ← กลับหน้าแรก
                            </button>
                        </div>
                    </div>
                    
                    <!-- Demo Information -->
                    <div class="bg-accent/50 border border-border rounded-lg p-4 text-center">
                        <p class="text-sm text-muted-foreground mb-2">
                            <strong>สำหรับทดสอบ:</strong>
                        </p>
                        <p class="text-xs text-muted-foreground">
                            อีเมล: demo@cleanease.com | รหัสผ่าน: password123
                        </p>
                        ${this.props.isAdmin ? `
                            <p class="text-xs text-muted-foreground mt-1">
                                อีเมลแอดมิน: admin@cleanease.com | รหัสผ่าน: admin123
                            </p>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Login form submission
        const form = document.getElementById('login-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
        
        // Switch to register
        const switchBtn = document.getElementById('switch-to-register');
        if (switchBtn) {
            switchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onSwitchToRegister();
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
        
        console.log('🔐 Login events attached');
    }
    
    handleSubmit() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // ตรวจสอบข้อมูลการเข้าสู่ระบบ (จำลอง)
        if (this.props.isAdmin) {
            if (email === 'admin@cleanease.com' && password === 'admin123') {
                this.props.onLogin({
                    name: 'ผู้ดูแลระบบ',
                    email: email,
                    telephone: '02-xxx-xxxx',
                    roomNumber: 'ADMIN'
                });
            } else {
                alert('ข้อมูลแอดมินไม่ถูกต้อง');
            }
        } else {
            if (email === 'demo@cleanease.com' && password === 'password123') {
                this.props.onLogin({
                    name: 'สมชาย ใจดี',
                    email: email,
                    telephone: '08-xxxx-xxxx',
                    roomNumber: 'A-101'
                });
            } else {
                alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
            }
        }
    }
}