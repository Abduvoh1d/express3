import express, { json } from "express"
import { userRouts } from "./routes/users.js"
import { productRouts } from "./routes/products.js"

const app = express()
app.use(json())

app.get("/", (req, res) => {
    res.send("Hello from server")
})

app.use("/users", userRouts)
app.use("/products", productRouts)

app.use((req, res) => {
    res.status(404).send("Not Found!")
})

app.use((err, res, req, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Server error" })
})

app.listen(4200, () => {
    console.log("Sever is runnig on http://localhost:4200");
})