const qrCanvas = document.getElementById('qr');
const output = document.getElementById('output');
const mobileURL = `${location.origin}/mobile.html`;

QRCode.toCanvas(qrCanvas, mobileURL, error => {
  if (error) console.error(error);
});

setInterval(() => {
  fetch('/text')
    .then(res => res.json())
    .then(data => {
      output.textContent = data.text;
    });
}, 1000);
