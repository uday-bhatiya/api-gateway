import express from "express";

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
    res.json({
        service: "User service",
        users: [
            {id: 1, name: "Eren"},
            {id: 2, name: "Mikasa"},
        ]
    });
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`User service running on PORT:${PORT}`);
})