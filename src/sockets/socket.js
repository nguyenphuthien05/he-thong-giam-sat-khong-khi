const supabase = require('../config/supabase');
module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('Có thiết bị kết nối:', socket.id);
        
        socket.on('sensor_data', async (data) => {
            console.log('Nhận dữ liệu cảm biến:', data);
            const temp = data.temp;
            const hum = data.hum;
            const gas = data.gas || 0;

            const { data: insertedData, error } = await supabase
                .from('air_quality')
                .insert([{ temperature: temp, humidity: hum, gas: gas }])
                .select();

            if (error) {
                console.error('Lỗi lưu Cloud:', error.message);
                return;
            }

            let newId = 'N/A';
            if (insertedData && insertedData.length > 0) {
                newId = insertedData[0].id;
            }

            io.emit('update_web', { 
                id: newId, 
                temp: temp, 
                hum: hum, 
                gas: gas, 
                time: new Date().toLocaleTimeString() 
            });
        });

        socket.on('disconnect', () => {
            console.log('Ngắt kết nối:', socket.id);
        });
    });
};