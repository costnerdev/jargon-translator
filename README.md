# Jargon Translator

Transform corporate speak and buzzwords into clear, human-friendly language.

## Features

- **Multiple Translation Modes**: Convert between corporate-to-casual, tech-to-human, aggressive-to-friendly, and more
- **Tone Control**: Adjust formality levels from formal to casual
- **Document Context**: Optimize translations for specific document types (emails, presentations, reports)
- **Translation History**: Keep track of your previous translations
- **Dark/Light Mode**: Toggle between themes for comfortable usage
- **AI-Powered**: Uses Relevance.AI for intelligent text transformation

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js
- Relevance.AI API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/costnerdev/jargon-translator.git
cd jargon-translator
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```
Add your Relevance.AI credentials to `.env.local`.

4. Run the development server:
```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. **Input Text**: Enter your corporate jargon or technical text in the left panel
2. **Select Vibe**: Choose the translation type (e.g., corporate-to-casual)
3. **Adjust Tone**: Use the slider to set formality level
4. **Choose Document Type**: Select the context for optimal translation
5. **Translate**: Click the translate button to get your human-friendly version

## Translation Types

- **Corporate to Casual**: Convert business jargon to everyday language
- **Casual to Corporate**: Make informal text more professional
- **Aggressive to Friendly**: Soften harsh or demanding language
- **Buzzwords to Clear**: Replace buzzwords with plain English
- **Executive to Plain**: Simplify executive-level communication
- **Tech to Human**: Translate technical terms for general audiences

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - UI components
- **Relevance.AI** - AI translation service
- **Lucide React** - Icons

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
