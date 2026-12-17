import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { seedTrendingChennai } from '../src/endpoints/seed/trendingChennaiSeed'

async function run() {
  const payload = await getPayload({ config })
  await seedTrendingChennai(payload)
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
