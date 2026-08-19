Feature: Customer Season Master
  As an admin, I want to manage seasons defined per customer so that orders can be tied to the right season.

  Background:
    Given I am logged in and on the Customer Season Master page

  @customer_season_master @season_validation
  Scenario: Create form validates mandatory fields
    When I click "New Season"
    And I click "Create"
    Then I should see the required field errors for the season form

  @customer_season_master @season_create
  Scenario: Create a customer and a season for it, then edit, approve, and delete that season
    Given I have created a new customer for this season
    When I click "New Season"
    And I select the created customer for the season
    And I fill in the new season form with valid details
    And I click "Create"
    Then the new season should appear in the season list

    When I open the newly created season
    And I toggle the active checkbox
    And I click "Save changes"
    Then the active checkbox should be unchecked
    And the season status should be "Inactive"

    When I select the season row checkbox
    And I click the Approve toolbar button
    Then the season status should be "Approved"

    When I open the newly created season
    And I click the delete icon for the season
    And I confirm the delete
    Then the season should no longer appear in the list

  @customer_season_master @season_edit
  Scenario: Edit an existing season
    When I search seasons for customer "Seed Customer 8"
    And I open the "FW26" season for customer "Seed Customer 8"
    And I update the season description field
    And I click "Save changes"
    Then the season description field should reflect the updated value
