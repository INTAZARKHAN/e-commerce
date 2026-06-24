"use client";

import { useState } from "react";

export default function ChatBox() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input) return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <div className="border rounded-lg p-4 max-w-md">
      <div className="h-40 overflow-y-auto mb-2">
        {messages.map((m, i) => (
          <div key={i} className="bg-gray-100 p-2 rounded mb-1">
            {m}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border flex-1 px-2"
        />
        <button onClick={send} className="bg-black text-white px-3">
          Send
        </button>
      </div>
    </div>
  );
}