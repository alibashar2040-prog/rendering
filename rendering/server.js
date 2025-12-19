const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// خدمة الملفات الثابتة
app.use(express.static('.'));

// API endpoints
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        requestId: Math.random().toString(36).substr(2, 8),
        message: 'الخادم يعمل بشكل مثالي! 🌟',
        environment: process.env.NODE_ENV || 'development'
    });
});

app.get('/api/info', (req, res) => {
    res.json({
        service: 'Render Demo',
        version: '1.0.0',
        author: 'مطور الويب',
        features: ['نشر سريع', 'واجهة جذابة', 'API', 'تحديث حي'],
        deployedOn: 'Render.com',
        isFree: true,
        memoryUsage: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`
    });
});

// أي مسار آخر يعيد الملف الرئيسي
app.get('*', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(PORT, () => {
    console.log(`🚀 الخادم يعمل على http://localhost:${PORT}`);
    console.log(`📊 API متاح على http://localhost:${PORT}/api/health`);
});