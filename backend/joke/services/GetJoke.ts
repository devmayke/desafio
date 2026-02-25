export async function getJoke() {
  const response = await fetch(
    'https://geek-jokes.sameerkumar.website/api?format=json',
    {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    }
  )

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const data = await response.json()
  return data
}

getJoke().catch(console.error)