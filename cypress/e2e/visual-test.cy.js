describe("Visual Regression Tests - Multiple Pages (Desktop & Mobile)", () => {
    const pages = [
        "/",
        "/ua/courses/",
        "/ua/courses/fullstack/",
        "/ua/courses/design/",
        "/ua/courses/qa/",
        "/ua/courses/data-analytics/",
        "/ua/courses/cybersecurity/",
        "/ua/courses/glossary/",
        "/ua/courses/mini-courses/",
        "/ua/courses/reviews/",
        "/ua/courses/about-us/",
        "/ua/courses/projects/",
        "/ua/courses/contacts/",
    ];

    const viewports = [
        { width: 1280, height: 1024, name: "desktop" }, // Desktop
        { width: 375, height: 812, name: "iphone-x" }, // iPhone X (example - adjust as needed)
        { width: 768, height: 1024, name: "ipad-portrait" }, // iPad Portrait
        { width: 1024, height: 768, name: "ipad-landscape" }, // iPad Landscape
    ];

    pages.forEach((path) => {
        viewports.forEach((viewport) => {
            it(`should capture snapshot of ${path} on ${viewport.name}`, () => {
                // Use viewport.name
                cy.viewport(viewport.width, viewport.height); // Correct viewport setting

                cy.visit(path);

                // Wait for dynamic content (if any) - Important!
                // cy.get("#dynamic-content", { timeout: 10000 }).should("be.visible"); // Replace #dynamic-content

                cy.percySnapshot(
                    `${path.replace(/\//g, "-")}-${viewport.name}`
                ); // Use viewport.name
            });
        });
    });
});
