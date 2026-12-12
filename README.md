# My first web server | IS 117
Local draft based on the six-part IS 117 reference: https://github.com/kaw393939/is117-basic-web-server

1. Check Node (22+) with node --version and npm with npm --version.
2. Install locked dependencies with npm ci.
3. Run npm start, open http://127.0.0.1:3000 and stop with Ctrl+C.
4. Check / and /about for 200; /missing-page must return 404.
5. Run npm test to start a temporary local test server automatically.
6. To see a deliberate failure, temporarily expect 200 for /missing-page, run the tests, then restore 404. Three tests should pass after restoring.

AI assisted with drafting and technical checks. The three tests verify the status code and response text for the home page, about page, and fallback route.
