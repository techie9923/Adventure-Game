const express = require("express");
const app = express();

let index = 0;

const story = [
    "You wake up in a mysterious forest surrounded by fog.",
    "Walking forward, you find an ancient glowing sword stuck in a stone.",
    "When you pull the sword, the ground shakes and a hidden door opens.",
    "Inside the door, you discover a room full of gold and treasure.",
    "Congratulations! You finished the adventure."
];

// UI page
app.get("/", (req, res) => {
    res.send(`
        <h2>Adventure Story Game</h2>
        <p id="story">Press ENTER to start story</p>

        <script>
        function nextStory(){
            fetch('/next')
            .then(res => res.text())
            .then(data => {
                document.getElementById('story').innerText = data;
            });
        }

        function exitStory(){
            fetch('/exit')
            .then(res => res.text())
            .then(data => {
                document.getElementById('story').innerText = data;
            });
        }

        document.addEventListener("keydown", function(event){
            if(event.key === "Enter"){
                nextStory();
            }
            if(event.key === "Backspace"){
                exitStory();
            }
        });
        </script>
    `);
});

// next paragraph API
app.get("/next", (req, res) => {
    if (index < story.length) {
        res.send(story[index]);
        index++;
    } else {
        res.send("Story finished");
    }
});

// exit API
app.get("/exit", (req, res) => {
    res.send("Story completed by user");
});

app.listen(3008, () => {
    console.log("Server running at http://localhost:3008");
});
