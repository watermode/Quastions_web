import React, { useState } from "react";
import questions from "./data";
import SingleQuestion from "./Question";

function App() {
  const [questionList] = useState(questions);

  return (
    <main className="container">
      <h1>Accordion</h1>
      <section>
        {questionList.map((q) => (
          <SingleQuestion key={q.id} {...q} />
        ))}
      </section>
    </main>
  );
}

export default App;
