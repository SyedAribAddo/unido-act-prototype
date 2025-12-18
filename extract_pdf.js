const fs = require('fs');
const pdf = require('pdf-parse');

const pdfPath = 'Resources/01 - ToR - Website and Knowledge Platform.pdf';

if (!fs.existsSync(pdfPath)) {
    console.error(`File not found: ${pdfPath}`);
    process.exit(1);
}

let dataBuffer = fs.readFileSync(pdfPath);

pdf(dataBuffer).then(function (data) {
    fs.writeFileSync('extracted_text.txt', data.text);
    console.log('Text extracted to extracted_text.txt');
}).catch(function (error) {
    console.error('Error extracting text:', error);
});
