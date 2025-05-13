describe("Form Submission Tests", () => {
    beforeEach(() => {
        // Ignore uncaught exceptions in Cypress
        Cypress.on("uncaught:exception", (err, runnable) => {
            return false;
        });
    });

    const expectedPhone = "0987877676"; // Default to UA if locale not found
    const targetUrl = "https://goit.global/wp/wp-admin/admin-post.php";

    it(`sends form submission and checks data for locale`, () => {
        // Intercept the POST request
        cy.intercept("POST", targetUrl, (req) => {
            // Add the custom header to the POST request
            req.headers["x-cypress-test"] = "true";
        }).as("formSubmission");

        cy.on("uncaught:exception", (err, runnable) => {
            // Returning false here prevents Cypress from failing the test
            return false;
        });

        cy.visit(
            "https://goit.global/ua/courses/fullstack/?cache=no",
            (req) => {
                // Add the custom header to the POST request
                req.headers["x-cypress-test"] = "true";
            }
        );
        

        // Click on the first product card's link
        // cy.get(".product-card:nth-child(2)").find("a").click();
        // Verify that the URL is correct
        cy.url().should(
            "eq",
            "https://goit.global/ua/courses/fullstack/?cache=no"
        );

        cy.wait(500);

        // Click on the button that triggers the modal opening
        cy.get("[data-modal-open]").first().click();

        cy.wait(500);

        // Ensure the modal is visible after clicking the button
        cy.get("[data-modal]").first().should("be.visible");

        // Ensure that the body class for modal open is applied
        cy.get("body").should("have.class", "scroll-hidden");

        // Fill in the form fields within the modal
        cy.get('[data-modal] input[name="fields[name]"]').first().type("test");
        cy.get('[data-modal] input[name="fields[phone]"]')
            .first()
            .type("0987877676");
        cy.get('[data-modal] input[name="fields[email]"]')
            .first()
            .type("test12@qa.team");

        cy.wait(500);

        // Verify that the checkbox is checked
        cy.get('input[name="user-policy"]').first().should("be.checked");

        cy.wait(500);

        cy.get("[data-modal]")
            .first()
            .find("form")
            .within(() => {
                cy.get('button[type="submit"]').click({ force: true });
            });

        // Submit the form
        // cy.get("[data-modal] button.main-btn.btn").first().click({ force: true });

        cy.wait(4500);

        // Wait for the request and validate
        cy.wait("@formSubmission").then((interception) => {
            // Ensure we have a request
            expect(interception.request).to.not.be.null;

            const formData = interception.request.body;

            // Perform assertions
            expect(formData["fields[name]"]).to.eq(
                "test",
                "Name doesn't match the expected value"
            );

            // expect(formData["fields[phone]"]).to.eq(
            //     expectedPhone,
            //     "Phone doesn't match the expected value"
            // );
            // expect(formData["fields[email]"]).to.eq(
            //     "test12@qa.team",
            //     "Email doesn't match the expected value"
            // );

            // Validate product name length
            // expect(formData["fields[product_name]"]).to.not.be.null;
            // expect(formData["fields[product_name]"].length).to.be.at.least(
            //     8,
            //     "Product name has an invalid length"
            // );

            // Validate product ID length
            // expect(formData["fields[product_id]"]).to.not.be.null;
            // expect(formData["fields[product_id]"].length).to.be.at.least(
            //     8,
            //     "Product ID has an invalid length"
            // );
        });
    });
});
