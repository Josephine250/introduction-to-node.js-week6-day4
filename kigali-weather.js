const url = "https://api.open-meteo.com/v1/forecast?latitude=-1.95&longitude=30.06&current=temperature_2m"

try {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const { current } = await res.json()
  console.log(`Kigali: ${current.temperature_2m}°C`)
} catch (err) {
  console.error(`Could not get the weather: ${err.message}`)
  process.exitCode = 1
}