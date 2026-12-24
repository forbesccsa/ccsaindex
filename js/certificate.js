const out = document.getElementById('certOut'), status = document.getElementById('certStatus'), save = document.getElementById('certPrint'), cert = document.getElementById('certificate');
const accessCodeInput = document.getElementById('accessCode');
const accessCodeHash = '2e02b07e7be9a8ee7b86ae2f466ed3c32ae714eca0aecad8dc5e61c0e47a0e2c';
const clean = s => s.trim().replace(/\s+/g, ' ');
let accessCodeVerified = false, verificationRequest = 0;
const reset = () => {
  verificationRequest += 1;
  accessCodeVerified = false;
  save.disabled = true;
  cert.hidden = true;
  out.textContent = 'Your Name';
  status.textContent = '';
};
const hashAccessCode = async code => {
  if (!window.crypto || !window.crypto.subtle) throw new Error('Web Crypto is unavailable.');
  const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
};
document.getElementById('certName').addEventListener('input', reset);
accessCodeInput.addEventListener('input', reset);
document.getElementById('certForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = clean(document.getElementById('certName').value);
  const accessCode = clean(accessCodeInput.value);
  reset();
  accessCodeInput.value = '';
  const request = verificationRequest;
  let submittedHash;
  try {
    submittedHash = await hashAccessCode(accessCode);
  } catch (error) {
    if (request !== verificationRequest) return;
    console.error('Could not verify the certificate access code.', error);
    status.textContent = 'Secure access-code verification is unavailable. Please email your president.';
    return;
  }
  if (request !== verificationRequest) return;
  if (submittedHash !== accessCodeHash) {
    status.textContent = 'Invalid access code. Please contact your president if you need help.';
    return;
  }
  accessCodeVerified = true;
  const list = CERTIFICATES.names;
  const match = list.length ? list.find(n => clean(n).toLowerCase() === name.toLowerCase()) : name;
  save.disabled = !match;
  cert.hidden = !match;
  out.textContent = match || 'Your Name';
  status.textContent = match ? 'Certificate ready.' : name ? 'Name not found. Please contact your admin.' : 'Please enter your name.';
});
save.addEventListener('click', () => {
  if (!accessCodeVerified || save.disabled) return;
  try {
    downloadCertificatePdf();
    status.textContent = 'Certificate PDF downloaded.';
  } catch (error) {
    console.error('Could not generate certificate PDF.', error);
    status.textContent = 'Could not generate the PDF. Please try again.';
  }
});

function downloadCertificatePdf() {
  const canvas = document.createElement('canvas'), context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable.');
  const width = canvas.width = 1754, height = canvas.height = 1240;
  const images = [...cert.querySelectorAll('img')];
  if (images.length < 2 || images.some(image => !image.complete || !image.naturalWidth)) {
    throw new Error('Certificate logos are not ready.');
  }

  context.fillStyle = '#fffefa';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#172b37';
  context.lineWidth = 22;
  context.strokeRect(25, 25, width - 50, height - 50);
  context.strokeStyle = '#e65b36';
  context.lineWidth = 5;
  context.strokeRect(55, 55, width - 110, height - 110);

  const drawContained = (image, x, y, boxWidth, boxHeight) => {
    const scale = Math.min(boxWidth / image.naturalWidth, boxHeight / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale, drawHeight = image.naturalHeight * scale;
    context.drawImage(image, x + (boxWidth - drawWidth) / 2, y + (boxHeight - drawHeight) / 2, drawWidth, drawHeight);
  };
  drawContained(images[0], 575, 130, 170, 170);
  drawContained(images[1], 785, 130, 390, 170);

  const centeredText = (text, y, size, color = '#172b37', weight = 'normal', maxWidth = 1500) => {
    context.fillStyle = color;
    context.font = `${weight} ${size}px Georgia, serif`;
    while (context.measureText(text).width > maxWidth && size > 20) {
      context.font = `${weight} ${--size}px Georgia, serif`;
    }
    context.textAlign = 'center';
    context.fillText(text, width / 2, y);
  };
  const wrapText = (text, maxWidth, font) => {
    context.font = font;
    const lines = [];
    let line = '';
    text.split(/\s+/).forEach(word => {
      const candidate = line ? `${line} ${word}` : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });
    if (line) lines.push(line);
    return lines;
  };

  centeredText('Forbes Cyber Crime and Security Awareness Club', 375, 34);
  centeredText('Certificate of Contribution', 500, 78, '#172b37', 'bold');
  centeredText('This is to certify that', 570, 32);
  const name = out.textContent;
  centeredText(name, 680, 76, '#e65b36', 'bold');
  const body = 'has contributed to Forbes CCSA at Forbes College, Chitwan. We sincerely appreciate the time, effort and team spirit given to building a safer and more aware digital community.';
  const bodyFont = '30px Georgia, serif';
  wrapText(body, 1330, bodyFont).forEach((line, index) => centeredText(line, 785 + index * 48, 30, '#172b37'));
  centeredText('Aware today. Secure tomorrow.', 940, 31, '#172b37', 'italic');

  const jpeg = atob(canvas.toDataURL('image/jpeg', 0.94).split(',')[1]);
  const draw = 'q 842 0 0 595 0 0 cm /I Do Q';
  const objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Kids[3 0 R]/Count 1>>',
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 595]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>',
    `<</Type/XObject/Subtype/Image/Width ${width}/Height ${height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>\nstream\n${jpeg}\nendstream`,
    `<</Length ${draw.length}>>\nstream\n${draw}\nendstream`
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((object, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xrefOffset}\n%%EOF`;
  const bytes = Uint8Array.from(pdf, character => character.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `Certificate-${name.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-') || 'participant'}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
