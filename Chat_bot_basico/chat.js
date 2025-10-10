document.addEventListener("DOMContentLoaded", function() {
    const chatInput = document.getElementById("chatInput");
    const chatOutput = document.getElementById("chatOutput");
    const sendButton = document.getElementById("sendButton");

    sendButton.addEventListener("click", function() {
        const userInput = chatInput.value;
        if (userInput.trim() !== "") {
            appendMessage("User", userInput);
            getBotResponse(userInput);
            chatInput.value = "";
        }
    });

    function appendMessage(sender, message) {
        const messageElement = document.createElement("div");
        messageElement.className = sender.toLowerCase() + "-message";
        messageElement.textContent = sender + ": " + message;
        chatOutput.appendChild(messageElement);
        chatOutput.scrollTop = chatOutput.scrollHeight;
    }

    async function getBotResponse(userInput) {
        try {
            const botResponse = await fetchBotResponse(userInput);
            appendMessage("Bot", botResponse);
        } catch (error) {
            appendMessage("Bot", "Sorry, I couldn't process your request.");
            console.error("Error fetching bot response:", error);
        }
    }

    async function fetchBotResponse(userInput) {
        const response = await fetch('https://api.openai.com/v1/engines/davinci-codex/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_OPENAI_API_KEY' // Ensure your API key is correctly set here
            },
            body: JSON.stringify({
                prompt: userInput,
                max_tokens: 150
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!data.choices || data.choices.length === 0) {
            throw new Error("No response from AI");
        }

        return data.choices[0].text.trim();
    }
});
