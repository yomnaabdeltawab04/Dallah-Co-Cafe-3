# Dark Mode Toggle Feature - BUILD PLAN

**Feature:** Add a Dark Mode toggle to the website, allowing users to switch between light and dark themes. User preference is saved using localStorage.

## Steps:

1. **Create toggle button in HTML**
   - Add a button element in the header with id `dark-mode-toggle`.
   - Ensure the button is visible and accessible.

2. **Write initial CSS for dark mode**
   - Define a `.dark-mode` class that inverts background and text colors.
   - Test by manually adding the class to `<body>`.

3. **Add JS function to toggle dark mode**
   - Write a function that toggles `.dark-mode` on the `<body>` when the button is clicked.

4. **Persist user preference in localStorage**
   - Update JS to save user preference (`dark` or `light`) when toggled.

5. **Load user preference on page load**
   - On page load, read localStorage and apply `.dark-mode` if saved.

6. **Add transition effect**
   - Smoothly animate background and text color change for better UX.

7. **Test full workflow**
   - Test toggling, persistence, and page reload behavior.