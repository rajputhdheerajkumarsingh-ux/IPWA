import './App.css';

import React, { useState, useEffect } from "react";

export default function App() {
  // Section navigation
  const [section, setSection] = useState("home");
  // Q&A
  const [qnaQuestion, setQnaQuestion] = useState("");
  const [qnaAnswer, setQnaAnswer] = useState("");
  const [qnaFeedback, setQnaFeedback] = useState("");
  const [qnaScore, setQnaScore] = useState(null);
  // Quiz
  const quizzes = [
    { q: "Which data structure uses FIFO?", options: ["Stack","Queue","Tree","Graph"], correct: 1 },
    { q: "Which OS is open source?", options: ["Windows","Linux","MacOS","iOS"], correct: 1 }
  ];
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  // Resume
  const [resumeFeedback, setResumeFeedback] = useState("");
  // Progress
  const [progress, setProgress] = useState(
    () => parseInt(localStorage.getItem("progress")) || 0
  );
  useEffect(() => {
    localStorage.setItem("progress", progress);
  }, [progress]);
  const questions = [
    "Tell me about yourself.",
    "What is React?",
    "Explain polymorphism in OOP.",
    "What are ACID properties in DBMS?"
  ];
  // Q&A submit
  const handleQnASubmit = () => {
    if (!qnaAnswer.trim()) {
      setQnaFeedback("Please enter your answer!");
      return;
    }
    const score = Math.floor(Math.random()*100);
    setQnaScore(score);
    setQnaFeedback("Good answer! Try adding examples for clarity.");
    setProgress(Math.min(progress + 10, 100));
    setQnaAnswer("");
  };
  // Quiz submit
  const handleQuizSubmit = () => {
    if (selectedOption === quizzes[quizIndex].correct) {
      setQuizScore(quizScore+1);
      setProgress(Math.min(progress + 5, 100));
    }
    if (quizIndex < quizzes.length-1) {
      setQuizIndex(quizIndex+1);
      setSelectedOption(null);
    } else {
      alert(`Quiz finished! Score: ${quizScore+1}/${quizzes.length}`);
      setQuizIndex(0);
      setQuizScore(0);
      setSelectedOption(null);
    }
  };
  // Resume upload mock
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setResumeFeedback("Analyzing resume...");
    setTimeout(() => {
      setResumeFeedback("Feedback: Great layout! Add measurable achievements.");
      setProgress(Math.min(progress + 15, 100));
    }, 1500);
  };
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">AI Interview Preparation</h1>
        <nav className="space-x-3 text-sm">
          {["home","qna","quiz","mock","resume","tips","progress"].map(sec => (
            <button
              key={sec}
              className={`px-3 py-1 rounded ${section===sec?"bg-indigo-800":"hover:bg-indigo-700"}`}
              onClick={()=>setSection(sec)}
            >
              {sec.toUpperCase()}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-4xl mx-auto p-6 bg-white mt-6 rounded-lg shadow">
        {section==="home" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Welcome!</h2>
            <p className="text-gray-700">
              Practice interviews, take quizzes, analyze your resume, and track your progress.
            </p>
          </div>
        )}

        {section==="qna" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Interactive Q&A</h2>
            <select
              className="border p-2 mb-3 w-full rounded"
              onChange={e=>setQnaQuestion(e.target.value)}
            >
              <option>Select a question</option>
              {questions.map((q,i)=><option key={i}>{q}</option>)}
            </select>
            {qnaQuestion && (
              <div>
                <textarea
                  placeholder="Type your answer..."
                  className="w-full border p-2 rounded h-32"
                  value={qnaAnswer}
                  onChange={e=>setQnaAnswer(e.target.value)}
                />
                <button
                  onClick={handleQnASubmit}
                  className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded"
                >Submit Answer</button>

                {qnaFeedback && (
                  <div className="mt-3 p-3 bg-gray-100 border rounded">
                    <p>{qnaFeedback}</p>
                    {qnaScore!==null && <p>Score: {qnaScore}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {section==="quiz" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Quiz Mode</h2>
            <h3 className="text-lg mb-2">{quizzes[quizIndex].q}</h3>
            {quizzes[quizIndex].options.map((opt,i)=>( 
              <label key={i} className="block mb-1">
                <input type="radio" className="mr-2" checked={selectedOption===i} onChange={()=>setSelectedOption(i)} />
                {opt}
              </label>
            ))}
            <button
              onClick={handleQuizSubmit}
              className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded"
            >Submit</button>
          </div>
        )}

        {section==="mock" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Mock Interview</h2>
            <p className="text-gray-700 mb-3">AI will act as an interviewer. Click below to start!</p>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">🎤 Start Mock Interview</button>
            <p className="mt-2 text-sm text-gray-500">(Future: Voice integration with Web Speech API)</p>
          </div>
        )}

        {section==="resume" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Resume Analyzer</h2>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="border p-2 rounded w-full mb-3"
              onChange={handleResumeUpload}
            />
            {resumeFeedback && <div className="bg-gray-100 border p-3 rounded">{resumeFeedback}</div>}
          </div>
        )}

        {section==="tips" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Interview Tips</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Research the company before your interview.</li>
              <li>Prepare for common HR questions.</li>
              <li>Structure answers using STAR method.</li>
              <li>Maintain good posture and eye contact.</li>
              <li>Follow up with a thank-you email.</li>
            </ul>
          </div>
        )}
        {section==="progress" && (
          <div>
            <h2 className="text-2xl font-semibold mb-3">Progress Tracker</h2>
            <div className="w-full bg-gray-200 rounded h-5 mt-2">
              <div className="bg-indigo-600 h-5 rounded" style={{width:`${progress}%`}}></div>
            </div>
            <p className="mt-2">{progress}% Complete</p>
          </div>
        )}
      </main>
    </div>
  );
}
