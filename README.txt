

=== Recipe Card Generator - Setup and Testing Instructions ===

OVERVIEW:
This is a single-page web application that allows users to create, customize, and print recipe cards. The application features live preview, multiple themes, and mobile-responsive design.

FILES INCLUDED:
- index.html         (Main HTML structure)
- styles.css         (All CSS styling and themes)
- script.js          (JavaScript functionality)
- README.txt         (This file)
- submission_notes.txt (Project documentation)

HOW TO RUN:
1. Ensure all files are in the same directory
2. Open index.html in a web browser (Chrome, Firefox, Safari, Edge)
3. The application will load automatically with a sample recipe

BROWSER REQUIREMENTS:
- Modern web browser with JavaScript enabled
- Tested on: Chrome 120+, Firefox 115+, Safari 16+, Edge 120+
- Mobile browsers supported
- No internet connection required (all code is local)

FEATURES TO TEST:

1. RECIPE INPUT FORM:
   - Enter recipe name in the "Recipe Name" field
   - Set prep time, cook time, and servings (numbers only)
   - Add multiple ingredients using the "+ Add Ingredient" button
   - Add multiple instruction steps using the "+ Add Instruction" button
   - Remove items using the "×" button next to each field
   - All changes should appear instantly in the preview

2. LIVE PREVIEW:
   - Recipe card updates automatically as you type
   - Total time calculates automatically (prep + cook time)
   - Ingredients display as bullet points
   - Instructions display as numbered list
   - Empty states show placeholder text

3. THEME SWITCHING:
   - Use dropdown in header to switch between themes:
     * Classic: Clean white background with blue accents
     * Modern: Gradient header with modern styling
     * Rustic: Warm brown/tan color scheme with serif font
   - Theme changes apply instantly to preview

4. PRINT FUNCTIONALITY:
   - Click "Print Recipe Card" button
   - Print dialog should open
   - Print preview shows only recipe card (form is hidden)
   - All themes print correctly in black and white

5. SAMPLE RECIPE:
   - Click "Reset to Sample" to load chocolate chip cookies recipe
   - Use this to test all features quickly

6. MOBILE RESPONSIVENESS:
   - Resize browser window or test on mobile device
   - Layout switches to single column on tablets/phones
   - Form inputs remain usable on small screens
   - Touch-friendly buttons and inputs

KEYBOARD ACCESSIBILITY:
- Tab through all form fields
- Use Tab to navigate add/remove buttons
- Press Ctrl+Enter (Cmd+Enter on Mac) in ingredient/instruction fields to add new item
- All interactive elements have visible focus indicators

TESTING CHECKLIST:

□ Application loads without errors (check browser console)
□ Sample recipe displays correctly on load
□ Recipe name updates preview in real-time
□ Time and servings update preview correctly
□ Can add multiple ingredients
□ Can add multiple instructions  
□ Remove buttons work (keeps at least one field)
□ All three themes work correctly
□ Print button opens print dialog
□ Print preview shows only recipe card
□ Reset to sample button restores default content
□ Mobile layout works on narrow screens
□ No console errors during any operation
□ Form is keyboard accessible
□ Works offline (no network requests)

TROUBLESHOOTING:

Issue: Recipe card doesn't update when typing
Solution: Check browser console for JavaScript errors

Issue: Print doesn't work
Solution: Ensure pop-ups are not blocked in browser settings

Issue: Themes don't change appearance  
Solution: Clear browser cache and reload page

Issue: Mobile layout looks broken
Solution: Check that viewport meta tag is present in HTML

Issue: Add/Remove buttons don't work
Solution: Ensure JavaScript is enabled in browser

PERFORMANCE NOTES:
- Application responds instantly to user input
- No network requests (fully offline)
- Lightweight: ~15KB total file size
- Works smoothly on low-end devices

BROWSER CONSOLE:
Open browser developer tools (F12) and check Console tab for any error messages. The application should run without any errors or warnings.

For best experience:
- Use a modern browser with JavaScript enabled
- Test print functionality with actual printer or PDF export
- Try all three themes to see visual differences
- Test on both desktop and mobile screen sizes