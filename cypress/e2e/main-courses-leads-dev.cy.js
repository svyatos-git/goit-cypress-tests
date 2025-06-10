describe("Form Submission Tests - Multiple Pages", () => {
    beforeEach(() => {
        Cypress.on("uncaught:exception", (err, runnable) => {
            return false;
        });
    });

    const targetUrl = "https://dev.goit.global/wp/wp-admin/admin-post.php";

    // Define your page configurations
    const pageConfigs = [
        {
            name: "Fullstack Course - UA",
            url: "https://dev.goit.global/ua/courses/fullstack/?cache=no",
            locale: "ua",
        },
        {
            name: "Frontend Course - UA",
            url: "https://dev.goit.global/ua-ru/courses/fullstack/?cache=no",
            locale: "ua-ru",
        },
    ];

    // Helper function to test form submission
    const testFormSubmission = (config) => {
        // Intercept the POST request
        cy.intercept("POST", targetUrl, (req) => {
            req.headers["x-cypress-test"] = "true";
        }).as("formSubmission");

        cy.visit(config.url, (req) => {
            req.headers["x-cypress-test"] = "true";
        });

        cy.url().should("eq", config.url);
        cy.wait(500);

        // Click modal trigger
        cy.get("[data-modal-open]").first().click();
        cy.wait(500);

        // Verify modal is visible
        cy.get("[data-modal]").first().should("be.visible");
        cy.get("body").should("have.class", "scroll-hidden");

        // Fill form fields
        cy.get('[data-modal] input[name="fields[name]"]').first().type("test");
        cy.get('[data-modal] input[name="fields[phone]"]')
            .first()
            .type("0987877676");
        cy.get('[data-modal] input[name="fields[email]"]')
            .first()
            .type("test12@qa.team");

        cy.wait(500);

        // Verify checkbox
        cy.get('input[name="user-policy"]').first().should("be.checked");
        cy.wait(500);

        // Submit form
        cy.get("[data-modal]")
            .first()
            .find("form")
            .within(() => {
                cy.get('button[type="submit"]').click({ force: true });
            });

        cy.wait(4500);

        // Validate submission
        cy.wait("@formSubmission").then((interception) => {
            expect(interception.request).to.not.be.null;

            cy.get(".text[data-text-success]").should("be.visible");
        });
    };

    // Generate tests for each page configuration
    pageConfigs.forEach((config) => {
        it(`sends form submission and checks data for ${config.name}`, () => {
            testFormSubmission(config);
        });
    });
});
