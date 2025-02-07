describe("Visual Regression Tests - Multiple Pages (Desktop & Mobile, Specific Locales)", () => {
    const pageConfigs = [
        { path: "/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/fullstack/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/design/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/qa/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/data-analytics/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/cybersecurity/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/glossary/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/mini-courses/", languages: ["ua", "ua-ru"] }, // Only ua and ua-ru
        { path: "/reviews/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/about-us/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/projects/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/contacts/", languages: ["ua", "ua-ru", "tr"] },
    ];

    const viewports = [
        { width: 1280, height: 1024, name: "desktop" },
        { width: 375, height: 812, name: "iphone-x" },
        { width: 768, height: 1024, name: "ipad-portrait" },
        { width: 1024, height: 768, name: "ipad-landscape" },
    ];

    pageConfigs.forEach((pageConfig) => {
        const { path, languages } = pageConfig;

        languages.forEach((lang) => {
            viewports.forEach((viewport) => {
                const fullPath = `/${lang}${path}`;
                it(`should capture snapshot of ${fullPath} on ${viewport.name}`, () => {
                    cy.viewport(viewport.width, viewport.height);
                    cy.visit(fullPath);

                    // Wait for dynamic content (if any) -  CRUCIAL!
                    // Replace "#dynamic-content" with the actual selector for your dynamic content
                    // cy.get("#dynamic-content", { timeout: 10000 }).should("be.visible");

                    cy.percySnapshot(
                        `${fullPath.replace(/\//g, "-")}-${viewport.name}`
                    );
                });
            });
        });
    });
});
