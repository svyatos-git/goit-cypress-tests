describe("Visual Regression Tests - Multiple Pages (Desktop & Mobile, Specific Locales)", () => {
    const pageConfigs = [
        { path: "/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/fullstack/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/design/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/qa/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/data-analytics/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/courses/cybersecurity/", languages: ["ua", "ua-ru"] },
        { path: "/courses/python-ds/", languages: ["ua", "ua-ru"] },
        { path: "/courses/bootcamp/", languages: ["ua-ru"] },
        { path: "/courses/frontend/", languages: ["ua-ru"] },
        { path: "/courses/python/", languages: ["ua-ru"] },
        { path: "/courses/data-analytics/", languages: ["ua-ru"] },
        { path: "/courses/smm/", languages: ["ua-ru"] },
        { path: "/courses/pm/", languages: ["ua-ru"] },
        { path: "/courses/traffic-manage/", languages: ["ua-ru"] },
        { path: "/courses/power-bi/", languages: ["ua-ru"] },
        { path: "/courses/business-analyst/", languages: ["ua-ru"] },
        { path: "/courses/recruitment/", languages: ["ua-ru"] },
        { path: "/courses/affiliate-manager/", languages: ["ua-ru"] },
        { path: "/glossary/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/mini-courses/", languages: ["ua"] },
        { path: "/reviews/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/about-us/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/projects/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/contacts/", languages: ["ua", "ua-ru", "tr"] },
        { path: "/articles/", languages: ["ua", "ua-ru", "tr"] },
        {
            path: "/articles/shcho-take-neyrohrafika-i-iak-vona-pratsiuie/",
            languages: ["ua"],
        },
        { path: "/blog/", languages: ["ua", "ua-ru"] },
        { path: "/blog/career-in-qa/", languages: ["ua"] },
        { path: "/vacancies/", languages: ["ua"] },
        { path: "/mentor-school/", languages: ["ua", "ua-ru"] },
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
