Feature: GMT Waist Master
  As an admin, I want to manage garment waist codes so that size charts and techpack measurements stay consistent.

  Background:
    Given I am logged in and on the GMT Waist Master page

  @gmt_waist_master @gmt_waist_list
  Scenario: GMT Waist Master list loads
    Then I should see the waist master grid with results

  @gmt_waist_master @gmt_waist_search
  Scenario: Search for an existing waist code
    When I search for waist "W26"
    Then I should see "W26" in the waist results

  @gmt_waist_master @gmt_waist_create
  Scenario: Create a new waist code
    When I click "New Waist"
    And I fill in the new waist form with valid details
    And I click "Create"
    Then the new waist should appear in the waist list

  @gmt_waist_master @gmt_waist_edit
  Scenario: Edit an existing waist code's description
    When I search for waist "TESTING"
    And I open the waist "TESTING"
    And I update the waist description field
    And I click "Save changes"
    Then the waist description field should reflect the updated value

  @gmt_waist_master @gmt_waist_validation
  Scenario: Create form validates mandatory fields, enforces max length, and rejects duplicate codes
    When I click "New Waist"
    And I click "Create"
    Then I should see the waist required field errors
    When I click "Cancel"
    Then I should be back on the waist list

    When I click "New Waist"
    Then the waist code field should not accept more than 5 characters
    When I click "Cancel"

    When I click "New Waist"
    And I fill in the new waist form with a duplicate code
    And I click "Create"
    Then I should see the duplicate waist code error
    When I click "Cancel"

    Then no new waist should be created
