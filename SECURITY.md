# 🔒 Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | ✅ Yes             |
| < 1.0   | ❌ No              |

## Reporting a Vulnerability

**Please do NOT report security vulnerabilities through public GitHub issues.**

If you discover a security vulnerability, please send an email to:
📧 **your-email@example.com** *(replace with your actual email)*

Please include:
- Description of the vulnerability
- Steps to reproduce the issue
- Potential impact
- Suggested fix (if any)

You should receive a response within **48 hours**. If you haven't heard back, please follow up.

## Security Considerations

AetherPrompt is a **client-side only** application — it does not:
- Store user data on any server
- Send prompts to any external API
- Collect personal information
- Use cookies or tracking

All prompt generation happens **locally in your browser**.

If you extend this app to include API keys or backend services, **never commit secrets to version control**. Use the provided `.env.example` as a template and keep `.env` files gitignored.
