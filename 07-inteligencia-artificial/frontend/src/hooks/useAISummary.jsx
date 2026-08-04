import { useState } from 'react'
 
const API_URL = import.meta.env.VITE_API_URL
 
export function useAISummary(jobId) {
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
 
  async function generateSummary() {
    setSummary('')
    setLoading(true)
 
    const response = await fetch(`${API_URL}/ai/summary/${jobId}`)
    if (!response.ok) {
      setLoading(false)
      return
    }
 
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
 
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
 
      const chunkText = decoder.decode(value, { stream: true })
      setSummary((prev) => prev + chunkText)
    }
 
    setLoading(false)
  }
 
  return { summary, loading, generateSummary }
}