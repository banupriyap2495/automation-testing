Feature: Techpack Type
  As an admin, I want to manage techpack types so demand/forecast validation rules stay accurate per type.

  Background:
    Given I am logged in and on the Techpack Type page

  @techpack_master @techpack_list
  Scenario: Techpack Type list loads
    Then I should see the techpack type grid with results

  @techpack_master @techpack_search
  Scenario: Search for an existing techpack type
    When I search for techpack type "Development"
    Then I should see "Development" in the techpack type results

  @techpack_master @techpack_create
  Scenario: Create a techpack type, toggle its demand validation, then delete it
    When I click "New Techpack Type"
    And I fill in the new techpack type form with valid details
    And I click "Create"
    Then the new techpack type should appear in the list
    And the new techpack type's demand validation should show "No"

    When I open the newly created techpack type
    And I toggle skip demand validation
    And I click "Save changes"
    Then the new techpack type's demand validation should show "Yes" in green

    When I open the newly created techpack type
    And I delete the techpack type
    Then the techpack type should no longer appear in the list

  @techpack_master @techpack_validation
  Scenario: Create form validates mandatory fields, rejects duplicate codes, and Close returns to the list
    When I click "New Techpack Type"
    And I click "Create"
    Then I should see the techpack type required field errors
    When I click "Close"
    Then I should be back on the techpack type list

    When I click "New Techpack Type"
    And I fill in the new techpack type form with a duplicate code
    And I click "Create"
    Then I should see the duplicate techpack type code error
    When I click "Close"
