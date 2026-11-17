const http = require('http');

http.get('http://localhost:8090/', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('HTTP Status:', res.statusCode);
        console.log('Set-Cookie:', res.headers['set-cookie']);

        const aurPadheinCount = (data.match(/और पढ़ें/g) || []).length;
        const readMoreCount = (data.match(/Read more/g) || []).length;
        console.log("'और पढ़ें' occurrences:", aurPadheinCount);
        console.log("'Read more' occurrences:", readMoreCount);

        // Print sample card link
        const cardLinkIdx = data.indexOf('fa-arrow-right');
        if (cardLinkIdx !== -1) {
            console.log('Card Link snippet:');
            console.log(data.substring(cardLinkIdx - 60, cardLinkIdx + 60));
        }

        // Print switcher
        const swIdx = data.indexOf('headerLangSwitchBtn');
        if (swIdx !== -1) {
            console.log('Language switcher snippet:');
            console.log(data.substring(swIdx - 20, swIdx + 250));
        }

        // Print header titles
        const logoIdx = data.indexOf('logo-title-line1');
        if (logoIdx !== -1) {
            console.log('Logo snippet:');
            console.log(data.substring(logoIdx - 40, logoIdx + 120));
        }
    });
});
