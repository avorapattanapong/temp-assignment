export const fetchData = async () => {
  const response = await fetch('/products.json')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  // Added delay to simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return response.json()
}

export const fetchPricesData = async () => {
  const response = await fetch('/prices.json')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  // Added delay to simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return response.json()
}
