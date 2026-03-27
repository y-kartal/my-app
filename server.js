const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('<h1>DevOps Proje 01: K3s + Jenkins + ArgoCD + Istio 🚀</h1>');
});

app.listen(PORT, () => {
    console.log(`Uygulama ${PORT} portunda çalışıyor.`);
});