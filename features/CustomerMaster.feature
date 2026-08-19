Feature: Customer Master
  As an admin, I want to manage customer master records so that buyer and brand data used for orders stays accurate.

  Background:
    Given I am logged in and on the Customer Master page

  @customer_master @customer_list
  Scenario: Customer Master list loads
    Then I should see the customer master grid with results

  @customer_master @customer_search
  Scenario: Search for an existing customer
    When I search for customer "ACME Apparel"
    Then I should see "ACME Apparel" in the results

  @customer_master @customer_create
  Scenario: Create a new customer, then edit that same customer
    When I click "New Customer"
    And I fill in the new customer form with valid details
    And I click "Create"
    Then the new customer should appear in the customer list
    When I record the generated customer code
    And I open the newly created customer
    And I update the contact person field
    And I toggle the active checkbox
    And I click "Save changes"
    Then the contact person field should reflect the updated value
    And the active checkbox should be unchecked
    When I search using the recorded customer code
    Then the created customer should appear in the customer list

  @customer_master @customer_edit
  Scenario: Edit an existing customer
    When I search for customer "ACME Apparel"
    And I open the customer "ACME Apparel"
    And I update the contact person field
    And I click "Save changes"
    Then the contact person field should reflect the updated value

  @customer_master @customer_validation
  Scenario: Create form validates mandatory fields and field formats
    When I click "New Customer"
    And I click "Create"
    Then I should see the required field errors
    When I click "Cancel"

    When I click "New Customer"
    And I fill in the new customer form with an invalid phone, website, and fax
    And I click "Create"
    Then I should see the invalid phone number error
    And I should see the invalid website error
    And I should see the invalid fax number error
    When I fill in the new customer form with an invalid email
    And I click "Create"
    Then the email field should be invalid
    When I click "Cancel"

    Then no customer should be created
