# Aparna & Dhruv: wedding invitation website

## Files
    index.html            All the words, events and phone numbers
    css/styles.css        Colours, fonts, layout (colours are at the top)
    js/script.js          Countdown date and music settings (at the top)
    assets/images/        hero.jpg, invitation.jpg, closing.jpg, share-preview.jpg
    assets/fonts/         Fonts (leave as is)
    assets/favicon.svg    Browser tab icon
    originals/            Your photos as received (not used by the site)

No installation or build step. Double-click `index.html` to preview.

## Change text, dates, venues or phone numbers
Open `index.html` in a plain text editor (Notepad, VS Code, or GitHub's pencil button).
Use Find (Ctrl+F), change only the words between tags, and keep the `< >` parts.

- Each event starts with a comment such as `<!-- EVENT: Sagan -->`.
- A phone number appears in `tel:+91...`.
- If the wedding date changes, also update `weddingDateTime` in `js/script.js` and the dates in `index.html`.

## Replace or add photos
Replace a file in `assets/images/` with a new photo of the SAME NAME (`.jpg`, lower case):

| File | Where | Best shape |
|---|---|---|
| hero.jpg | Opening screen | Portrait, faces in the middle, about 1100 px wide |
| invitation.jpg | Invitation message | Portrait, about 900 px wide |
| closing.jpg | Closing section | Square or slightly portrait, about 1200 px wide |

Keep each under about 300 KB (squoosh.app compresses for free). If a face is cut off, find that
image in `index.html` and change `object-position: 50% 65%`: the second number moves the view
up (smaller) or down (bigger) when there is spare height; the first moves it left or right.
Update the `alt="..."` description too. To add an extra photo, copy a whole `<figure class="arched">...</figure>`
block, paste it where you want it and point it to the new file.

## Music
Put your MP3 at `assets/mehndi-te-vavi.mp3` (exact name, lowercase). It tries to play when the page opens.
Most phone browsers block sound until the visitor touches the page, so it then starts on the first tap.
There is no pause button; it stops when the visitor leaves or closes the page.
The whole file repeats, so trim it to the part you want and add a fade-out inside the file (iPhones ignore website volume).

## Publish on GitHub Pages
1. Create a free account at github.com and verify your email.
2. Click **+** (top right) > **New repository**. Name it `aparna-dhruv-wedding`, choose **Public**, tick
   **Add a README**, then **Create repository**.
3. Unzip the folder on your computer. In the repository choose **Add file > Upload files**.
4. Open the unzipped folder, select EVERYTHING INSIDE it (index.html, css, js, assets...) and drag it in.
   `index.html` must be at the top level, not inside another folder. Click **Commit changes**.
5. Go to **Settings > Pages**. Under **Build and deployment**, Source = **Deploy from a branch**,
   Branch = **main**, folder **/ (root)**, then **Save**.
6. Wait (up to 10 minutes). The same Pages screen shows your address:
   `https://YOUR-USERNAME.github.io/aparna-dhruv-wedding/`

### Then, for the WhatsApp link preview
In `index.html` replace `YOUR-USERNAME` (in the `og:image` line near the top) with your GitHub username,
and commit. WhatsApp remembers old previews, so do this BEFORE sending the link to anyone.

## Update after publishing
- Small text change: open the file on GitHub, click the pencil, edit, **Commit changes**.
- New photo or MP3: open the `assets/images` (or `assets`) folder, **Add file > Upload files**, use the same name.
- Wait a few minutes, then refresh (or open in a private window).

## Privacy
Anyone with the link can see the photos, venues and phone numbers, and a public repository also shows
the files to anyone browsing GitHub. The site asks search engines not to list it, which does not make
it private. Check that the family is comfortable with this.

## Google Sites
Not suitable for hosting these files: you cannot upload this folder there. The workable option is to
publish on GitHub Pages first, then in Google Sites: **Pages > + > Full page embed > Embed URL**
and paste your GitHub address.
- The page runs in a frame, so Google Sites adds its own bar and may cause double scrolling;
  "full screen" is relative to the frame.
- Countdown, music and Call buttons may behave differently inside the frame. Test on a real phone.
- Pasting the code into "Embed code" is not recommended: images, fonts and scripts are separate files.
Sharing the GitHub link directly is simpler and better.

## Check before sending
- Open the link on an Android phone and an iPhone.
- Tap every Directions button and confirm the pin is the right venue.
- Tap each Call button and check the music starts.

## Credits
Fonts: Marcellus, Great Vibes, Cormorant Garamond, Mulish, Tiro Devanagari Hindi (SIL Open Font License).
