# aSolve

Meet your browser study buddy. aSolve lives in the side panel of Chrome, answers your math, science, and text questions, and then quietly builds a personal knowledge base from everything you ask. Nothing you learn ever slips away.

![aSolve in action](assets/demo.gif)

## What does it do

You are working on a problem and get stuck. You open aSolve and ask. Within moments you get a clear, step by step answer with the math rendered properly, not pasted as ugly plain text.

But the magic happens after the answer. aSolve watches what you ask and turns it into knowledge you own:

* **Topics** are the big subjects you study.
* **Sub topics** are the smaller pieces inside each topic.
* **Facts** are the actual things you learned, saved as short notes.

Open your knowledge base anytime to review what you know, rename a topic, move a fact, or delete something you no longer need. It is all yours.

## The landing page

The repo includes a landing page with a calm butterfly animation that flies around the screen. A carousel walks through the extension with real screenshots, from the home view to asking a question, then to topics, sub topics, and facts.

## How it is built

The whole thing is three parts talking to each other.

* The **backend** is a FastAPI service that calls Azure OpenAI for answers, stores your knowledge base in PostgreSQL, and uses Redis to keep free users honest with rate limits.
* The **extension** is a plain Manifest V3 Chrome extension. It uses KaTeX for beautiful math and marked for markdown. Login happens through Google OAuth, and paid plans run on Stripe.
* The **landing page** is a single page site with the butterflies and a stripe payment flow.

## Project layout

```
backend/       FastAPI API, database, embeddings, auth, and Stripe
extension/     the Chrome extension that runs in the side panel
landing_page/  the marketing site with the butterflies
```

## Run it yourself

Backend

```
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn backend.server:app --reload
```

You will need a `.env` file with your Azure OpenAI key, database URL, Stripe keys, and Google OAuth credentials. The backend expects a PostgreSQL database and a Redis instance.

Extension

Open `chrome://extensions`, enable developer mode, and load the `extension` folder. The extension talks to the backend, so point the host permissions at your local API while developing.

Landing page

Open `landing_page/index.html` in a browser or serve the folder with any static file server.

## Deployment

A GitHub Actions workflow builds the app and deploys it to Azure Web App whenever you push to main. Everything ships from this one repo.

## Contributing

Found a bug, or have an idea for a better study flow? Open an issue or send a pull request. Try to keep the style close to what is already here.
