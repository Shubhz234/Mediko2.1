import Vapi from "@vapi-ai/web";

// Validate API key
const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;

if (!apiKey) {
  console.error("VAPI API key is missing. Please set NEXT_PUBLIC_VAPI_API_KEY in your environment variables.");
}

// Create VAPI instance with error handling
export const vapi = new Vapi(apiKey || "");

// Add global error handler for VAPI
if (typeof window !== 'undefined') {
  // Handle unhandled VAPI errors
  vapi.on('error', (error) => {
    console.error('VAPI Global Error:', error);
    
    // Handle specific Krisp processor errors
    if (error?.message?.includes('krisp') || error?.message?.includes('WASM_OR_WORKER_NOT_READY')) {
      console.warn('Krisp processor error detected. Attempting cleanup...');
      
      // Attempt to stop and cleanup VAPI
      try {
        vapi.stop();
      } catch (cleanupError) {
        console.error('Error during VAPI cleanup:', cleanupError);
      }
    }
  });

  // Handle page unload to ensure proper cleanup
  window.addEventListener('beforeunload', () => {
    try {
      if (vapi) {
        vapi.stop();
      }
    } catch (error) {
      console.error('Error during page unload cleanup:', error);
    }
  });
}