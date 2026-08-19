Feature: Company Master
  As an admin, I want to manage company / legal-entity root records so every per-factory record traces back to a valid one.

  Background:
    Given I am logged in and on the Company Master page

  @company_master @company_list
  Scenario: Company Master list loads
    Then I should see the company master grid with results

  @company_master @company_search
  Scenario: Search for an existing company
    When I search for company "Saitex Chennai"
    Then I should see "Saitex Chennai" in the company results

  @company_master @company_create
  Scenario: Create a new company with all fields
    When I click "New Company"
    And I fill in the new company form with valid details
    And I click "Create"
    Then the new company should appear in the company list

  @company_master @company_active_toggle
  Scenario: Toggling the active checkbox updates the company's status in the list
    Given I have created a company to toggle
    When I open the company to toggle
    And I toggle the active checkbox
    And I click "Save changes"
    Then the active checkbox should be unchecked
    And the company to toggle's status should be "Inactive" in the list

    When I open the company to toggle
    And I toggle the active checkbox
    And I click "Save changes"
    Then the company to toggle's status should be "Active" in the list

  @company_master @company_edit
  Scenario: Edit an existing company's name
    When I search for company "SJP-1"
    And I open the company "SJP-1"
    And I update the company name field
    And I click "Save changes"
    And I refresh the company list
    And I search for the updated company name
    Then the updated company name should appear in the company results

  @company_master @company_cancel
  Scenario: Cancel returns to the list from both the create and edit forms
    When I click "New Company"
    And I click "Cancel"
    Then I should be back on the company list

    When I search for company "SAITEX-HQ"
    And I open the company "Saitex International Holdings"
    And I click "Cancel"
    Then I should be back on the company list

  @company_master @company_validation
  Scenario: Create form validates mandatory fields and rejects duplicate codes
    When I click "New Company"
    And I click "Create"
    Then I should see the company required field errors
    When I click "Cancel"

    When I click "New Company"
    And I fill in the new company form with a duplicate company code
    And I click "Create"
    Then I should see the duplicate company code error
    When I click "Cancel"
