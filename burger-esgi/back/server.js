const jsonServer = require('json-server')
const auth = require('json-server-auth')
const cors = require('cors')

const app = jsonServer.create()
const router = jsonServer.router('db.json')

const rules = auth.rewriter({
  users: 600,
  burgers: 644
})

app.db = router.db

app.use(cors())
app.use(rules)
app.use(auth)
app.use(router)

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`JSON Server with auth running on http://localhost:${port}`)
})
