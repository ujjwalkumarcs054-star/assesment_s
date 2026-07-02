import { API_ENDPOINTS } from '../api/apiendpoint'

export async function sendChatMessage(message) {
  const response = await fetch(API_ENDPOINTS.CHAT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  })

  if (!response.ok) {
    throw new Error(`Chat request failed with status ${response.status}`)
  }

  const data = await response.json()
  return data.response
}
