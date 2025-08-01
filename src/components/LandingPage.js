// components/LandingPage.js - หน้าแรกของแอปพลิเคชัน

import { MONTHLY_PACKAGES, FEATURES } from '../utils/constants.js';

export class LandingPage {
    constructor(props) {
        this.props = props;
        this.packages = props.packages || MONTHLY_PACKAGES;
        this.features = props.features || FEATURES;
    }
    
    render() {
        return `
            <div class="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10">
                <!-- Header -->
                <header class="relative">
                    <div class="max-w-7xl mx-auto px-4 py-6">
                        <div class="flex justify-between items-center">
                            <!-- Logo -->
                            <div class="flex items-center space-x-2">
                                <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                    <span class="text-primary-foreground font-bold text-lg">C</span>
                                </div>
                                <span class="text-xl font-bold text-foreground">CleanEase</span>
                            </div>

                            <!-- Action Buttons -->
                            <div class="flex items-center space-x-4">
                                <button id="login-btn" class="px-4 py-2 text-primary hover:text-primary/80 transition-colors">
                                    Sign In
                                </button>
                                <button id="register-btn" class="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    Get Started
                                </button>
                                <button id="admin-btn" class="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
                                    Admin
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Hero Section -->
                <section class="relative py-20">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="text-center space-y-8">
                            <div class="space-y-4">
                                <h1 class="text-5xl md:text-6xl font-bold text-foreground">
                                    บริการซักรีด<span class="text-primary">ครบครัน</span>
                                </h1>
                                <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
                                    CleanEase ให้บริการซักรีดที่สะดวก รวดเร็ว และคุณภาพสูง 
                                    พร้อมระบบรับ-ส่งถึงบ้าน ราคาโปร่งใส และบริการมืออาชีพ
                                </p>
                            </div>

                            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                <button id="hero-register-btn" class="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-lg font-medium">
                                    เริ่มใช้งานฟรี
                                </button>
                                <button id="view-pricing-btn" class="px-8 py-3 border border-border bg-card text-foreground rounded-lg hover:bg-accent/50 transition-colors text-lg font-medium">
                                    ดูราคาบริการ
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Services Section -->
                <section class="py-20 bg-card/50">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="text-center space-y-4 mb-16">
                            <h2 class="text-3xl font-bold text-foreground">บริการของเรา</h2>
                            <p class="text-muted-foreground text-lg">เลือกแพ็กเกจที่เหมาะกับความต้องการของคุณ</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <!-- แพ็กเกจรายเดือน -->
                            <div class="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all scale-hover">
                                <div class="aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-primary/10 to-accent/20">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">📦</div>
                                    </div>
                                </div>
                                <h3 class="text-xl font-semibold mb-3 text-foreground">แพ็กเกจรายเดือน</h3>
                                <p class="text-muted-foreground mb-6">สมัครแพ็กเกจรายเดือนที่คุ้มค่าสำหรับบริการประจำ</p>
                                <div class="space-y-3 mb-6">
                                    ${this.packages.map(pkg => `
                                        <div class="flex justify-between items-center">
                                            <span>${pkg.name}:</span>
                                            <span class="font-semibold text-primary">฿${pkg.price}/เดือน</span>
                                        </div>
                                    `).join('')}
                                </div>
                                <button class="package-btn w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                                    เลือกแพ็กเกจ
                                </button>
                            </div>
                            
                            <!-- บริการตามน้ำหนัก -->
                            <div class="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all scale-hover">
                                <div class="aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-blue-100 to-blue-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">⚖️</div>
                                    </div>
                                </div>
                                <h3 class="text-xl font-semibold mb-3 text-foreground">บริการคิดตามน้ำหนัก</h3>
                                <p class="text-muted-foreground mb-6">ราคายืดหยุ่นตามน้ำหนักของเสื้อผ้าที่ต้องการซัก</p>
                                <div class="space-y-3 mb-6">
                                    <div class="flex justify-between items-center">
                                        <span>1 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿80</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span>2 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿150</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span>3 กิโลกรัม:</span>
                                        <span class="font-semibold text-primary">฿210</span>
                                    </div>
                                </div>
                                <button class="weight-btn w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                                    จองบริการ
                                </button>
                            </div>
                            
                            <!-- บริการตามชิ้น -->
                            <div class="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all scale-hover">
                                <div class="aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-green-100 to-green-200">
                                    <div class="w-full h-full flex items-center justify-center">
                                        <div class="text-4xl">👕</div>
                                    </div>
                                </div>
                                <h3 class="text-xl font-semibold mb-3 text-foreground">บริการคิดตามชิ้น</h3>
                                <p class="text-muted-foreground mb-6">ราคาแยกตามประเภทเสื้อผ้าแต่ละชิ้นพร้อมการดูแลพิเศษ</p>
                                <div class="space-y-3 mb-6">
                                    <div class="flex justify-between items-center">
                                        <span>เสื้อเชิ้ต:</span>
                                        <span class="font-semibold text-primary">฿25</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span>กางเกงยีนส์:</span>
                                        <span class="font-semibold text-primary">฿35</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span>สูท:</span>
                                        <span class="font-semibold text-primary">฿120</span>
                                    </div>
                                </div>
                                <button class="piece-btn w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                                    เลือกรายการ
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Features Section -->
                <section class="py-20">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="text-center space-y-4 mb-16">
                            <h2 class="text-3xl font-bold text-foreground">ทำไมต้องเลือก CleanEase?</h2>
                            <p class="text-muted-foreground text-lg">บริการมืออาชีพที่คุณไว้วางใจ</p>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            ${this.features.map(feature => `
                                <div class="text-center space-y-4">
                                    <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                                        <span class="text-2xl">${feature.icon}</span>
                                    </div>
                                    <h4 class="font-semibold text-foreground">${feature.title}</h4>
                                    <p class="text-sm text-muted-foreground">${feature.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>
                
                <!-- Footer -->
                <footer class="bg-card border-t border-border py-12">
                    <div class="max-w-7xl mx-auto px-4">
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div class="space-y-4">
                                <div class="flex items-center space-x-2">
                                    <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                        <span class="text-primary-foreground font-bold">C</span>
                                    </div>
                                    <span class="font-bold text-foreground">CleanEase</span>
                                </div>
                                <p class="text-sm text-muted-foreground">
                                    บริการซักรีดครบครันที่คุณไว้วางใจ
                                </p>
                            </div>
                            
                            <div class="space-y-4">
                                <h5 class="font-semibold text-foreground">บริการ</h5>
                                <div class="space-y-2 text-sm text-muted-foreground">
                                    <p>แพ็กเกจรายเดือน</p>
                                    <p>บริการตามน้ำหนัก</p>
                                    <p>บริการตามชิ้น</p>
                                    <p>บริการด่วนพิเศษ</p>
                                </div>
                            </div>
                            
                            <div class="space-y-4">
                                <h5 class="font-semibold text-foreground">ติดต่อ</h5>
                                <div class="space-y-2 text-sm text-muted-foreground">
                                    <p>📞 02-xxx-xxxx</p>
                                    <p>📧 info@cleanease.com</p>
                                    <p>📍 กรุงเทพมหานคร</p>
                                </div>
                            </div>
                            
                            <div class="space-y-4">
                                <h5 class="font-semibold text-foreground">เวลาทำการ</h5>
                                <div class="space-y-2 text-sm text-muted-foreground">
                                    <p>จันทร์ - ศุกร์: 8:00 - 20:00</p>
                                    <p>เสาร์ - อาทิตย์: 9:00 - 18:00</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
                            <p>&copy; 2024 CleanEase. สงวนลิขสิทธิ์ทั้งหมด.</p>
                        </div>
                    </div>
                </footer>
            </div>
        `;
    }
    
    // ผูก event listeners
    attachEvents() {
        // Login button
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onLogin();
            });
        }
        
        // Register buttons
        const registerBtn = document.getElementById('register-btn');
        const heroRegisterBtn = document.getElementById('hero-register-btn');
        
        [registerBtn, heroRegisterBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.props.onRegister();
                });
            }
        });
        
        // Admin button
        const adminBtn = document.getElementById('admin-btn');
        if (adminBtn) {
            adminBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onAdminLogin();
            });
        }
        
        // Service buttons (สำหรับใช้ในอนาคต)
        const packageBtns = document.querySelectorAll('.package-btn');
        const weightBtns = document.querySelectorAll('.weight-btn');
        const pieceBtns = document.querySelectorAll('.piece-btn');
        
        [...packageBtns, ...weightBtns, ...pieceBtns].forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.props.onRegister(); // นำไปสมัครสมาชิกก่อน
            });
        });
        
        // View pricing button
        const viewPricingBtn = document.getElementById('view-pricing-btn');
        if (viewPricingBtn) {
            viewPricingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // Scroll to services section
                const servicesSection = document.querySelector('section:nth-of-type(2)');
                if (servicesSection) {
                    servicesSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
        
        console.log('🏠 LandingPage events attached');
        console.log('📦 Loaded packages:', this.packages.length);
        console.log('✨ Loaded features:', this.features.length);
    }
}