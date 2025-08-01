// utils/constants.js - ค่าคงที่สำหรับแอปพลิเคชัน

// Service packages
export const MONTHLY_PACKAGES = [
    {
        id: 'small',
        name: 'แพ็กเกจเล็ก',
        price: 299,
        items: '15 ชิ้น/เดือน',
        description: 'เหมาะสำหรับคนเดียว',
        features: ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบพื้นฐาน']
    },
    {
        id: 'medium',
        name: 'แพ็กเกจกลาง',
        price: 499,
        items: '25 ชิ้น/เดือน',
        description: 'เหมาะสำหรับคู่รัก',
        features: ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบขั้นสูง', 'ใส่ปรับผ้านุ่ม'],
        popular: true
    },
    {
        id: 'large',
        name: 'แพ็กเกจใหญ่',
        price: 799,
        items: '40 ชิ้น/เดือน',
        description: 'เหมาะสำหรับครอบครัว',
        features: ['รับ-ส่งฟรี', 'บริการซักและพับ', 'ใช้เวลา 24-48 ชั่วโมง', 'กำจัดคราบพรีเมียม', 'ใส่ปรับผ้านุ่ม', 'บริการด่วนพิเศษ']
    }
];

// Weight-based pricing
export const WEIGHT_OPTIONS = [
    { weight: 1, price: 80 },
    { weight: 2, price: 150 },
    { weight: 3, price: 210 },
    { weight: 4, price: 270 },
    { weight: 5, price: 320 }
];

// Per-piece pricing
export const PIECE_PRICING = {
    shirt: 25,
    tshirt: 20,
    jeans: 35,
    dress: 45,
    suit: 120,
    bedsheet: 40,
    towel: 15,
    jacket: 60
};

export const ITEM_TYPES = [
    { id: 'shirt', name: 'เสื้อเชิ้ต', price: 25 },
    { id: 'tshirt', name: 'เสื้อยืด', price: 20 },
    { id: 'jeans', name: 'กางเกงยีนส์', price: 35 },
    { id: 'dress', name: 'ชุดเดรส', price: 45 },
    { id: 'suit', name: 'สูท', price: 120 },
    { id: 'bedsheet', name: 'ผ้าปูที่นอน', price: 40 },
    { id: 'towel', name: 'ผ้าเช็ดตัว', price: 15 },
    { id: 'jacket', name: 'เสื้อแจ็คเก็ต', price: 60 }
];

// Order statuses
export const ORDER_STATUSES = {
    'pending': { text: 'รอดำเนินการ', class: 'bg-yellow-100 text-yellow-800' },
    'in-progress': { text: 'กำลังดำเนินการ', class: 'bg-blue-100 text-blue-800' },
    'completed': { text: 'เสร็จสิ้น', class: 'bg-green-100 text-green-800' },
    'cancelled': { text: 'ยกเลิก', class: 'bg-red-100 text-red-800' }
};

// Tracking statuses
export const TRACKING_STATUSES = {
    'pending': { text: 'รอดำเนินการ', class: 'bg-yellow-100 text-yellow-800' },
    'in-transit': { text: 'กำลังจัดส่ง', class: 'bg-blue-100 text-blue-800' },
    'delivered': { text: 'ส่งมอบแล้ว', class: 'bg-green-100 text-green-800' },
    'cancelled': { text: 'ยกเลิก', class: 'bg-red-100 text-red-800' }
};

// Timeline steps for tracking
export const TIMELINE_STEPS = [
    { key: 'order-confirmed', label: 'รับคำสั่งซื้อ' },
    { key: 'pickup-scheduled', label: 'นัดหมายรับผ้า' },
    { key: 'picked-up', label: 'รับผ้าแล้ว' },
    { key: 'washing', label: 'กำลังซัก' },
    { key: 'quality-check', label: 'ตรวจสอบคุณภาพ' },
    { key: 'out-for-delivery', label: 'กำลังจัดส่ง' },
    { key: 'delivered', label: 'ส่งมอบแล้ว' }
];

// Payment methods
export const PAYMENT_METHODS = {
    'credit-card': { text: 'บัตรเครดิต/เดบิต', icon: '💳', description: 'Visa, Mastercard, JCB' },
    'promptpay': { text: 'PromptPay', icon: '📱', description: 'สแกน QR Code' }
};

// Time slots for pickup
export const TIME_SLOTS = [
    '09:00-12:00',
    '12:00-15:00', 
    '15:00-18:00',
    '18:00-21:00'
];

// Service features
export const FEATURES = [
    {
        icon: '🚚',
        title: 'รับ-ส่งฟรี',
        description: 'บริการถึงบ้านที่สะดวกโดยไม่คิดค่าใช้จ่ายเพิ่มเติม'
    },
    {
        icon: '🌿',
        title: 'เป็นมิตรกับสิ่งแวดล้อม',
        description: 'ใช้ผลิตภัณฑ์ทำความสะอาดที่ปลอดภัยต่อสิ่งแวดล้อม'
    },
    {
        icon: '⚡',
        title: 'ทำงานเร็ว',
        description: 'รับประกันการส่งมอบภายใน 24-48 ชั่วโมง'
    },
    {
        icon: '⭐',
        title: 'การดูแลระดับมืออาชีพ',
        description: 'ผู้เชี่ยวชาญด้านการขจัดคราบและดูแลผ้า'
    }
];