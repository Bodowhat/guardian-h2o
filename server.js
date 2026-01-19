const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Estos son los consejos que dará tu página
const consejos = [
    { id: 1, texto: "¡Cierra la llave al lavarte los dientes! Ahorras 12 litros." },
    { id: 2, texto: "Reporta fugas al 073 inmediatamente." },
    { id: 3, texto: "Usa un vaso con agua para rasurarte." },
    { id: 4, texto: "Riega tus plantas de noche para que el agua rinda más." },
    { id: 5, texto: "Revisa el empaque de las llaves, una gotera cuesta dinero." }
];

app.get('/api/consejos', (req, res) => {
    res.json(consejos);
});

app.listen(3000, () => {
    console.log("Servidor LISTO en puerto 3000");
});