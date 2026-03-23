-- 1. Tạo bảng 'users' để lưu thông tin đăng nhập
CREATE TABLE IF NOT EXISTS public.users (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    username text UNIQUE NOT NULL,
    password text NOT NULL,
    role text DEFAULT 'user',
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Tạo bảng 'air_quality' để lưu lịch sử cảm biến từ ESP32
CREATE TABLE IF NOT EXISTS public.air_quality (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    temperature numeric NOT NULL,
    humidity numeric NOT NULL,
    gas numeric NOT NULL,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Tắt RLS (Row Level Security) tạm thời để API Node.js có thể thêm/đọc dữ liệu dễ dàng trong lúc làm đồ án
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.air_quality DISABLE ROW LEVEL SECURITY;