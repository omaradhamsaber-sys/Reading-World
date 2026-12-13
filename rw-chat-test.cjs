'use strict';
const assert=require('node:assert/strict'),E=require('./rw-chat-engine.js'),books=require('./rw-chat-catalog.json');
assert.equal(books.length,48);assert.equal(new Set(books.map(b=>b.id)).size,48);
const cases=[['رشحلي كتاب وأنا زهقان','The Hobbit'],['Beginner science books','Science'],['رشحلي كتاب تطوير الذات مبتدئ تحفيز','Atomic Habits'],['Atomic Habits','James Clear'],['مين عملك','Omar Adham Saber'],['who is on the team','Fares Mohamed Abdo'],['المفضلة','My Shelf'],['how do recommendations work','top six'],['من غير نت','Gemini'],['what is your name','Reading World AI'],['zzzz nonsense','outside my local knowledge'],['how many books','48'],['نسيت الباسورد','لا يوجد'],['database tables','admins'],['رشحلي كتاب','اهتمامك']];
for(const [message,expected] of cases){const a=E.answer(message,books);assert.ok(a.text.includes(expected),`${message}: ${a.text}`);}
for(const b of books){const a=E.answer(b.title,books);assert.ok(a.text.includes(b.author),b.title);}
let total=0;for(const interest of Object.keys(E.categories))for(const mood of Object.keys(E.moods))for(const level of Object.keys(E.levels)){const a=E.answer(`${interest} ${mood} ${level}`,books);assert.ok(a.known&&a.text.length>0);total++;}
const first=E.answer('business books',books), second=E.answer('beginner',books,first.prefs);assert.equal(second.prefs.interest,'Business');assert.equal(second.prefs.level,'Beginner');
console.log(`PASS: ${cases.length} chat examples, 48 title lookups, ${total} recommendation combinations, follow-up preferences.`);
console.log(`Knowledge base: ${E.faq.length} FAQ intents, ${E.faq.reduce((n,[a])=>n+a.length,0)} FAQ aliases (Arabic/English), plus catalog and mood/topic/level aliases.`);
