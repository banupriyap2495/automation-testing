Feature: Color Master
  As an admin, I want to manage color codes so inventory sub-items and techpack details reference consistent colors.

  Background:
    Given I am logged in and on the Color Master page

  @color_master @color_list
  Scenario: Color Master list loads
    Then I should see the color master grid with results

  @color_master @color_search
  Scenario: Search for an existing color
    When I search for color "Black"
    Then I should see "Black" in the color results

  @color_master @color_create
  Scenario: Create a new color as active, then deactivate it
    When I click "New Color"
    And I fill in the new color form with valid details
    And I click "Create"
    Then the new color should appear in the color list
    And the new color's status should be "Active" in the list

    When I open the newly created color
    And I deactivate the newly created color
    Then the new color's status should be "Inactive" in the list

  @color_master @color_validation
  Scenario: Create form validates mandatory fields, and Cancel returns to the list
    When I click "New Color"
    And I click "Create"
    Then I should see the color required field errors
    When I click "Cancel"
    Then I should be back on the color list

  @color_master @color_upload
  Scenario: Import a color from an uploaded file
    When I click "Upload"
    And I select the color upload file
    Then the selected color file should show its parsed row count
    When I confirm the color upload
    Then the color upload should succeed
    When I click "Close"
    And I refresh the color list
    And I search for the uploaded color
    Then the uploaded color should appear in the color list
