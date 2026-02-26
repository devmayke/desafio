
export async function Translator(t: string): Promise<string> {
   const translatorUrl = process.env.TRANSLATOR_URL || "http://localhost:5000";
   const response = await fetch(`${translatorUrl}/translate`, {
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