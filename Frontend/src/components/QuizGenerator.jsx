import React, { useState } from 'react';
import { generateQuiz } from '../api';

export default function QuizGenerator() {
    const [topic, setTopic] = useState('');
    const [quiz, setQuiz] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleGenerate() {
        if (!topic.trim()) return;
        setLoading(true);
        const res = await generateQuiz(topic, 'medium');
        setLoading(false);
        if (res.ok) setQuiz(res.quiz);
        else setQuiz('Error: ' + (res.error || 'Unknown'));
    }

    return (
        <div className="quiz">
            <h3>Generate Quiz</h3>
            <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Topic (e.g., pointers in C++)" />
            <button onClick={handleGenerate} disabled={loading}>{loading ? 'Generating...' : 'Generate'}</button>
            <pre className="quiz-out">{quiz}</pre>
        </div>
    );
}
