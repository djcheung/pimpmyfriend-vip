# PimpMyFriend.vip landing page

Modern static landing page for PimpMyFriend.vip — a gag AI photo concept where users upload a friend photo and prompt it to add a glamorous entourage.

## Deployment

This project is designed for free static hosting on Cloudflare Pages.

## Email form

The subscribe form posts to `/api/subscribe`, a Cloudflare Pages Function, and stores emails in a Cloudflare KV namespace bound as `WAITLIST`.
