const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    console.log('Request:', req.url);
    
    let filePath;
    
    // ルーティングの設定
    if (req.url === '/' || req.url === '/streaming') {
        filePath = path.join(__dirname, 'streaming-app.html');
    } else if (req.url === '/camera-test.html' || req.url === '/camera') {
        filePath = path.join(__dirname, 'camera-test.html');
    } else if (req.url === '/simple-webrtc.html' || req.url === '/webrtc') {
        filePath = path.join(__dirname, 'simple-webrtc.html');
    } else {
        // その他のファイル
        filePath = path.join(__dirname, req.url);
    }
    
    console.log('Serving:', filePath);
    
    // ファイル拡張子に基づくContent-Type
    const ext = path.extname(filePath);
    let contentType = 'text/html';
    
    if (ext === '.js') contentType = 'text/javascript';
    if (ext === '.css') contentType = 'text/css';
    if (ext === '.json') contentType = 'application/json';
    if (ext === '.png') contentType = 'image/png';
    if (ext === '.jpg') contentType = 'image/jpeg';
    if (ext === '.ico') contentType = 'image/x-icon';
    
    try {
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath);
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-cache'
            });
            res.end(content);
            console.log('✓ File served successfully');
        } else {
            console.log('✗ File not found:', filePath);
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(`
                <!DOCTYPE html>
                <html lang="ja">
                <head>
                    <meta charset="UTF-8">
                    <title>404 - Not Found</title>
                    <style>
                        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
                        .container { text-align: center; background: #f8f9fa; padding: 40px; border-radius: 10px; }
                        h1 { color: #dc3545; }
                        .links { margin: 30px 0; }
                        .links a { 
                            display: inline-block; margin: 10px; padding: 10px 20px; 
                            background: #007bff; color: white; text-decoration: none; 
                            border-radius: 5px; 
                        }
                        .links a:hover { background: #0056b3; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>404 - ページが見つかりません</h1>
                        <p>リクエスト: <code>${req.url}</code></p>
                        <p>ファイル: <code>${filePath}</code></p>
                        <div class="links">
                            <a href="/">🎥 メインアプリ</a>
                            <a href="/camera">📹 カメラテスト</a>
                            <a href="/webrtc">🔗 WebRTC実験</a>
                        </div>
                    </div>
                </body>
                </html>
            `);
        }
    } catch (error) {
        console.error('Error serving file:', error);
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end(`
            <!DOCTYPE html>
            <html lang="ja">
            <head>
                <meta charset="UTF-8">
                <title>500 - Server Error</title>
            </head>
            <body>
                <h2>500 - サーバーエラー</h2>
                <p>エラー: ${error.message}</p>
                <p><a href="/">ホームに戻る</a></p>
            </body>
            </html>
        `);
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 WebRTC Streaming App Server`);
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`🎥 Main App: http://localhost:${PORT}/`);
    console.log(`📹 Camera Test: http://localhost:${PORT}/camera`);
    console.log(`🔗 WebRTC Demo: http://localhost:${PORT}/webrtc`);
    console.log('');
    console.log('Available files:');
    try {
        const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));
        files.forEach(file => {
            console.log(`  - ${file}`);
        });
    } catch (error) {
        console.log('  No HTML files found');
    }
    console.log('');
    console.log('Press Ctrl+C to stop server');
});