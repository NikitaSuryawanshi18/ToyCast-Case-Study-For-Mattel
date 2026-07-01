# ToyCast: Entertainment Demand Forecasting for Mattel

A PM case study prototype built around Mattel's entertainment-driven toy strategy and the demand forecasting problem that sits at the heart of it.

**Live Demo:** https://NikitaSuryawanshi18.github.io/ToyCast-Case-Study-For-Mattel

---

## What is ToyCast?

Mattel's toy sales are now almost entirely driven by entertainment moments: movie releases, Netflix partnerships, and licensing deals. But toy production cycles take 12 to 18 months. That means when Mattel commits to producing millions of units of a movie tie-in toy, that decision has to be made before the movie has finished filming, based on gut feel and historical analogies.

If the movie underperforms or gets delayed, Mattel is stuck with unsellable inventory. If it overperforms, they cannot restock fast enough.

ToyCast is an AI-powered demand forecasting tool that scores every entertainment property in Mattel's pipeline across four signals: cultural momentum, demographic reach, franchise depth, and historical toy conversion rate. It gives strategy and supply chain teams a systematic, data-driven basis for production planning decisions 12 to 18 months before a movie hits theaters.

---

## Features

**Overview Tab**
A dynamic pipeline snapshot showing all properties ranked by forecast score. A horizontal bar chart makes the confidence distribution immediately visible. Three headline numbers tell the story instantly: how many properties are in the pipeline, how many carry high forecast confidence, and how many are high risk.

**Owned IP Tab**
Mattel-owned franchises where Mattel controls the creative timeline: Barbie, Hot Wheels, Masters of the Universe, UNO, Matchbox, Polly Pocket. Each property card shows the overall score, confidence level, key signals, and base case unit forecast. Click any card for the full breakdown including demand scenarios, recommended SKU mix, risk flags, and strategic analysis.

**Licensed IP Tab**
Third-party franchises where Mattel holds toy and merchandise rights: TMNT, Minecraft, Jurassic World, WWE, KPop Demon Hunters, Peanuts. Mattel absorbs full inventory risk on these properties if the entertainment release underperforms, making accurate forecasting especially critical here.

**Post-Release Tracker Tab**
Closes the feedback loop. For properties that have already released, ToyCast compares the model's forecast against actual demand, showing forecast accuracy percentage, what the model got right, what it missed, and what was learned for future forecasts.

---

## The Four Forecasting Signals

**Cultural Momentum (30% weight)**
How much pre-release buzz is this property generating? Measures social media volume, trailer view velocity, press coverage sentiment, and search trend trajectory. High and accelerating momentum historically converts to stronger opening-weekend toy demand.

**Demographic Reach (25% weight)**
How well does the audience excited about this property match Mattel's core toy-buying demographics? A property loved by 25 to 35 year old males may be great for collector Hot Wheels but poor for mass-market children's toys.

**Franchise Depth (25% weight)**
Is this an established franchise with existing fandom or a new IP? TMNT has 40 years of built-in demand. A brand new Netflix original starts from zero. Franchise depth sets the demand floor and reduces forecast uncertainty.

**Toy Conversion Rate (20% weight)**
Based on comparable historical releases, what percentage of the audience is likely to buy a toy tied to this property? Action-adventure and animated family films convert extremely well. Live-action dramas convert poorly.

**Confidence Levels**

| Score | Confidence | Production Guidance |
|---|---|---|
| 75 to 100 | High Confidence | Invest aggressively |
| 55 to 74 | Medium Confidence | Plan at base case scenario |
| 38 to 54 | Watch | Produce conservatively with fast-restock capability |
| 0 to 37 | Risk | Minimum viable production only |

---

## Properties in the Prototype

**Owned IP (Pre-Release)**
Barbie: Mermaid Adventure, Hot Wheels: World Race, Masters of the Universe: Revolution, UNO: The Movie, Matchbox: Electric Future, Polly Pocket: Tiny World

**Licensed IP (Pre-Release)**
Teenage Mutant Ninja Turtles (2027 Film), Minecraft: The Movie, Jurassic World: Rebirth, WWE Championship Series, KPop Demon Hunters (Netflix), Peanuts: A Charlie Brown Christmas

**Post-Release (Completed)**
Barbie (2023), Hot Wheels Monster Trucks Live (2024), Jurassic World Dominion (2022), Minecraft: The Movie (Q1 2026), Masters of the Universe: Revelation (Netflix 2021)

---

## Tech Stack

React 18, Recharts, CSS Variables, GitHub Pages. No backend, no API keys, fully static and free to host.

---

## A Note on the Data

All property names are real Mattel owned or licensed franchises. Signal scores, buzz trajectories, demand scenarios, and forecast accuracy figures are modeled for demonstration purposes and do not reflect actual Mattel internal data or financials. This is a PM portfolio prototype, not a proprietary data product.

---

## About This Case Study

Built as part of a PM portfolio to demonstrate product thinking on a real, material business problem. Mattel CEO Ynon Kreiz has publicly described entertainment timing and demand forecasting as central to the company's growth strategy, with the 2026 plan explicitly dependent on the success and timing of movie releases and licensing programs.

**Built by:** Nikita Suryawanshi
**Role:** Product Management Portfolio Project
