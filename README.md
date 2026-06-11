# Fiscaliza Volpe

Plataforma de transparência pública — protótipo React.

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:3000`

## Estrutura

```
src/
├── App.jsx                  ← Roteamento e estado global
├── index.js / index.css     ← Entrada e estilos globais
├── data/
│   └── dados.js             ← Dados estáticos (despesas, equipe...)
├── services/
│   ├── viacep.js            ← API ViaCEP (busca endereço por CEP)
│   ├── camaraApi.js         ← API Câmara Federal (proposições reais)
│   ├── geocode.js           ← Nominatim (geolocalização de endereços)
│   └── storage.js           ← localStorage (persiste denúncias)
├── components/
│   ├── Header/Header.jsx
│   ├── Footer/Footer.jsx
│   ├── GraficoBarra.jsx
│   ├── GraficoPizza.jsx
│   ├── MapaDenuncias.jsx    ← Mapa real com Leaflet
│   ├── ModalDenuncia.jsx
│   └── Toast.jsx
└── pages/
    ├── HomePage.jsx
    ├── GestaoPage.jsx
    ├── ProjetosPage.jsx
    ├── DenunciasPage.jsx
    └── SobrePage.jsx
```

## APIs integradas

| API | Uso |
|-----|-----|
| **ViaCEP** | Preenche endereço automaticamente ao digitar CEP |
| **Câmara Federal** | Busca proposições reais de 2025/2026 |
| **Nominatim** | Geocodifica endereço para pin no mapa |
| **localStorage** | Persiste denúncias entre sessões |
