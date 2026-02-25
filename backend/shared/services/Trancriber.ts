
export async function Translator(t: string): Promise<string> {
   const response = await fetch("http://localhost:5000/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
         q: t,
         source: "en",
         target: "pt"
      })
   })

   const data = await response.json()
   return data.translatedText
}