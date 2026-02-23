import express from "express"

export const productRouts = express.Router()

let id = 1
const products = [
    {
        id: id++,
        title: "Mouse",
        price: 100
    },
    {
        id: id++,
        title: "KeyBoard",
        price: 200
    }
]

productRouts.get("/", (req, res) => {
    try {
        throw new Error("error")
        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
})

productRouts.post("/", (req, res) => {
    try {
        const { title, price } = req.body

        if (title && price) {
            products.push({ id: id++, title, price })
            res.status(201).json(products)
        } else {
            return res.status(400).json({ message: "Enter full product information!" })
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
})

productRouts.put("/:id", (req, res) => {
    try {
        const productId = parseInt(req.params.id)
        let { title, price } = req.body
        const productIndex = products.findIndex(product => product.id == productId)

        if (productIndex == -1) {
            return res.status(404).json({ message: "Product not found!" })
        }

        title = title || products[productIndex].title
        price = price || products[productIndex].price

        products[productIndex] = { id: productId, title, price }
        res.status(201).json(products[productIndex])
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
})

productRouts.delete("/:id", (req, res) => {
    try {
        const productId = parseInt(req.params.id)
        const productIndex = products.findIndex(product => product.id == productId)

        if (productIndex == -1) {
            return res.status(404).json({ message: "Product not found!" })
        }

        products.splice(productIndex, 1)

        res.status(200).json({ message: "Product successful delete" })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }

})

productRouts