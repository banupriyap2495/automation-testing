Feature: Unit of Measure
  As an admin, I want to manage units of measure so BOM and inventory records use consistent units.

  Background:
    Given I am logged in and on the Unit of Measure page

  @uom_master @uom_list
  Scenario: Unit of Measure list loads
    Then I should see the UoM master grid with results

  @uom_master @uom_search
  Scenario: Search for an existing UoM
    When I search for UoM "Kilogram"
    Then I should see "Kilogram" in the UoM results

  @uom_master @uom_create
  Scenario: Create a new UoM
    When I click "New UoM"
    And I fill in the new UoM form with valid details
    And I click "Create"
    Then the new UoM should appear in the UoM list

  @uom_master @uom_edit
  Scenario: Edit an existing UoM's description
    When I search for UoM "TEST UOM"
    And I open the UoM "TEST UOM"
    And I update the UoM description field
    And I click "Save changes"
    Then the UoM description field should reflect the updated value
    When I search for UoM "TEST UOM"
    Then the UoM list should show the updated description for "TEST UOM"

  @uom_master @uom_validation
  Scenario: Create form validates mandatory fields, and Cancel returns to the list
    When I click "New UoM"
    And I click "Create"
    Then I should see the UoM required field errors
    When I click "Cancel"
    Then I should be back on the UoM list
