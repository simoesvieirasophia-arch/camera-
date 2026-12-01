fetch('https://webhook.site/seu-id-unico', {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({ image: imageData })
});
