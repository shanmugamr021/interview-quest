// Types for the parts of Google Identity Services this app uses.
interface GoogleTokenResponse { access_token?: string; expires_in?: number; error?: string }
interface GoogleTokenClient { requestAccessToken(o?: { prompt?: string }): void }

interface Window {
  google?: {
    accounts: {
      id?: {
        initialize(c: { client_id: string; callback: (r: { credential: string }) => void; auto_select?: boolean }): void
        renderButton(el: HTMLElement, o: { theme?: string; size?: string; shape?: string; text?: string; width?: number }): void
        disableAutoSelect?: () => void
      }
      oauth2: {
        hasGrantedAllScopes(r: GoogleTokenResponse, ...scopes: string[]): boolean
        initTokenClient(c: { client_id: string; scope: string; callback: (r: GoogleTokenResponse) => void; error_callback?: (e: { type: string }) => void }): GoogleTokenClient
      }
    }
  }
}
