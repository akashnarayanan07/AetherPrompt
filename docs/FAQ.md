# ❓ Frequently Asked Questions

---

**Q: Is AetherPrompt free to use?**

A: Yes! AetherPrompt is 100% free and open-source under the MIT License.

---

**Q: Does AetherPrompt send my prompts to any server?**

A: No. All processing happens entirely in your browser. No data is sent anywhere.

---

**Q: Does it work with ChatGPT / Claude / Midjourney?**

A: AetherPrompt generates structured prompts that you then copy and paste into any AI tool — ChatGPT, Claude, Gemini, Midjourney, DALL·E, Stable Diffusion, and more.

---

**Q: Can I integrate a real AI API to get live responses?**

A: Not yet in v1.0.0 — it's on the roadmap for v2.0.0. You can extend it yourself using the `.env.example` as a guide for adding OpenAI/Anthropic keys.

---

**Q: Why does it show a 1.2 second delay when generating?**

A: This is a simulated processing delay to give the user feedback that the system is "thinking." In future versions with real AI APIs, this would be a real async call.

---

**Q: Can I add more tone or role options?**

A: Yes! Open `src/components/AlchemySidebar.jsx` and add your options to the respective arrays passed to `EnhancerChip`.

---

**Q: Does it support TypeScript?**

A: Not currently — v1.0.0 uses plain JavaScript. TypeScript migration is a potential future contribution.

---

**Q: What does "Nebula-Glass" mean?**

A: It's the custom design aesthetic — combining a deep space nebula color palette (deep midnight + indigo + violet) with glassmorphism (frosted glass panels with backdrop blur).

---

**Q: How do I deploy this to Vercel?**

A: See the [Deployment section in README.md](../README.md#-deployment). Essentially: connect your GitHub repo to Vercel, and it auto-deploys on every push to `main`.

---

**Q: What is Fitts's Law and how is it applied here?**

A: [Fitts's Law](https://en.wikipedia.org/wiki/Fitts%27s_law) states that the time to reach a target is proportional to its distance and inversely proportional to its size. In AetherPrompt:
- The **Build Button** is the largest element, placed directly below the input
- The **Copy Button** is positioned at the screen edge (infinite target principle)
- **Enhancer chips** are grouped close together to minimize travel distance
