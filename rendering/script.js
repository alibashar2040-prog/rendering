// تحديث الوقت الحالي
function updateTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-SA');
    const dateStr = now.toLocaleDateString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    document.getElementById('currentTime').textContent = timeStr;
    document.getElementById('currentDate').textContent = dateStr;
    
    // تحديث الوقت المنقضي
    if (!window.startTime) window.startTime = Date.now();
    const uptimeSeconds = Math.floor((Date.now() - window.startTime) / 1000);
    document.getElementById('uptime').textContent = `${uptimeSeconds} ثانية`;
}

// توليد معرف طلب عشوائي
function generateRequestId() {
    const chars = '0123456789abcdef';
    let id = '';
    for (let i = 0; i < 8; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    document.getElementById('requestId').textContent = id;
}

// جلب البيانات من API
async function fetchData() {
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        
        // تحديث واجهة البيانات
        document.getElementById('requestId').textContent = data.requestId || generateRequestId();
        document.getElementById('uptime').textContent = `${Math.floor(data.uptime || 0)} ثانية`;
        
        showNotification('✅ تم تحديث البيانات بنجاح!', 'success');
    } catch (error) {
        showNotification('❌ فشل في جلب البيانات', 'error');
        console.error('Error:', error);
    }
}

// اختبار API
async function testAPI(endpoint) {
    const responseBox = document.getElementById('apiResponse');
    
    try {
        const response = await fetch(`/api/${endpoint}`);
        const data = await response.json();
        
        // تنسيق JSON مع ألوان
        responseBox.innerHTML = `<code class="json">${JSON.stringify(data, null, 2)}</code>`;
        responseBox.style.color = '#0ca678';
        
        // إضافة بعض التنسيق للـ JSON
        const style = document.createElement('style');
        style.textContent = `
            .json { color: #abb2bf; }
            .json .key { color: #61afef; }
            .json .string { color: #98c379; }
            .json .number { color: #d19a66; }
            .json .boolean { color: #56b6c2; }
        `;
        document.head.appendChild(style);
        
        showNotification(`✅ تم استدعاء ${endpoint} بنجاح`, 'success');
    } catch (error) {
        responseBox.textContent = `{ "error": "فشل الاتصال بالخادم", "message": "${error.message}" }`;
        responseBox.style.color = '#f5576c';
        showNotification('❌ فشل الاتصال بالخادم', 'error');
    }
}

// إظهار الإشعارات
function showNotification(message = 'مرحبًا! هذا إشعار تجريبي', type = 'info') {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notificationText');
    
    // ألوان حسب النوع
    const colors = {
        success: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
        error: 'linear-gradient(135deg, #f44336, #c62828)',
        info: 'linear-gradient(135deg, #2196F3, #1565C0)'
    };
    
    notification.style.background = colors[type] || colors.info;
    text.textContent = message;
    notification.classList.add('show');
    
    // إخفاء تلقائي بعد 3 ثوانٍ
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function hideNotification() {
    document.getElementById('notification').classList.remove('show');
}

// تغيير السمة (الألوان)
function changeTheme() {
    const themes = [
        { primary: '#667eea', secondary: '#764ba2', accent: '#f093fb' },
        { primary: '#4facfe', secondary: '#00f2fe', accent: '#f093fb' },
        { primary: '#f093fb', secondary: '#f5576c', accent: '#667eea' },
        { primary: '#43e97b', secondary: '#38f9d7', accent: '#4facfe' }
    ];
    
    const theme = themes[Math.floor(Math.random() * themes.length)];
    document.documentElement.style.setProperty('--primary', theme.primary);
    document.documentElement.style.setProperty('--secondary', theme.secondary);
    document.documentElement.style.setProperty('--accent', theme.accent);
    
    showNotification('🎨 تم تغيير الألوان!', 'success');
}

// تنفيذ عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    generateRequestId();
    
    // تحديث الوقت كل ثانية
    setInterval(updateTime, 1000);
    
    // مؤقت النشر (عد تنازلي من 5 دقائق)
    let minutes = 5;
    const timerElement = document.getElementById('deployTimer');
    setInterval(() => {
        minutes = Math.max(0, minutes - 0.0167); // تنقص كل ثانية
        timerElement.textContent = `⏱️ الوقت المقدر: ${Math.ceil(minutes)} دقائق`;
    }, 1000);
    
    // إضافة تأثيرات عند التمرير
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.5s ease';
        observer.observe(section);
    });
    
    // منع السلوك الافتراضي للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});