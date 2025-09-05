import React, { useState } from 'react';
import { summarizeText } from '../api';

export default function UploadSummary({ onSetContext }) {
    const [text, setText] = useState('');
    const [summary, setSummary] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSummarize() {
        if (!text.trim()) return;
        setLoading(true);
        const res = await summarizeText(text);
        setLoading(false);
        if (res.ok) {
            setSummary(res.summary);
            onSetContext(prev => prev + '\n' + res.summary);
        } else {
            setSummary('Error: ' + (res.error || 'Unknown'));
        }
    }

    function handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;
        if (file.type === 'application/pdf') {
            // For MVP: warn user PDF parse should be done server-side. Place text extraction code later.
            alert('PDF parsing is better on server. Upload .txt for now or paste text.');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => setText(reader.result);
        reader.readAsText(file);
    }

    return (
        <div className="upload">
            <h3>Upload / Paste text</h3>
            <input type="file" accept=".txt,.md" onChange={handleFile} />
            <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste chapter or notes" />
            <button onClick={handleSummarize} disabled={loading}>{loading ? 'Summarizing...' : 'Summarize'}</button>
            <h4>Summary</h4>
            <div className="summary">{summary}</div>
        </div>
    );
}
