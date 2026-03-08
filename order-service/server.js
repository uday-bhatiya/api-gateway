import express from "express";

const app = express();

app.use(express.json());

app.get("/orders", (req, res) => {
    res.json({
        service: "Order service",
        orders: [
            {id: 101, product: "Laptop"},
            {id: 102, product: "Phone"},
        ]
    });
});

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Order service running on PORT:${PORT}`);
});