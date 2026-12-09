# Crossroad

Crossroad is a prototype of a swipe app that lets people meet an opposing view. It is a school project made for a hackathon, built as a concept for the Danish public broadcaster DR. It has no connection to DR and is not an official DR product.

## The challenge

DR asked for a digital idea that gets people between 15 and 46 to log in, give consent to their data being used, and engage with DR beyond a single article or show. The theme was "Different Together": how can a broadcaster bring people with different views closer to each other?

## The idea

Most people only meet opinions they already share. Crossroad puts a stranger with the opposite opinion in front of you, without names or locations.

1. **Sign up.** You enter your email, gender, age group and region, and agree that these count in the overall results.
2. **Swipe.** A statement appears, such as "Phones should be banned in schools." Swipe right for Yes and left for No.
3. **Explain.** You write why you answered as you did (15 to 1000 characters).
4. **Swap.** You read an anonymous answer from someone who chose the opposite. You rate the argument from 0 to 5 stars and say whether you understand their view (Yes, Partly or No). You can also report the answer.
5. **Learn more.** A button opens a DR article about the topic.
6. **See Denmark.** You see how Denmark split on the statement, grouped by age, gender and region. Results never show individual people.
7. **Reactions.** Later, you get anonymous ratings of your own reasoning in a separate tab.

## Demo limits

This is a prototype, so a few things are simulated:

- The app has four statements: phones in school, voting age 16, a four-day work week, and cash payments in shops.
- The "stranger" is a bot. It gives one fixed answer per statement and always takes the opposite side of your swipe.
- The national results are made-up numbers.
- The ratings in the Reactions tab arrive a few seconds after you send your reason.
- Nothing leaves your browser. All data lives in `localStorage`, and there is no server or real login.
- Reports only hide the answer. There is no moderation.
- The DR links point to real dr.dk articles, which may move or change.

## Structure

```
index.html      sign up form
pages/          one HTML file per screen (swipe, why, swap, bridge, reveal, done, reactions)
css/style.css   shared stylesheet
js/             one script per page, plus shared files (data, logo, common)
```

`js/data.js` holds the statements, the bot answers, the DR links and the demo numbers.

## Tech

Plain HTML, CSS and JavaScript. No frameworks or dependencies.
