# HealthTest AI

HealthTest AI is an intelligent, regulatory-aware test generation platform designed for healthcare software. It leverages Generative AI to help you create comprehensive, compliant, and safe test suites.

## Features

This platform provides several AI-powered tools to enhance your software validation and verification process:

-   **Regulatory Cognitive Reasoning**: Interprets the underlying *intent* of regulatory requirements, going beyond just the literal text to provide deeper insights into compliance and risk.
-   **Adversarial Safety Test Generation**: Generates creative and challenging test scenarios that actively try to uncover safety-critical failures and vulnerabilities in your system.
-   **Multi-Regulatory Compliance Harmonizer**: Validates system requirements or specifications against multiple regulatory frameworks (e.g., FDA, EU MDR, ISO) simultaneously and detects potential conflicts.
-   **Human Factors Intelligence**: Analyzes UI/UX mockups and workflows to identify potential human error risks and recommends usability tests to mitigate them.
-   **ALM Integration**: Placeholder for future integration with Application Lifecycle Management (ALM) tools like Jira or Polarion to streamline requirement imports and test case exports.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
-   **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit) (with Google's Gemini models)

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v20 or later)
-   [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <your-repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env` in the root of your project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```
    You can obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

## Running Tests

The application is structured to support a variety of testing methodologies. While unit and integration tests would be added in a production scenario, the primary "testing" in this context involves interacting with the AI flows.

### Testing the AI Flows

Each feature is powered by a Genkit AI flow. You can interact with them through the user interface:

1.  Navigate to one of the feature pages (e.g., "Regulatory Reasoning" or "Human Factors").
2.  Fill out the form with the required inputs.
3.  Click the "Generate" or "Analyze" button to trigger the AI flow.
4.  Review the output to ensure it is logical, relevant, and meets the requirements of the feature.

### Monitoring Genkit Flows

To see the AI flows in action and debug them, you can use the Genkit development UI:

1.  In a separate terminal, run the Genkit watcher:
    ```bash
    npm run genkit:watch
    ```
2.  This will start the Genkit development server, typically on `http://localhost:4000`.
3.  Open the Genkit UI in your browser to inspect traces, view logs, and understand how the AI prompts and tools are being executed.
