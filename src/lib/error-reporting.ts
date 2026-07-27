type ErrorOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  
  // Log error to console for debugging
  console.error("Error reported:", {
    error,
    context: {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    mechanism: "react_error_boundary",
    handled: false,
    severity: "error",
  });

  // Extract message from error
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);
  
  console.error("Error message:", message);
  console.error("Error stack:", error instanceof Error ? error.stack : undefined);
}
