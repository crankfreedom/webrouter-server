import { Hono } from 'hono'
// import 

const router = new Hono()

router.get('/list', async (c) => {
  return c.json({ list: [] })
})

export default router
