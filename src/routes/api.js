const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase'); 

router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    console.log("Yêu cầu đăng ký mới:", username);

    const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('username', username);

    if (existingUser && existingUser.length > 0) {
        return res.status(400).json({ success: false, message: 'Tên đăng nhập đã tồn tại!' });
    }

    const { data, error } = await supabase
        .from('users')
        .insert([{ username: username, password: password, role: 'user' }]);

    if (error) {
        console.error("Lỗi Supabase Register:", error.message);
        return res.status(500).json({ success: false, message: 'Lỗi hệ thống khi lưu User!' });
    }

    res.json({ success: true, message: 'Đăng ký thành công!' });
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    console.log("Yêu cầu đăng nhập:", username);

    const { data: users, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', username)
        .eq('password', password);

    if (error || !users || users.length === 0) {
        return res.status(401).json({ success: false, message: 'Sai tài khoản hoặc mật khẩu!' });
    }

    const user = users[0];
    res.json({ 
        success: true, 
        message: 'Đăng nhập thành công!',
        user: { id: user.id, username: user.username, role: user.role }
    });
});

router.get('/history', async (req, res) => {
    const { data, error } = await supabase
        .from('air_quality')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(15); 

    if (error) {
        console.error('Lỗi lấy lịch sử:', error.message);
        return res.status(500).json([]);
    }
    res.json(data);
});

module.exports = router;