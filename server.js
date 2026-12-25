
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/leetcode", async (req, res) => {
    try {
        const response = await fetch(
            "https://leetcode.com/graphql",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } 
    
    
   catch (error) {

    console.log(error);

    res.status(500).json({
        error: "Unable to fetch LeetCode data"
    });

}

    
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
