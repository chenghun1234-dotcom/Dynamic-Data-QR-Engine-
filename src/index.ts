import { AutoRouter, IRequest } from 'itty-router';
import qrcode from 'qrcode-generator';
import { LandingPageHTML } from './landing_page';

const router = AutoRouter();

/**
 * Utility: URL-safe Base64 Encoding
 */
const encodeData = (data: any): string => {
    const str = JSON.stringify(data);
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

/**
 * Utility: URL-safe Base64 Decoding
 */
const decodeData = (encoded: string): any => {
    try {
        let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) base64 += '=';
        return JSON.parse(atob(base64));
    } catch (e) {
        return null;
    }
};

/**
 * GET /generate
 */
router.get('/generate', (request: IRequest) => {
    const { url, payload, color = '#000000', size = '8' } = request.query;

    if (!url) {
        return Response.json({ error: 'Missing base URL' }, { status: 400 });
    }

    // 1. Prepare Stateless Payload
    const data = {
        u: url,
        p: payload ? JSON.parse(decodeURIComponent(payload as string)) : {}
    };

    const encoded = encodeData(data);
    
    // 2. Create Bridge URL
    const bridgeUrl = new URL(request.url);
    const bridgeLink = `${bridgeUrl.origin}/s?d=${encoded}`;

    // 3. Generate QR SVG
    const qr = qrcode(0, 'H');
    qr.addData(bridgeLink);
    qr.make();

    const svg = qr.createSvgTag({
        cellSize: parseInt(size as string),
        margin: 2,
        scalable: true
    });

    // 4. Return Phygital Metadata
    return Response.json({
        qr_svg: svg,
        bridge_url: bridgeLink,
        metadata: {
            engine: "Phygital Bridge 6.0 (Stateless)",
            encoding: "Base64URL",
            privacy: "Zero-Storage Strategy Active"
        }
    });
});

/**
 * GET /s (The Bridge)
 */
router.get('/s', (request: IRequest) => {
    const { d } = request.query;
    if (!d) return new Response('Invalid QR Link', { status: 400 });

    const data = decodeData(d as string);
    if (!data || !data.u) return new Response('Invalid Data Payload', { status: 400 });

    // --- Marketing 5.0: Context Analysis ---
    const headers = request.headers;
    const acceptLang = headers.get('accept-language') || '';
    const detectedLang = acceptLang.startsWith('ko') ? 'ko' : 'en';
    
    const now = new Date();
    const hour = now.getUTCHours() + 9; // Simple KST offset for demo
    const timeOfDay = hour >= 6 && hour < 12 ? 'morning' : hour >= 12 && hour < 18 ? 'afternoon' : 'evening';

    // --- Marketing 6.0: Spatial Integration ---
    const targetUrl = new URL(data.u);
    targetUrl.searchParams.set('lang', detectedLang);
    targetUrl.searchParams.set('time', timeOfDay);
    targetUrl.searchParams.set('phygital_v', '6.0');
    
    if (data.p) {
        Object.keys(data.p).forEach(key => {
            targetUrl.searchParams.set(key, typeof data.p[key] === 'object' ? JSON.stringify(data.p[key]) : data.p[key]);
        });
    }

    return Response.redirect(targetUrl.toString(), 302);
});

router.get('/', () => {
    return new Response(LandingPageHTML, { headers: { 'content-type': 'text/html' } });
});

export default {
    fetch: router.fetch
};
