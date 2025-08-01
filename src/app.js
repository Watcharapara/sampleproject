// Import components
import { LandingPage } from './components/LandingPage.js';
import { Login } from './components/Login.js';
import { Register } from './components/Register.js';
import { Dashboard } from './components/Dashboard.js';
import { AdminDashboard } from './components/AdminDashboard.js';
import { TopNavigation } from './components/TopNavigation.js';
import { showToast } from './utils/toast.js';

// State Management - จัดการสถานะของแอปพลิเคชัน
class AppState {
    constructor() {
        this.currentPage = 'landing'; // หน้าปัจจุบัน
        this.currentView = 'dashboard'; // view ปัจจุบันใน app
        this.isAuthenticated = false; // สถานะการล็อกอิน
        this.user = null; // ข้อมูลผู้ใช้
        this.listeners = []; // listeners สำหรับการเปลี่ยนแปลง state
    }
    
    // อัปเดต state และแจ้งเตือน listeners
    setState(newState) {
        Object.assign(this, newState);
        this.notifyListeners();
    }
    
    // เพิ่ม listener สำหรับการเปลี่ยนแปลง state
    subscribe(listener) {
        this.listeners.push(listener);
    }
    
    // แจ้งเตือก listeners ทั้งหมดเมื่อ state เปลี่ยน
    notifyListeners() {
        this.listeners.forEach(listener => listener(this));
    }
}

// สร้าง instance ของ AppState
const appState = new AppState();

// แอปพลิเคชันหลัก
class App {
    constructor() {
        this.state = appState;
        this.navigation = null;
        this.init();
    }
    
    // เริ่มต้นแอปพลิเคชัน
    init() {
        // Subscribe เพื่อฟัง state changes
        this.state.subscribe((state) => {
            this.render();
        });
        
        // เริ่มต้นการ render
        this.render();
        
        console.log('🚀 CleanEase App เริ่มต้นแล้ว');
    }
    
    // ฟังก์ชัน render หลัก
    render() {
        this.renderNavigation();
        this.renderContent();
    }
    
    // Render navigation
    renderNavigation() {
        const navElement = document.getElementById('navigation');
        
        // แสดง navigation เฉพาะเมื่อ authenticated
        if (this.state.isAuthenticated) {
            if (!this.navigation) {
                this.navigation = new TopNavigation(this.state, {
                    onNavigate: (view) => this.handleNavigation(view),
                    onLogout: () => this.handleLogout()
                });
            }
            navElement.innerHTML = this.navigation.render();
            this.navigation.attachEvents();
        } else {
            navElement.innerHTML = '';
        }
    }
    
    // Render main content
    renderContent() {
        const mainContent = document.getElementById('main-content');
        let content = '';
        
        switch (this.state.currentPage) {
            case 'landing':
                const landingPage = new LandingPage({
                    onLogin: () => this.navigateToPage('login'),
                    onRegister: () => this.navigateToPage('register'),
                    onAdminLogin: () => this.navigateToPage('admin-login')
                });
                content = landingPage.render();
                mainContent.innerHTML = content;
                landingPage.attachEvents();
                break;
                
            case 'login':
                const loginPage = new Login({
                    onLogin: (userData) => this.handleLogin(userData),
                    onSwitchToRegister: () => this.navigateToPage('register'),
                    onBackToLanding: () => this.navigateToPage('landing'),
                    isAdmin: this.state.currentPage === 'admin-login'
                });
                content = loginPage.render();
                mainContent.innerHTML = content;
                loginPage.attachEvents();
                break;
                
            case 'admin-login':
                const adminLoginPage = new Login({
                    onLogin: (userData) => this.handleAdminLogin(userData),
                    onSwitchToRegister: () => this.navigateToPage('register'),
                    onBackToLanding: () => this.navigateToPage('landing'),
                    isAdmin: true
                });
                content = adminLoginPage.render();
                mainContent.innerHTML = content;
                adminLoginPage.attachEvents();
                break;
                
            case 'register':
                const registerPage = new Register({
                    onRegister: (userData) => this.handleRegister(userData),
                    onSwitchToLogin: () => this.navigateToPage('login'),
                    onBackToLanding: () => this.navigateToPage('landing')
                });
                content = registerPage.render();
                mainContent.innerHTML = content;
                registerPage.attachEvents();
                break;
                
            case 'app':
                if (this.state.user?.role === 'admin') {
                    const adminDashboard = new AdminDashboard(this.state, {
                        onNavigate: (view) => this.handleNavigation(view)
                    });
                    content = adminDashboard.render();
                    mainContent.innerHTML = content;
                    adminDashboard.attachEvents();
                } else {
                    const dashboard = new Dashboard(this.state, {
                        onNavigate: (view) => this.handleNavigation(view)
                    });
                    content = dashboard.render();
                    mainContent.innerHTML = content;
                    dashboard.attachEvents();
                }
                break;
                
            default:
                content = '<div class="text-center p-8">หน้าไม่พบ</div>';
                mainContent.innerHTML = content;
        }
        
        // เพิ่ม fade-in animation
        mainContent.classList.add('fade-in');
        setTimeout(() => {
            mainContent.classList.remove('fade-in');
        }, 300);
    }
    
    // การจัดการการเข้าสู่ระบบ
    handleLogin(userData) {
        this.state.setState({
            user: { ...userData, role: 'customer' },
            isAuthenticated: true,
            currentPage: 'app',
            currentView: 'dashboard'
        });
        showToast('เข้าสู่ระบบสำเร็จ!', 'success');
        console.log('👤 ผู้ใช้เข้าสู่ระบบ:', userData);
    }
    
    // การจัดการการเข้าสู่ระบบแอดมิน
    handleAdminLogin(userData) {
        this.state.setState({
            user: { ...userData, role: 'admin' },
            isAuthenticated: true,
            currentPage: 'app',
            currentView: 'admin-dashboard'
        });
        showToast('ยินดีต้อนรับแอดมิน!', 'success');
        console.log('👨‍💼 แอดมินเข้าสู่ระบบ:', userData);
    }
    
    // การจัดการการสมัครสมาชิก
    handleRegister(userData) {
        this.state.setState({
            user: { ...userData, role: 'customer' },
            isAuthenticated: true,
            currentPage: 'app',
            currentView: 'dashboard'
        });
        showToast('สมัครสมาชิกสำเร็จ!', 'success');
        console.log('✅ สมัครสมาชิกใหม่:', userData);
    }
    
    // การจัดการการออกจากระบบ
    handleLogout() {
        this.state.setState({
            user: null,
            isAuthenticated: false,
            currentPage: 'landing',
            currentView: 'dashboard'
        });
        this.navigation = null;
        showToast('ออกจากระบบแล้ว', 'info');
        console.log('👋 ออกจากระบบ');
    }
    
    // การนำทางไปยังหน้าต่าง ๆ
    navigateToPage(page) {
        this.state.setState({ currentPage: page });
        console.log('🧭 นำทางไป:', page);
    }
    
    // การนำทางภายในแอป
    handleNavigation(view) {
        this.state.setState({ currentView: view });
        console.log('📍 เปลี่ยน view เป็น:', view);
    }
}

// เริ่มต้นแอปพลิเคชันเมื่อ DOM โหลดเสร็จ
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    
    // เพิ่มไว้ใน global scope สำหรับ debugging
    window.app = app;
    window.appState = appState;
});

// Export สำหรับใช้ในไฟล์อื่น
export { appState };