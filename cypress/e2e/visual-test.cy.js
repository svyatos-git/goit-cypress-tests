describe("Visual Regression Tests - Multiple Pages (Desktop & Mobile, All Languages)", () => {
    const pagePaths = [
        "/",
        "/courses/",
        "/courses/fullstack/",
        "/courses/design/",
        "/courses/qa/",
        "/courses/data-analytics/",
        "/courses/cybersecurity/",
        "/glossary/",
        "/mini-courses/",
        "/reviews/",
        "/about-us/",
        "/projects/",
        "/contacts/",
    ];

    const languages = ["ua", "ua-ru", "tr"];

    const viewports = [
        { width: 1280, height: 1024, name: "desktop" },
        { width: 375, height: 812, name: "iphone-x" },
        { width: 768, height: 1024, name: "ipad-portrait" },
        { width: 1024, height: 768, name: "ipad-landscape" },
        // ... other viewports
    ];

    languages.forEach((lang) => {
        // Loop through languages
        pagePaths.forEach((path) => {
            // Loop through paths
            viewports.forEach((viewport) => {
                // Loop through viewports
                const fullPath = `/${lang}${path}`; // Construct the full URL path
                it(`should capture snapshot of ${fullPath} on ${viewport.name}`, () => {
                    cy.viewport(viewport.width, viewport.height);
                    cy.visit(fullPath);

                    // Wait for dynamic content (if any)
                    // cy.get("#dynamic-content", { timeout: 10000 }).should("be.visible");

                    cy.percySnapshot(
                        `${fullPath.replace(/\//g, "-")}-${viewport.name}`
                    );
                });
            });
        });
    });
});
