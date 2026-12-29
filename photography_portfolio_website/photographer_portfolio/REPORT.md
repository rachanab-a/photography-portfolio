# Photography Portfolio Website – Project Report

## 1. Aim
To design and develop a responsive, multi-page photography portfolio website using HTML5, CSS3, JavaScript and jQuery. The site presents a photographer's work, biography/resume, service packages and a contact form.

## 2. Technologies Used
- HTML5 semantic elements: `header`, `nav`, `main`, `section`, `article`, `form`, `footer`
- CSS3: external stylesheet, grid/flex layouts, consistent colour theme and responsive media queries
- JavaScript: client-side form validation and automatic date/year display
- jQuery: slideshow fade transition, content fade-in, gallery filtering and mobile navigation slide toggle

## 3. Page Structure
```text
Home (index.html)
 ├── Header + common navigation
 ├── Hero slideshow
 ├── Introduction
 └── Featured photography categories

Gallery (gallery.html)
 ├── Common navigation
 ├── Category filter buttons
 └── Responsive image gallery

About (about.html)
 ├── Photographer introduction
 └── Bio-data and resume

Pricing (pricing.html)
 └── Package comparison table

Contact (contact.html)
 ├── Contact information
 └── Enquiry form with validation
```

## 4. Implementation
All five pages share the same navigation bar and footer. `style.css` controls the shared colour palette, typography, layout and mobile breakpoints. `script.js` contains the interactive features. Images are loaded from Unsplash URLs and therefore require an internet connection.

## 5. JavaScript and jQuery Features
1. Contact form validation checks name, email format and message.
2. Current year is inserted dynamically in the footer.
3. Home page slideshow changes images automatically with jQuery `fadeOut()` and `fadeIn()`.
4. Page content uses `fadeIn()`.
5. Gallery category buttons use `fadeIn()` and `fadeOut()`.
6. Mobile navigation uses `slideToggle()`.

## 6. Screenshots
Capture screenshots after opening the site in a browser:
- Home page: `index.html`
- Gallery page with a category selected: `gallery.html`
- About page showing Bio-data and Resume: `about.html`
- Pricing table: `pricing.html`
- Contact form: `contact.html`

Insert the screenshots in this section before final submission.

## 7. Hosting and Live Link
The project is prepared for static hosting. To publish using GitHub Pages:
1. Create or sign in to a GitHub account.
2. Create a public repository, for example `photography-portfolio`.
3. Upload all five HTML files, `style.css`, `script.js` and the `assets` folder (if used).
4. Open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
6. Wait for deployment. GitHub displays the live URL in the Pages section. It will usually look like `https://YOUR-USERNAME.github.io/photography-portfolio/`.
7. Paste the actual live URL here: **Live website link: [Add your deployed URL]**

## 8. Conclusion
The project demonstrates a responsive multi-page portfolio website with semantic HTML, external CSS, a pricing table, a validated enquiry form, image content, JavaScript interactions and jQuery effects. The About page includes sample Bio-data and resume details. Replace the sample photographer identity, contact details and prices with approved project details before submission.
