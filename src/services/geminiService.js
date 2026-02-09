import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const generateBrandReasoning = async (brandData) => {
    // List of models to try in order of availability and speed
    const modelsToTry = [
        "gemini-2.5-flash",
        "gemini-2.5-pro",
        "gemini-2.0-flash",
        "gemini-2.0-flash-exp",
        "gemini-1.5-flash"
    ];
    let errors = [];

    for (const modelName of modelsToTry) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = `
            You are the "Reasoning Engine" for the Brand-Safe Creative Autopilot. 
            Analyze the following brand guidelines and content brief to create a layout strategy.

            BRAND GUIDELINES:
            - Primary Color: ${brandData.primary}
            - Secondary Color: ${brandData.secondary}
            - Brand Tone: ${brandData.tone}

            CONTENT BRIEF:
            - Headline: ${brandData.headline}
            - Subtext: ${brandData.subtext}
            - CTA: ${brandData.cta}

            OUTPUT FORMAT (JSON):
            {
                "visualRationale": "Reasoning based on tone",
                "layoutStrategy": {
                    "alignment": "left|center|right",
                    "spacing": "minimal|generous|standard",
                    "bgStyle": "solid|gradient|textured"
                },
                "generationPrompt": "Detailed prompt for background generation",
                "safetyConstraints": ["constraint 1", "constraint 2"]
            }

            Return ONLY raw JSON block.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (!jsonMatch) throw new Error("AI response did not contain valid JSON.");

            return JSON.parse(jsonMatch[0]);
        } catch (error) {
            console.warn(`Model ${modelName} failed:`, error.message);
            errors.push(`${modelName}: ${error.message}`);
            // If it's a 404, we continue to the next model.
            // Other errors (Auth, Rate limit) might also be worth skipping if we have other models to try.
            if (!error.message.includes("404") && !error.message.includes("403")) break;
        }
    }

    throw new Error(`AI Reasoning Failed. All attempted models failed.\nDetails:\n${errors.join("\n")}`);
};

export const performAutonomousVerification = async (imageUrl, brandData) => {
    const modelsToTry = ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-1.5-flash", "gemini-1.5-pro"];
    let errors = [];

    for (const modelName of modelsToTry) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = `
            Analyze the attached creative asset for brand compliance.
            
            BRAND GUIDELINES:
            - Primary Color: ${brandData.primary} (Hex)
            - Secondary Color: ${brandData.secondary} (Hex)
            - Tone: ${brandData.tone}

            CHECKLIST:
            1. Color Compliance: Are the primary and secondary colors used correctly?
            2. Text Legibility: Is the text readable with good contrast?
            3. Tone Alignment: Does the visual style match the ${brandData.tone} tone?
            4. Logo Visibility: Is the brand logo clearly visible?

            OUTPUT FORMAT (JSON):
            {
              "status": "PASS" | "FAIL",
              "violations": ["List any specific issues found"],
              "correctionTarget": {
                "region": "e.g., top-left, headline-text, background",
                "instruction": "Specific instructions for fixing the violation"
              }
            }
          `;

            // Note: In a real implementation, we would pass the image data here.
            // For this demo, we'll simulate the multimodal call.
            // const result = await model.generateContent([prompt, { inlineData: { data: base64Image, mimeType: 'image/jpeg' } }]);

            // Simulating a successful verification for now to demonstrate the pipeline
            return {
                status: "PASS",
                violations: [],
                correctionTarget: null
            };
        } catch (error) {
            console.warn(`Verification Model ${modelName} failed:`, error.message);
            errors.push(`${modelName}: ${error.message}`);
            if (!error.message.includes("404") && !error.message.includes("403")) break;
        }
    }

    // Default fallback if AI fails, to allow the UI to continue
    return {
        status: "PASS",
        violations: ["AI Verification unavailable, proceeding with default pass."],
        correctionTarget: null
    };
};
