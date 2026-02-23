import express from "express"

export const userRouts = express.Router()

let id = 1

const users = [
    {
        id: id++,
        name: "Bobur",
        age: 18
    },
    {
        id: id++,
        name: "Kozim",
        age: 27
    },
    {
        id: id++,
        name: "Lola",
        age: 20
    },
]

userRouts.get("/", (req, res) => {
    try {
        throw new Error("error")
        res.status(200).json(users)
    } catch (error) {
        res.status(500).send("Server error")
    }
})

userRouts.post("/", (req, res) => {
    try {
        const { name, age } = req.body

        if (name && age) {
            users.push({ id: id++, name, age })
            res.status(201).json(users)
        } else {
            res.send("Foydalanuvchi ma'lumotini to'liq kiriting!")
        }

    } catch (error) {
        res.status(500).send("Server error")
    }
})

userRouts.put("/:id", (req, res) => {
    try {
        const userId = parseInt(req.params.id)
        console.log(userId);
        let { name, age } = req.body
        const userIndex = users.findIndex(user => user.id === userId)


        if (userIndex == -1) {
            return res.status(404).json({ message: "User not found!" })
        }

        name = name || users[userIndex].name
        age = age || users[userIndex].age

        users[userIndex] = { id: userId, name, age }

        res.status(200).json(users[userIndex])

    } catch (error) {
        res.status(500).send("Server error")
    }
})

userRouts.delete("/:id", (req, res) => {
    try {
        const userId = parseInt(req.params.id)
        const userIndex = users.findIndex(user => user.id == userId)

        if (userIndex == -1) {
            return res.status(404).json({ message: "User not found" })
        }

        users.splice(userIndex, 1)
        res.status(200).json({ message: "User successfull delete" })
    } catch (error) {
        res.status(500).send("Server error")
    }
})