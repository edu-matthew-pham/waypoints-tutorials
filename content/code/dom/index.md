---
title: The DOM and the browser console
years: "9-10"  # typical fit, shown as "Usually Years 9-10"; a guide, not a rule (25 Oct 2026)
summary: "Make a real web page react with JavaScript: find elements, change them, listen for clicks and typing, and keep a list and a score, ending in a quiz page you build."
tagline: "Make a web page react when people click and type."
order: 10
challenge: challenge
units:
  - { id: warmup, title: "Warm-up: JavaScript from what you know", summary: "Optional. Variables, decisions and lists, written in JavaScript. Skip it if you did Drawing and animation with p5.js." }
  - { id: page, title: Change the page, summary: "Find an element, change it, and run code when someone clicks." }
  - { id: build, title: Building blocks, summary: "Classes, inputs, lists of elements and a score the page remembers." }
  - { id: challenge, title: "Final challenge: a quiz page", summary: "Build a quiz that checks answers and keeps score. Two optional lessons show the real browser console and loading data with fetch." }
  - { id: sound, title: "Sound in the browser", summary: "Optional. Play notes from a page with Web Audio, shape how they sound, then build a synth that a MIDI instrument can play." }
---
A web page is a tree of elements, and JavaScript can find any of them and change it while the page is open. That tree is called the **DOM**. You type a whole page here (HTML with a `<script>`), press Run, and watch it react: nothing to install and nothing sent anywhere.
