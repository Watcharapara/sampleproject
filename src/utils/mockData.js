// utils/mockData.js - Mock data สำหรับการทดสอบ

import { generateOrderId, generateTrackingId } from './helpers.js';

// Mock orders data
export function getMockOrders() {
    return [
        {
            id: 'ORD-2024-001',
            date: '2024-01-15',
            service: 'แพ็กเกจกลาง',
            status: 'completed',
            amount: 533.93,
            items: 25,
            pickupDate: '2024-01-16',
            deliveryDate: '2024-01-18',
            trackingId: 'TRK-2024-002'
        },
        {
            id: 'ORD-2024-002',
            date: '2024-01-20',
            service: 'บริการตามชิ้น',
            status: 'in-progress',
            amount: 280.00,
            items: 12,
            pickupDate: '2024-01-21',
            deliveryDate: '2024-01-23',
            trackingId: 'TRK-2024-001'
        },
        {
            id: 'ORD-2024-003',
            date: '2024-01-25',
            service: 'บริการตามน้ำหนัก',
            status: 'pending',
            amount: 150.00,
            items: 8,
            pickupDate: '2024-01-26',
            deliveryDate: '2024-01-28',
            trackingId: null
        },
        {
            id: 'ORD-2024-004',
            date: '2024-01-28',
            service: 'แพ็กเกจเล็ก',
            status: 'cancelled',
            amount: 320.65,
            items: 15,
            pickupDate: '2024-01-29',
            deliveryDate: '2024-01-31',
            trackingId: null
        }
    ];
}

// Mock tracking data
export function getMockTrackingData() {
    return {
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
}

// Mock admin statistics
export function getMockAdminStats() {
    return {
        revenue: {
            current: 125450,
            growth: 12.5,
            period: 'เดือนนี้'
        },
        orders: {
            current: 342,
            growth: 8.2,
            period: 'เดือนนี้'
        },
        customers: {
            current: 156,
            growth: 25.1,
            period: 'ลูกค้าใหม่'
        },
        satisfaction: {
            current: 96,
            growth: 2.1,
            period: 'ความพึงพอใจ'
        }
    };
}

// Mock recent activities
export function getMockRecentActivities() {
    return [
        {
            id: 1,
            type: 'new-order',
            title: 'คำสั่งซื้อใหม่ #ORD-2024-001',
            description: 'ลูกค้า: สมชาย ใจดี - แพ็กเกจกลาง',
            timestamp: '5 นาทีที่แล้ว',
            status: 'success'
        },
        {
            id: 2,
            type: 'order-completed',
            title: 'เสร็จสิ้นการซัก #ORD-2024-058',
            description: 'พร้อมส่งมอบให้ลูกค้า',
            timestamp: '15 นาทีที่แล้ว',
            status: 'info'
        },
        {
            id: 3,
            type: 'new-customer',
            title: 'ลูกค้าใหม่สมัครสมาชิก',
            description: 'สมหญิง รักสะอาด',
            timestamp: '1 ชั่วโมงที่แล้ว',
            status: 'success'
        },
        {
            id: 4,
            type: 'price-update',
            title: 'อัปเดตราคาบริการ',
            description: 'ปรับราคาแพ็กเกจตามชิ้น',
            timestamp: '2 ชั่วโมงที่แล้ว',
            status: 'warning'
        }
    ];
}

// Demo login credentials
export function getDemoCredentials() {
    return {
        customer: {
            email: 'demo@cleanease.com',
            password: 'password123',
            userData: {
                name: 'สมชาย ใจดี',
                email: 'demo@cleanease.com',
                telephone: '08-xxxx-xxxx',
                roomNumber: 'A-101'
            }
        },
        admin: {
            email: 'admin@cleanease.com',
            password: 'admin123',
            userData: {
                name: 'ผู้ดูแลระบบ',
                email: 'admin@cleanease.com',
                telephone: '02-xxx-xxxx',
                roomNumber: 'ADMIN'
            }
        }
    };
}

// Generate new order
export function createNewOrder(orderData) {
    return {
        id: generateOrderId(),
        date: new Date().toISOString().split('T')[0],
        service: orderData.service || 'บริการทั่วไป',
        status: 'pending',
        amount: orderData.amount || 0,
        items: orderData.items || 0,
        pickupDate: orderData.pickupDate,
        deliveryDate: orderData.deliveryDate,
        trackingId: null,
        customerInfo: orderData.customerInfo || {}
    };
}

// Generate new tracking
export function createNewTracking(orderId) {
    return {
        id: generateTrackingId(),
        orderId: orderId,
        status: 'pending',
        customerName: 'สมชาย ใจดี',
        phoneNumber: '08x-xxx-xxxx',
        address: 'ห้อง A-101, อาคาร ABC',
        pickupDate: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        timeline: [
            {
                status: 'order-confirmed',
                title: 'รับคำสั่งซื้อ',
                description: 'ได้รับคำสั่งซื้อและยืนยันแล้ว',
                timestamp: new Date().toISOString(),
                completed: true,
                current: true
            }
        ]
    };
}