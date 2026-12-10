/* Zak Lord — C launcher for the JS-powered, single-screen TV experience.
   Build: cc site.c -o site
   Run:   ./site > index.html
   The browser interface and interactions are implemented in app.js. */
#include <stdio.h>
int main(void) {
    puts("<!doctype html>");
    puts("<html lang=\"en\">");
    puts("<head>");
    puts("  <meta charset=\"utf-8\">");
    puts("  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">");
    puts("  <meta name=\"theme-color\" content=\"#10091a\">");
    puts("  <meta name=\"description\" content=\"Zak Lord — a first-person purple-lit retro gaming room.\">");
    puts("  <title>Zak Lord — Insert Disc</title>");
    puts("</head>");
    puts("<body>");
    puts("  <noscript>This experience needs JavaScript enabled.</noscript>");
    puts("  <script src=\"app.js\"></script>");
    puts("</body>");
    puts("</html>");
    return 0;
}
