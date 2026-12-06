# Wellness Central – Community Wellbeing Hub (prototype)

505IT HCI and Web Development – Part B website prototype.

## How to view
- **Quickest:** double-click `index.html`. It opens in your browser with no setup or internet.
- **In VS Code:** File > Open Folder > choose this folder, install the "Live Server" extension,
  then click **Go Live** (bottom-right). The site opens at http://127.0.0.1:5500 and refreshes when you save.
- **Mobile view:** press F12 in the browser, then Ctrl+Shift+M, or make the window narrow.

## Folder structure
```
wellbeing hub/
├── index.html          Home: main actions, "How can we help you today?", upcoming events,
│                       quick relaxation, news & success stories, urgent help
├── services.html       Service directory: topic filters, search with result counts, details pop-up
├── events.html         Events: month calendar, type and "fits around my day" filters,
│                       event cards with View details and Book
├── booking.html        Book an event or a one-to-one appointment: numbered steps,
│                       live booking summary
├── confirmation.html   Booking confirmation with "Add to my calendar"
├── contact.html        Urgent help, contact options, form, opening hours, FAQ
├── css/style.css       All styles (mobile-first)
├── js/script.js        All JavaScript, in numbered sections
└── images/
    ├── logo.webp                     Header logo
    ├── favicon.png                   Browser tab icon
    ├── home.webp, home-small.webp    Homepage photo (large and phone sizes)
    ├── services.webp, services-small.webp
    ├── events.webp, events-small.webp
    ├── booking.webp, booking-small.webp
    └── contact.webp, contact-small.webp
```
Pictures are in WebP format with a smaller copy of each for phones; the browser picks the right size.

## Things to try
1. Home: use **Find a service** or **See upcoming events**, or try the breathing exercise under Quick relaxation.
2. Services: choose a topic, search "debt", select **Details**, then press Esc to close. Search "zzz" to see the no-results message.
3. Events: pick a highlighted day on the calendar, select **View details** on an event, then **Book**.
4. Booking: press **Confirm booking** with empty fields to see the error messages, then complete it.
   Switch to **A one-to-one appointment** to choose a day and time. The step bar shows which step you're on.
5. Confirmation: shows your reference number and booking details, and **Add to my calendar**.
6. **Display settings** (top right): larger text and high contrast.
7. Below 960px wide, the menu becomes a **Menu** button.

Nothing is stored on a server or sent anywhere; bookings and messages are simulated.
Phone numbers for the hub use Ofcom's range reserved for drama, so they don't belong to anyone.

## Prototype maintenance checks
- JavaScript syntax checked with `node --check js/script.js`.
- Static HTML check covered local `href`/`src` paths and duplicate IDs across all six pages. No missing local paths or duplicate IDs found.
- Browser checks still to perform: keyboard-only form navigation, reduced-motion booking steps, malformed confirmation URL, and long confirmation text at 320px width.

## Commit workflow
Commit history from December 2026 onward records the design process as it happens.

- **One change per commit.** For example, one page section, one bug fix, or one accessibility improvement.
- **Commit at least once per work session**, and push to GitHub at the end of it.
- **Subject line:** a verb plus what changed, in under 60 characters (`Add FAQ accordion to contact page`).
- **Body:** why the change was made, such as user feedback, a test result, or a design principle.
- The template in `.gitmessage` shows this format when you run `git commit` without `-m`.

Quick routine:
```
git add -A
git commit
git push
```
