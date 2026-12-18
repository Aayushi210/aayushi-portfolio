# Aayushi Karamchandani · portfolio

A 3D, scroll-driven portfolio site in navy and coral, built with React, React Three Fiber, Framer Motion and Lenis.

## Change the words, links and projects

Everything you see on the site lives in [`src/content.ts`](src/content.ts):

- `person`: name, role, intro line and photo
- `links`: LinkedIn, GitHub, LeetCode and email
- `featured` and `moreWork`: projects (items marked `draft: true` still need a proper write-up)
- `certifications`, `tools`, `capabilities`
- `contactForm`: switch on the contact form (see below)

### Add a photo

Put a square or portrait photo at `public/aayushi.jpg`, then set `photo: 'aayushi.jpg'` in `person`.

### Switch on the contact form

GitHub Pages only serves files, so the form needs a free form service to deliver messages by email:

1. Go to [web3forms.com](https://web3forms.com), enter the email address that should receive messages, and copy the access key it sends.
2. Paste it into `contactForm.web3formsKey` in `src/content.ts` and push.

(A Formspree endpoint works too: put it in `contactForm.formspreeEndpoint`.)

## Run it locally

```bash
npm install
npm run dev
```

## Publish

Every push to `main` builds the site and publishes it with GitHub Pages (Settings → Pages → Source: GitHub Actions).
