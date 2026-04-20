import { useState, useCallback } from 'react'

const API_BASE = import.meta?.env?.VITE_API_BASE || ''

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(async (message, conversationHistory = []) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          conversationHistory
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get AI response')
      }

      return {
        success: true,
        response: data.response,
        timestamp: data.timestamp
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to communicate with AI assistant'
      setError(errorMessage)
      return {
        success: false,
        error: errorMessage
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const checkAIStatus = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/ai/status`)
      const data = await response.json()
      return data
    } catch (err) {
      console.error('Failed to check AI status:', err)
      return { success: false, error: err.message }
    }
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    sendMessage,
    checkAIStatus,
    isLoading,
    error,
    clearError
  }
}

