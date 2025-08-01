// components/TopNavigation.js - แถบนำทางด้านบน

export class TopNavigation {
    constructor(state, props) {
        this.state = state;
        this.props = props;
    }

    render() {
        const { user, currentView } = this.state;
        const isAdmin = user?.role === 'admin';

        // เมนูสำหรับลูกค้า
        const customerMenus = [
            { id: 'dashboard', label: 'หน้าหลัก', icon: '🏠' },
            { id: 'booking', label: 'จองบริการ', icon: '📅' },
            { id: 'orders', label: 'คำสั่งซื้อ', icon: '📋' },
            { id: 'pickup-tracking', label: 'ติดตามการรับผ้า', icon: '🚚' },
            { id: 'pricing', label: 'ราคาบริการ', icon: '💰' },
            { id: 'profile', label: 'โปรไฟล์', icon: '👤' }
        ];

        // เมนูสำหรับแอดมิน
        const adminMenus = [
            { id: 'admin-dashboard', label: 'แดชบอร์ด', icon: '📊' },
            { id: 'admin-services', label: 'จัดการบริการ', icon: '⚙️' },
            { id: 'admin-orders', label: 'จัดการคำสั่งซื้อ', icon: '📋' },
            { id: 'admin-customers', label: 'จัดการลูกค้า', icon: '👥' },
            { id: 'admin-reports', label: 'รายงาน', icon: '📈' }
        ];

        const menus = isAdmin ? adminMenus : customerMenus;

        return `
            <div class="bg-card border-b border-border">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex justify-between items-center h-16">
                        <!-- Logo -->
                        <div class="flex items-center space-x-3">
                            <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span class="text-primary-foreground font-bold">C</span>
                            </div>
                            <span class="font-bold text-foreground">CleanEase</span>
                            ${isAdmin ? '<span class="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full ml-2">Admin</span>' : ''}
                        </div>

                        <!-- Desktop Navigation -->
                        <nav class="hidden md:flex items-center space-x-1">
                            ${menus.map(menu => `
                                <button 
                                    data-menu="${menu.id}"
                                    class="nav-item px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        currentView === menu.id 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                    }"
                                >
                                    <span class="mr-1">${menu.icon}</span>
                                    ${menu.label}
                                </button>
                            `).join('')}
                        </nav>
                        
                        <!-- User Menu -->
                        <div class="relative">
                            <button id="user-menu-btn" class="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                                <div class="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span class="text-primary font-medium">${user?.name?.charAt(0) || 'U'}</span>
                                </div>
                                <span class="hidden md:block">${user?.name?.split(' ')[0] || 'ผู้ใช้'}</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </button>
                            
                            <!-- Dropdown Menu -->
                            <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
                                <div class="px-4 py-2 border-b border-border">
                                    <p class="text-sm font-medium text-foreground">${user?.name || 'ผู้ใช้'}</p>
                                    <p class="text-xs text-muted-foreground">${user?.email || ''}</p>
                                </div>
                                ${!isAdmin ? `
                                    <button data-menu="profile" class="dropdown-item w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors">
                                        👤 โปรไฟล์
                                    </button>
                                ` : ''}
                                <button id="logout-btn" class="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors">
                                    🚪 ออกจากระบบ
                                </button>
                            </div>
                        </div>
                        
                        <!-- Mobile Menu Button -->
                        <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <!-- Mobile Navigation -->
                    <div id="mobile-menu" class="hidden md:hidden border-t border-border py-2">
                        ${menus.map(menu => `
                            <button 
                                data-menu="${menu.id}"
                                class="mobile-nav-item w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                                    currentView === menu.id 
                                        ? 'bg-primary text-primary-foreground' 
                                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                                }"
                            >
                                <span class="mr-2">${menu.icon}</span>
                                ${menu.label}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    attachEvents() {
        // Navigation items
        const navItems = document.querySelectorAll('.nav-item, .mobile-nav-item, .dropdown-item[data-menu]');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const menu = item.getAttribute('data-menu');
                if (menu && this.props.onNavigate) {
                    this.props.onNavigate(menu);
                }
            });
        });
        
        // User menu dropdown
        const userMenuBtn = document.getElementById('user-menu-btn');
        const userDropdown = document.getElementById('user-dropdown');
        
        if (userMenuBtn && userDropdown) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle('hidden');
            });
            
            // ปิด dropdown เมื่อคลิกที่อื่น
            document.addEventListener('click', (e) => {
                if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                    userDropdown.classList.add('hidden');
                }
            });
        }
        
        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (confirm('คุณต้องการออกจากระบบหรือไม่?')) {
                    this.props.onLogout();
                }
            });
        }
        
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                mobileMenu.classList.toggle('hidden');
            });
        }
        
        console.log('🧭 TopNavigation events attached');
    }
}