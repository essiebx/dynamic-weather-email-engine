// public/dashboard.js

document.addEventListener("DOMContentLoaded", () => {
    const locationInput = document.getElementById("location-input");
    const weatherRadios = document.querySelectorAll('input[name="weather-toggle"]');
    const logUrl = document.getElementById("log-url");
    const sandboxWrapper = document.getElementById("email-sandbox-wrapper");

    function renderDynamicEmail() {
        const locationValue = encodeURIComponent(locationInput.value || "Nairobi");
        let selectedWeather = "sunny";

        // Find currently checked mock contextual weather radio variable state
        weatherRadios.forEach(radio => {
            if (radio.checked) selectedWeather = radio.value;
        });

        // Compute local or deployed relative serverless query architecture path routing signature
        // When running locally, it loops seamlessly to our Vercel API structure endpoint
        const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        const baseApiUrl = isLocal ? "/api/weather-banner" : window.location.origin + "/api/weather-banner";
        const completeImageUrl = `${baseApiUrl}?location=${locationValue}&mockWeather=${selectedWeather}`;

        // Output configuration trace log to simulation block console panel
        logUrl.textContent = completeImageUrl;

        // Structured inner HTML block recreating the lifecycle email wrapper block inside dashboard
        sandboxWrapper.innerHTML = `
            <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#f1f3f5; font-family:Helvetica, Arial, sans-serif;">
                <tr>
                    <td align="center">
                        <table width="100%" max-width="600" style="background-color:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.03); max-width:600px; width:100%;" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                                <td>
                                    <img src="${completeImageUrl}" alt="Dynamic Context Content Element" width="600" style="display:block; border:0; width:100%; max-width:600px; height:auto;" />
                                </td>
                            </tr>
                            <tr>
                                <td style="padding: 30px; color:#333333; font-size:16px; line-height:24px;">
                                    <h3 style="margin:0 0 10px 0; color:#111; font-size:18px;">Tailored to Your Environment</h3>
                                    <p style="margin:0 0 20px 0; color:#666; font-size:14px;">
                                        Our automated shipping algorithms check real-time meteorological conditions at the exact millisecond you open your morning bulletin to optimize stock suggestions.
                                    </p>
                                    <p style="margin:0; font-weight:bold; color:#4A628A; font-size:14px;">
                                        📍 Geo-targeted tracking point: ${locationInput.value || "Nairobi"}
                                    </p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        `;
    }

    // Bind interaction event monitoring streams
    locationInput.addEventListener("input", renderDynamicEmail);
    weatherRadios.forEach(radio => {
        radio.addEventListener("change", renderDynamicEmail);
    });

    // Execute first initial evaluation cycle render payload immediately on module boot initialization
    renderDynamicEmail();
});