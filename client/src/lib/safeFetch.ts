/**
 * Safe fetch utility that handles HTML responses gracefully
 * Prevents "Unexpected token '<'" JSON parsing errors
 */

interface SafeFetchOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
  credentials?: RequestCredentials;
}

interface SafeFetchResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
  isAuthError?: boolean;
  needsLogin?: boolean;
}

export async function safeFetch<T = any>(
  url: string, 
  options: SafeFetchOptions = {}
): Promise<SafeFetchResponse<T>> {
  try {
    const {
      method = 'GET',
      headers = {},
      body,
      credentials = 'include'
    } = options;

    // Prepare request
    const requestOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      credentials,
      body: body ? JSON.stringify(body) : undefined
    };

    // Make request
    const response = await fetch(url, requestOptions);
    
    // Check Content-Type to determine response format
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const isHtml = contentType.includes('text/html');

    // Handle HTML responses (usually auth redirects or error pages)
    if (isHtml) {
      console.warn(`Received HTML response from ${url}, likely authentication redirect`);
      
      if (response.status === 401 || response.status === 403) {
        return {
          success: false,
          error: 'Authentication required',
          statusCode: response.status,
          isAuthError: true,
          needsLogin: true
        };
      }

      return {
        success: false,
        error: 'Server returned HTML instead of JSON. Please refresh the page and try again.',
        statusCode: response.status,
        isAuthError: response.status === 401 || response.status === 403
      };
    }

    // Handle authentication errors
    if (response.status === 401) {
      return {
        success: false,
        error: 'Authentication required',
        statusCode: response.status,
        isAuthError: true,
        needsLogin: true
      };
    }

    // Handle success responses
    if (response.ok) {
      if (isJson) {
        const data = await response.json();
        return {
          success: true,
          data,
          statusCode: response.status
        };
      } else {
        // Non-JSON success response (like plain text)
        const text = await response.text();
        return {
          success: true,
          data: text as any,
          statusCode: response.status
        };
      }
    }

    // Handle error responses
    let errorMessage = `Request failed with status ${response.status}`;
    
    if (isJson) {
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch (jsonError) {
        // If JSON parsing fails, use status text
        errorMessage = response.statusText || errorMessage;
      }
    } else {
      try {
        const errorText = await response.text();
        // If we get HTML error page, show generic message
        if (errorText.includes('<!DOCTYPE') || errorText.includes('<html>')) {
          errorMessage = `Server error (${response.status}). Please try again.`;
        } else {
          errorMessage = errorText || errorMessage;
        }
      } catch (textError) {
        errorMessage = response.statusText || errorMessage;
      }
    }

    return {
      success: false,
      error: errorMessage,
      statusCode: response.status,
      isAuthError: response.status === 401 || response.status === 403
    };

  } catch (networkError: any) {
    console.error('Network error in safeFetch:', networkError);
    
    // Check for JSON parsing errors specifically
    if (networkError.message && networkError.message.includes('Unexpected token')) {
      return {
        success: false,
        error: 'Server response format error. Please refresh and try again.',
        statusCode: 0,
        isAuthError: true // Treat as auth error since it's likely a login redirect
      };
    }

    return {
      success: false,
      error: networkError.message || 'Network error occurred',
      statusCode: 0
    };
  }
}

/**
 * Convenience method for payment-related requests
 */
export async function safePaymentFetch<T = any>(
  url: string,
  options: SafeFetchOptions = {}
): Promise<SafeFetchResponse<T>> {
  // Ensure credentials are always included for payment requests
  const paymentOptions = {
    ...options,
    credentials: 'include' as RequestCredentials,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  };
  
  const result = await safeFetch<T>(url, paymentOptions);
  
  // Enhanced error handling for payment requests
  if (!result.success && result.isAuthError) {
    console.warn('Payment request failed due to authentication - credentials may be missing or expired');
  }
  
  return result;
}