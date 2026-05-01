import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT

const githubData = 
{
    "login": "Atanu1157",
    "id": 176165507,
    "node_id": "U_kgDOCoASgw",
    "avatar_url": "https://avatars.githubusercontent.com/u/176165507?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/Atanu1157",
    "html_url": "https://github.com/Atanu1157",
    "followers_url": "https://api.github.com/users/Atanu1157/followers",
    "following_url": "https://api.github.com/users/Atanu1157/following{/other_user}",
    "gists_url": "https://api.github.com/users/Atanu1157/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/Atanu1157/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/Atanu1157/subscriptions",
    "organizations_url": "https://api.github.com/users/Atanu1157/orgs",
    "repos_url": "https://api.github.com/users/Atanu1157/repos",
    "events_url": "https://api.github.com/users/Atanu1157/events{/privacy}",
    "received_events_url": "https://api.github.com/users/Atanu1157/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Atanu Banerjee",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": "A B.Tech student. Studied at Techno India University West Bengal. 2nd yr student.\r\nLove to learn new skills.",
    "twitter_username": null,
    "public_repos": 1,
    "public_gists": 0,
    "followers": 0,
    "following": 0,
    "created_at": "2024-07-20T16:58:40Z",
    "updated_at": "2026-04-27T15:41:46Z"
}

app.get('/', (req, res) => {
    res.send('hello world')
})

app.get('/about', (req, res) => {
    res.send('This is the about page')
})

app.get('/contact', (req, res) => {
    res.send('This is the contact page')
})

app.get('/login', (req, res) => {
    res.send('This is the login page')
})

app.get('/github', (req, res) => {
    res.json(githubData)
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})