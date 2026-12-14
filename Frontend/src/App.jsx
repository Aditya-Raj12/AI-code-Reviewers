import { useState } from 'react'
import Editor from "@monaco-editor/react"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

function App() {
  const [code, setCode] = useState(`function sum() {
  return 1 + 1;
}`)
  const [language, setLanguage] = useState('javascript')
  const [review, setReview] = useState(``)
  const [loading, setLoading] = useState(false)

  async function reviewCode() {
    if (loading) return
    setLoading(true)
    try {
      setReview("Reviewing code...")
      const response = await axios.post('http://localhost:3000/ai/get-review', { code, language })
      setReview(response.data)
    } catch (error) {
      console.error(error)
      setReview("Failed to fetch review. Please ensure the backend server is running on http://localhost:3000.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="language-selector">
            <label htmlFor="language">Language: </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="c">C</option>
            </select>
          </div>
          <div className="code">
            <Editor
              value={code}
              onChange={(value) => setCode(value)}
              language={language}
              theme="vs-dark"
              options={{
                minimap: { enabled: true },
                fontSize: 16,
                wordWrap: 'on',
              }}
            />
          </div>
          <button
            disabled={loading}
            onClick={reviewCode}
            className={`review ${loading ? 'loading' : ''}`}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Reviewing...
              </>
            ) : (
              'Review'
            )}
          </button>
        </div>
        <div className="right">
          <Markdown
            rehypePlugins={[rehypeHighlight]}
          >{review}</Markdown>
        </div>
      </main>
    </>
  )
}

export default App
