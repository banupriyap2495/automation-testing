Feature: GMT Inseam Master
  As an admin, I want to manage garment inseam codes so that size charts and techpack measurements stay consistent.

  Background:
    Given I am logged in and on the GMT Inseam Master page

  @gmt_inseam_master @gmt_inseam_list
  Scenario: GMT Inseam Master list loads
    Then I should see the inseam master grid with results

  @gmt_inseam_master @gmt_inseam_search
  Scenario: Search for an existing inseam code
    When I search for inseam "IN30"
    Then I should see "IN30" in the inseam results

  @gmt_inseam_master @gmt_inseam_create
  Scenario: Create a new inseam code
    When I click "New Inseam"
    And I fill in the new inseam form with valid details
    And I click "Create"
    Then the new inseam should appear in the inseam list

  @gmt_inseam_master @gmt_inseam_edit
  Scenario: Edit an existing inseam code's description
    When I search for inseam "TESTING"
    And I open the inseam "TESTING"
    And I update the inseam description field
    And I click "Save changes"
    Then the inseam description field should reflect the updated value

  @gmt_inseam_master @gmt_inseam_validation
  Scenario: Create form validates mandatory fields, enforces max length, and rejects duplicate codes
    When I click "New Inseam"
    And I click "Create"
    Then I should see the inseam required field errors
    When I click "Cancel"
    Then I should be back on the inseam list

    When I click "New Inseam"
    Then the inseam code field should not accept more than 5 characters
    When I click "Cancel"

    When I click "New Inseam"
    And I fill in the new inseam form with a duplicate code
    And I click "Create"
    Then I should see the duplicate inseam code error
    When I click "Cancel"

    Then no new inseam should be created
