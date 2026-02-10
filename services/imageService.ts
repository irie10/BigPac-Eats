

import { GoogleGenAI, GenerateContentResponse } from '@google/genai';

/**
 * Converts a Blob or File object to a base64 encoded string.
 * @param blob The Blob or File object to convert.
 * @returns A Promise that resolves with the base64 encoded string.
 */
export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // The result includes "data:image/png;base64,", we only need the base64 part
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Checks if an API key has been selected and, if not, prompts the user to select one.
 * @returns A Promise that resolves to true if a key is available, false if the user cancels or an error occurs.
 */
export async function ensureApiKeySelected(): Promise<boolean> {
  // Check if window.aistudio exists and has the required functions
  if (typeof window !== 'undefined' && (window as any).aistudio && typeof (window as any).aistudio.hasSelectedApiKey === 'function' && typeof (window as any).aistudio.openSelectKey === 'function') {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      console.warn('No API key selected. Opening key selection dialog.');
      await (window as any).aistudio.openSelectKey();
      // Assume success after triggering openSelectKey, as per guidelines.
      // The new GoogleGenAI instance will pick up the updated key.
      return true;
    }
    return true; // Key already selected
  } else {
    console.error('window.aistudio or its functions are not available for API key selection.');
    // In a production environment, this might mean falling back to a default,
    // or showing a different error. For this app, we'll indicate an error.
    return false;
  }
}

/**
 * Processes an image with the Gemini Vision model.
 * @param base64ImageData The base64 encoded image data.
 * @param mimeType The MIME type of the image (e.g., 'image/png', 'image/jpeg').
 * @param promptText The text instructions for the AI.
 * @returns A Promise resolving to the processed image URL (data URI) and any accompanying text, or null on failure.
 */
export async function processImageWithAI(
  base64ImageData: string,
  mimeType: string,
  promptText: string,
): Promise<{ imageUrl: string; textResponse: string | null } | null> {
  // Ensure an API key is selected before proceeding.
  const isApiKeyReady = await ensureApiKeySelected();
  if (!isApiKeyReady) {
    throw new Error("API key not selected or AISTudio functions unavailable. Please select an API key from a paid GCP project.");
  }

  // Create a new GoogleGenAI instance to ensure the latest API key is used
  // (important for the race condition mitigation as per guidelines).
  const aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY || 'YOUR_GEMINI_API_KEY' });
  const imageModel = 'gemini-3-pro-image-preview'; // High-quality image generation/editing model

  try {
    const response: GenerateContentResponse = await aiInstance.models.generateContent({
      model: imageModel,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: promptText,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1", // Default to 1:1, can be made configurable
          imageSize: "4K" // Always set to 4K as per requirement
        }
      }
    });

    let generatedImageUrl: string | null = null;
    let textResponse: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          // Assuming the output is also PNG, but it could be dynamic
          generatedImageUrl = `data:image/png;base64,${part.inlineData.data}`;
        } else if (part.text) {
          textResponse = part.text;
        }
      }
    }

    if (generatedImageUrl) {
      return { imageUrl: generatedImageUrl, textResponse: textResponse };
    } else {
      console.warn('AI response did not contain an image or text for the image request:', response);
      // If the AI sometimes returns only text, we should handle that gracefully
      if (textResponse) {
        return { imageUrl: '', textResponse: "The AI processed your request but returned only text: " + textResponse };
      }
      throw new Error('AI response did not contain an image or usable text.');
    }
  } catch (error: any) {
    // Check if the error is due to an unselected API key (as per Veo guidelines)
    if (error.message && error.message.includes("Requested entity was not found.")) {
      console.error("API call failed: Requested entity was not found. This might indicate an issue with the selected API key. Please re-select a paid API key.");
      // Potentially re-prompt for key selection or show a user-friendly message
      // await (window as any).aistudio.openSelectKey(); // This would reopen the dialog
      throw new Error("Please select an API key from a paid GCP project for image generation.");
    }
    console.error('Error processing image with AI:', error);
    throw new Error(`Failed to process image with AI: ${error.message || 'Unknown error'}`);
  }
}