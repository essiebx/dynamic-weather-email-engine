// api/weather-banner.js

export default async function handler(req, res) {
    // 1. Extract location query or fallback to a default (e.g., Nairobi)
    const location = req.query.location || 'Nairobi';
    
    // 2. In production, you would fetch real data from an API (like OpenWeatherMap)
    // For our clean demo ecosystem, we will mock conditions based on a query or randomizer
    const conditions = ['sunny', 'rainy', 'cloudy'];
    const weather = req.query.mockWeather || conditions[Math.floor(Math.random() * conditions.length)];

    // 3. Define production-ready SVG image streams to return directly to the inbox
    const images = {
        sunny: `
            <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200">
                <rect width="100%" height="100%" fill="#FFDE4D"/>
                <circle cx="500" cy="100" r="40" fill="#FFB200"/>
                <text x="40" y="90" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#333">It's beautiful &amp; sunny in ${location}!</text>
                <text x="40" y="130" font-family="Arial, sans-serif" font-size="18" fill="#555">Gear up for the heat wave. Use code SUN20 for 20% off apparel.</text>
            </svg>
        `,
        rainy: `
            <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200">
                <rect width="100%" height="100%" fill="#4A628A"/>
                <path d="M450,90 Q460,70 480,70 Q500,70 510,85 Q530,85 535,100 Q520,120 450,120 Z" fill="#DFF2EB"/>
                <text x="40" y="90" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#FFF">Staying dry in ${location}?</text>
                <text x="40" y="130" font-family="Arial, sans-serif" font-size="18" fill="#DDD">Don't get caught in the rain. Tap to shop weather-resistant layers.</text>
            </svg>
        `,
        cloudy: `
            <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200">
                <rect width="100%" height="100%" fill="#7FA1C3"/>
                <text x="40" y="90" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#FFF">Overcast skies over ${location}.</text>
                <text x="40" y="130" font-family="Arial, sans-serif" font-size="18" fill="#EEE">Perfect sweater weather. Check out our cozy mid-layers inside.</text>
            </svg>
        `
    };

    const selectedImage = images[weather] || images['sunny'];

    // 4. Set Headers to prevent email clients from caching, ensuring the image evaluates FRESH every single open
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    // Send image payload response
    return res.status(200).send(selectedImage.trim());
}