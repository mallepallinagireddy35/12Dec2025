const fs = require('fs');
let content = fs.readFileSync('src/main/resources/templates/CardsDesigner.html', 'utf8');

const target1 = "cardsEnHtml.push(buildPreviewCardHtml(tEn || 'Card Title', dEn, link, img, border, colors));\r\n        // HI Card\r\n        cardsHiHtml.push(buildPreviewCardHtml(tHi || 'कार्ड शीर्षक', dHi, link, img, border, colors));";
const repl1 = "cardsEnHtml.push(buildPreviewCardHtml(tEn || 'Card Title', dEn, link, img, border, colors, false));\r\n        // HI Card\r\n        cardsHiHtml.push(buildPreviewCardHtml(tHi || 'कार्ड शीर्षक', dHi, link, img, border, colors, true));";

if (!content.includes(target1)) {
    console.error('Target 1 not found');
    process.exit(1);
}
content = content.replace(target1, repl1);

const target2 = "function buildPreviewCardHtml(title, desc, link, image, border, colors) {\r\n    const colorOn = colors && colors.enabled;\r\n    const textColor = colorOn ? colors.text : '';\r\n    const titleColor = colorOn ? textColor : '#162f6a';\r\n    const linkColor = colorOn ? textColor : '#214aab';";
const repl2 = "function buildPreviewCardHtml(title, desc, link, image, border, colors, isHindi) {\r\n    const colorOn = colors && colors.enabled;\r\n    const textColor = colorOn ? colors.text : '';\r\n    const titleColor = colorOn ? textColor : '#162f6a';\r\n    const linkColor = colorOn ? textColor : '#214aab';\r\n    const readMoreText = isHindi ? 'और पढ़ें' : 'Read more';";

if (!content.includes(target2)) {
    console.error('Target 2 not found');
    process.exit(1);
}
content = content.replace(target2, repl2);

const target3 = "linkTag = `<a href=\"${escapeHtml(link)}\" class=\"preview-card-link\"${colorOn ? ` style=\"color: ${linkColor};\"` : ''}>Read more <i class=\"fa-solid fa-arrow-right ms-1\"></i></a>`;";
const repl3 = "linkTag = `<a href=\"${escapeHtml(link)}\" class=\"preview-card-link\"${colorOn ? ` style=\"color: ${linkColor};\"` : ''}>${readMoreText} <i class=\"fa-solid fa-arrow-right ms-1\"></i></a>`;";

if (!content.includes(target3)) {
    console.error('Target 3 not found');
    process.exit(1);
}
content = content.replace(target3, repl3);

fs.writeFileSync('src/main/resources/templates/CardsDesigner.html', content, 'utf8');
console.log('Successfully updated CardsDesigner.html');
