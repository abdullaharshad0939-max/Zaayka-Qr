const express = require('express');
const app = express();
const PORT = 3000;

let orders = [];

app.use(express.static('public'));
app.use(express.json());

app.post('/order', (req, res) => {
  const order = req.body;
  orders.push(order);
  console.log("New order received:", order);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Zaayka QR server running at http://localhost:${PORT}`);
});
