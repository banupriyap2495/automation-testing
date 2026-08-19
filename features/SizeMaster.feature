Feature: Size Master
  As an admin, I want to manage size codes composed from inseam, waist, and item category so techpacks and inventory stay consistent.

  Background:
    Given I am logged in and on the Size Master page

  @size_master @size_list
  Scenario: Size Master list loads
    Then I should see the size master grid with results

  @size_master @size_search
  Scenario: Search for an existing size
    When I search for size "SMC0000001"
    Then I should see "SMC0000001" in the size results

  @size_master @size_category_dependency
  Scenario: Inseam and Waist are only enabled for the GMT item category
    When I click "New Size"
    And I select item category "Garment"
    Then the inseam and waist fields should be enabled
    When I select item category "Packaging"
    Then the inseam and waist fields should be disabled

  @size_master @size_validation
  Scenario: Create form validates mandatory fields based on item category, and Cancel returns to the list
    When I click "New Size"
    And I click "Create"
    Then I should see 3 size required field errors
    When I click "Cancel"
    Then I should be back on the size list

    When I click "New Size"
    And I select item category "Packaging"
    And I click "Create"
    Then I should see 1 size required field error
    When I click "Cancel"

  @size_master @size_create
  Scenario: Create a new GMT size, then edit that same size
    Given I have created an inseam and waist for this size
    When I click "New Size"
    And I select item category "Garment"
    And I select the created inseam for this size
    And I select the created waist for this size
    Then the description should auto-fill from the inseam and waist
    When I click "Create"
    Then the new size should appear in the size list

    When I open the newly created size
    And I toggle the active checkbox
    And I click "Save changes"
    Then the active checkbox should be unchecked

  @size_master @size_edit
  Scenario: Edit an existing size's description
    When I search for size "SMC0000001"
    And I open the size "SMC0000001"
    And I update the size description field
    And I click "Save changes"
    Then the size description field should reflect the updated value
    When I search for size "SMC0000001"
    Then the size list should show the updated description for "SMC0000001"

  @size_master @size_upload
  Scenario: Import sizes from an uploaded file
    Given I have created an inseam and waist for the size upload file
    When I click "Upload"
    And I select the size upload file
    Then the selected file should show its parsed row count
    When I remove the selected file
    Then the file picker should be ready to select a new file

    When I select the size upload file
    And I click "Cancel"
    Then I should be back on the size list

    When I click "Upload"
    And I select the size upload file
    And I confirm the upload
    Then the upload should succeed
    When I click "Close"
    And I refresh the size list
    And I search for the uploaded size
    Then the uploaded size should appear in the size list
