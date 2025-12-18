import axios from "axios";

export const ollamaChat = async (req, res) => {
  try {
   
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const historyText = history
      .slice(-10) 
      .map((m) => `${m.role}: ${m.text}`)
      .join("\n");

    
    const prompt = `
You are a helpful AI chatbot.
Answer clearly and politely.

Conversation so far:
${historyText}

User: ${message}
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false,
        options: {
          temperature: 0.7
        }
      }
    );

    res.json({
      reply: response.data.response
    });
  } catch (error) {
    console.error("Ollama Error:", error.message);
    res.status(500).json({ message: "Ollama failed" });
  }
};



// import axios from "axios";

// export const ollamaChat = async (req, res) => {
//   try {
//     const { message, history = [] } = req.body;

//     if (!message) {
//       return res.status(400).json({ message: "Message is required" });
//     }

//     const historyText = history
//       .slice(-10)
//       .map((m) => `${m.role}: ${m.text}`)
//       .join("\n");

//     const prompt = `
// You are a helpful AI chatbot.

// IMPORTANT FORMATTING RULES:
// - Always use new lines
// - Use bullet points when explaining concepts
// - Use headings if possible
// - Do NOT reply in one long paragraph
// - Keep answers concise and structured

// Conversation so far:
// ${historyText}

// User Question:
// ${message}
// `;

//     const response = await axios.post(
//       "http://localhost:11434/api/generate",
//       {
//         model: "llama3",
//         prompt,
//         stream: false,
//         options: {
//           temperature: 0.2,
//           num_predict: 300
//         }
//       }
//     );

//     res.json({
//       reply: response.data.response
//     });

//   } catch (error) {
//     console.error("Ollama Error:", error.message);
//     res.status(500).json({ message: "Ollama failed" });
//   }
// };


// import axios from "axios";

// export const ollamaChat = async (req, res) => {
//   try {
//     const { message, history = [] } = req.body;

//     if (!message) {
//       return res.status(400).json({ message: "Message is required" });
//     }

//     const historyText = history
//       .slice(-10)
//       .map((m) => `${m.role}: ${m.text}`)
//       .join("\n");

//     const prompt = `
// You are a helpful AI chatbot.

// FORMAT STRICTLY USING THIS TEMPLATE:

// Title:
// - Bullet points
// - Each point on a new line

// Rules:
// - Never write everything in one paragraph
// - Add line breaks after every sentence

// Conversation so far:
// ${historyText}

// User Question:
// ${message}
// `;

//     const response = await axios.post(
//       "http://localhost:11434/api/generate",
//       {
//         model: "llama3",
//         prompt,
//         stream: false,
//         options: {
//           temperature: 0.2,
//           num_predict: 100
//         }
//       }
//     );

  
//     let reply = response.data.response;

//     reply = reply
//       .replace(/\. /g, ".\n")       
//       // .replace(/\*\*/g, "")         
//       .replace(/- /g, "\n- ")       // bullets on new line
//       .trim();

//     res.json({ reply });

//   } catch (error) {
//     console.error("Ollama Error:", error.message);
//     res.status(500).json({ message: "Ollama failed" });
//   }
// };


// import axios from "axios";

// export const ollamaChat = async (req, res) => {
//   try {
//     const { message, history = [] } = req.body;

//     if (!message) {
//       return res.status(400).json({ message: "Message is required" });
//     }

//     const historyText = history
//       .slice(-5) // faster
//       .map(m => `${m.role}: ${m.text}`)
//       .join("\n");

//     const prompt = `
// You are a helpful AI chatbot.

// FORMAT STRICTLY USING THIS TEMPLATE:

// Title:
// - Bullet points
// - Each point on a new line

// Rules:
// - Do NOT repeat or restate the user's question
// - Never write everything in one paragraph
// - Add line breaks after every sentence

// Conversation so far:
// ${historyText}

// Answer directly:
// ${message}
// `;

//     const response = await axios.post(
//       "http://localhost:11434/api/generate",
//       {
//         model: "llama3",
//         prompt,
//         stream: false,
//         options: {
//           temperature: 0.2,
//           num_predict: 100
//         }
//       }
//     );

//     let reply = response.data.response
//       .replace(/\. /g, ".\n")
//       .replace(/- /g, "\n- ")
//       .trim();

//     res.json({ reply });

//   } catch (error) {
//     console.error("Ollama Error:", error.message);
//     res.status(500).json({ message: "Ollama failed" });
//   }
// };
