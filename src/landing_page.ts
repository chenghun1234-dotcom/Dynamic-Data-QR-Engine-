export const LandingPageHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Phygital Bridge 6.0: The world's first stateless, zero-latency dynamic QR engine. Personalize every scan at the Edge with Marketing 5.0 intelligence.">
    <meta name="keywords" content="Dynamic QR, Phygital, Marketing 5.0, Marketing 6.0, Cloudflare Workers, Stateless API">
    <title>Dynamic Data QR Engine | Phygital Bridge 6.0</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #00f2ff;
            --secondary: #7000ff;
            --bg: #050505;
            --card-bg: rgba(255, 255, 255, 0.05);
            --text: #ffffff;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Outfit', sans-serif;
        }

        body {
            background: var(--bg);
            color: var(--text);
            overflow-x: hidden;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
        }

        /* Hero Section */
        .hero {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            background: radial-gradient(circle at 50% 50%, rgba(112, 0, 255, 0.15) 0%, transparent 50%);
            position: relative;
        }

        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: url('https://www.transparenttextures.com/patterns/carbon-fibre.png');
            opacity: 0.1;
            pointer-events: none;
        }

        h1 {
            font-size: 5rem;
            font-weight: 800;
            background: linear-gradient(to right, var(--primary), var(--secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 1rem;
            letter-spacing: -2px;
        }

        .hero p {
            font-size: 1.5rem;
            color: #aaa;
            max-width: 700px;
            margin-bottom: 3rem;
        }

        .btn {
            padding: 1rem 2.5rem;
            font-size: 1.1rem;
            font-weight: 600;
            text-decoration: none;
            border-radius: 50px;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .btn-primary {
            background: linear-gradient(45deg, var(--primary), var(--secondary));
            color: white;
            box-shadow: 0 10px 30px rgba(0, 242, 255, 0.3);
        }

        .btn-primary:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 242, 255, 0.5);
        }

        /* Features Section */
        .features {
            padding: 100px 0;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .feature-card {
            background: var(--card-bg);
            padding: 3rem;
            border-radius: 24px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            transition: transform 0.3s ease;
        }

        .feature-card:hover {
            transform: translateY(-10px);
            border-color: var(--primary);
        }

        .feature-card h3 {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            color: var(--primary);
        }

        .feature-card p {
            color: #ccc;
        }

        /* Interactive Demo */
        .demo-section {
            padding: 100px 0;
            text-align: center;
        }

        .demo-container {
            background: var(--card-bg);
            padding: 4rem;
            border-radius: 32px;
            max-width: 800px;
            margin: 0 auto;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        input {
            width: 100%;
            padding: 1.2rem;
            background: rgba(0,0,0,0.3);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 12px;
            color: white;
            font-size: 1rem;
            margin-bottom: 1.5rem;
        }

        #qr-result {
            margin-top: 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        #qr-result svg {
            width: 250px;
            height: 250px;
            padding: 15px;
            background: white;
            border-radius: 12px;
        }

        footer {
            padding: 50px 0;
            text-align: center;
            color: #555;
            border-top: 1px solid rgba(255,255,255,0.05);
        }

        .badge {
            display: inline-block;
            padding: 0.5rem 1rem;
            background: rgba(112, 0, 255, 0.2);
            color: var(--secondary);
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.8rem;
            margin-bottom: 1rem;
            border: 1px solid var(--secondary);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
        }

        /* Micro-animations */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease-out;
        }

        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    </style>
</head>
<body>
    <section class="hero">
        <div class="container">
            <span class="badge">MARKETING 6.0 READY</span>
            <h1>Phygital Bridge</h1>
            <p>The world's first stateless, zero-latency dynamic QR engine. Personalize every scan at the Edge with Cloudflare Workers.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <a href="#demo" class="btn btn-primary">Try the API</a>
                <a href="#" class="btn" style="border: 1px solid white;">Documentation</a>
            </div>
        </div>
    </section>

    <div class="container">
        <section class="features reveal">
            <div class="feature-card">
                <h3>Marketing 5.0</h3>
                <p>Auto-detect language, time, and device. Deliver content that feels human and personalized in real-time.</p>
            </div>
            <div class="feature-card">
                <h3>Phygital 6.0</h3>
                <p>Built-in support for AR markers and real-time inventory schemas. Connect physical space to digital intelligence.</p>
            </div>
            <div class="feature-card">
                <h3>Zero Storage</h3>
                <p>Stateless architecture means zero database costs, 100% privacy, and infinite scalability.</p>
            </div>
        </section>

        <section id="demo" class="demo-section reveal">
            <div class="demo-container">
                <h2 style="font-size: 2.5rem; margin-bottom: 2rem;">Live Demo</h2>
                <input type="text" id="target-url" placeholder="Enter Destination URL (e.g., https://example.com)" value="https://google.com">
                <input type="text" id="payload" placeholder="Custom Payload (JSON, e.g., {'store':'A1'})" value='{"promo":"WELCOME2026"}'>
                <button onclick="generateQR()" class="btn btn-primary" style="width: 100%; cursor: pointer; border: none;">Generate Dynamic QR</button>
                
                <div id="qr-result" style="display: none;">
                    <div id="svg-container"></div>
                    <p style="margin-top: 1rem; color: var(--primary);">Bridge URL Active</p>
                    <small id="bridge-link" style="color: #666;"></small>
                </div>
            </div>
        </section>
    </div>

    <footer>
        <p>&copy; 2026 Phygital Bridge Engine. Built on Cloudflare Workers.</p>
    </footer>

    <script>
        // Reveal animation on scroll
        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                var elementVisible = 150;
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add("active");
                }
            }
        }
        window.addEventListener("scroll", reveal);
        window.onload = reveal;

        async function generateQR() {
            const url = document.getElementById('target-url').value;
            const payload = document.getElementById('payload').value;
            const resultDiv = document.getElementById('qr-result');
            const svgContainer = document.getElementById('svg-container');
            const bridgeLink = document.getElementById('bridge-link');
            const btn = document.querySelector('.demo-container button');

            try {
                btn.innerText = 'Generating...';
                btn.disabled = true;
                
                const encodedPayload = encodeURIComponent(payload);
                const response = await fetch(\`/generate?url=\${encodeURIComponent(url)}&payload=\${encodedPayload}\`);
                const data = await response.json();

                if (data.qr_svg) {
                    svgContainer.innerHTML = data.qr_svg;
                    bridgeLink.innerText = data.bridge_url;
                    resultDiv.style.display = 'flex';
                    resultDiv.scrollIntoView({ behavior: 'smooth' });
                }
            } catch (e) {
                alert('Generation failed. Check the API console.');
            } finally {
                btn.innerText = 'Generate Dynamic QR';
                btn.disabled = false;
            }
        }
    </script>
</body>
</html>
`;
