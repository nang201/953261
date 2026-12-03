# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Nang Shang Moon |
| **Nickname** | Lily |
| **Student ID** | 692115509 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.jpg)

## What I learned today

_Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page show while it waits, and when it fails?_

- Today, I learned how to use fetch() with async and await to get data from an API. I understood that I need to use await twice: first to receive the response and then to read the JSON data. I also learned how to show a loading message while the data is being fetched and how to handle errors when something goes wrong.

## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_

- I used ChatGPT to help me understand the instructions and concepts in this lab. It also helped me learn how the code works, solve errors, and check my results. I practiced running the code myself to make sure everything worked correctly.
