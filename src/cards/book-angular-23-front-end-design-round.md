# Book · Front end design round
track: angular
order: 62
tags: book
source: Shan's Angular Book (Books section)

How do you approach a front end design question? :: 1. Clarify users, features, data size and devices. 2. Draw the component tree. 3. Decide what state is local, shared or server state. 4. Define the API shape. 5. Cover loading, empty and error states. 6. Discuss performance, accessibility, security and testing.
  > Simple: Do not start with libraries. Spend the first minutes asking questions, say your assumptions aloud and build the simplest working design before improving it. Mention what you would leave for later. Interviewers reward structured thinking.
  > 🎤 **Say it in the interview:** I start by clarifying requirements, then components, state, data contracts, failure cases and quality concerns.
  > ❓ **Likely follow-up:** What if you do not know a technology they mention? Say so, then explain how you would evaluate it.
Design an autocomplete search :: Debounce typing, cancel old requests, cache results, support keyboard use and show loading, empty and error states.
  > `user types`
  > `debounce`
  > `300 ms`
  > `check cache`
  > `request and`
  > `cancel old`
  > Simple: Discuss: a minimum number of characters; ignoring or aborting stale responses so results match the current text; highlighting the match without injecting raw HTML; arrow keys, Enter and Escape; announcing result counts to screen readers; and limiting results on the server.
  > 🎤 **Say it in the interview:** The key concerns are request volume, ordering of responses, caching and keyboard accessibility.
  > ❓ **Likely follow-up:** How do you handle a slow network? Keep old results visible with a loading mark, and offer retry on failure.
Design an infinite scrolling feed :: Load pages by cursor, detect the end with IntersectionObserver and render only visible rows (virtualisation) for large lists.
  > Simple: A cursor (the id of the last item) is safer than page numbers, because new posts shift pages and cause repeats. Keep scroll position when the user returns, reserve image space to avoid jumping and provide a "Load more" button for keyboard users.
  > 🎤 **Say it in the interview:** I use cursor pagination, an intersection observer and virtualisation, with care for scroll restoration.
  > ❓ **Likely follow-up:** Why not listen to scroll events? They fire constantly; the observer is cheaper.
Design a large file upload :: Split into chunks, upload with progress, retry failed chunks and resume. Prefer uploading directly to storage with a short lived signed URL.
  > `choose file`
  > `ask API for`
  > `signed URL`
  > `upload chunks`
  > `to storage`
  > `commit`
  > Simple: Validate type and size in the browser for convenience and again on the server for safety. Sending a huge file through your API ties up memory and connections, so let storage receive it. Show per file progress, allow cancel and warn before leaving the page.
  > 🎤 **Say it in the interview:** Chunked, resumable uploads direct to storage using time limited permissions, with server side validation.
  > ❓ **Likely follow-up:** Which Azure feature fits? Blob Storage with a SAS token and block upload. CHAPTER 24
