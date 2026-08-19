Feature: Vendor Master
  As an admin, I want to manage vendor records so that supplier data used for purchasing stays accurate.

  Background:
    Given I am logged in and on the Vendor Master page

  @vendor_master @vendor_create
  Scenario: Create a new vendor with all fields, then edit it
    When I click "New Vendor"
    And I fill in the new vendor form with valid details
    And I stage a category for the vendor
    And I upload an image for the vendor
    And I switch to the General tab
    And I click "Create"
    Then the new vendor should appear in the vendor list

    When I open the newly created vendor
    Then the vendor code field should be populated
    And the staged category should be linked to the vendor
    And the uploaded image should be present
    When I switch to the General tab
    And I toggle the active checkbox
    And I click "Save changes"
    Then the active checkbox should be unchecked

    When I search for the newly created vendor
    Then the new vendor should appear in the vendor list

  @vendor_master @vendor_edit
  Scenario: Edit an existing vendor
    When I search for vendor "Arvind Mills Ltd."
    And I open the vendor "Arvind Mills Ltd."
    And I update the vendor registered name field
    And I click "Save changes"
    Then the vendor registered name field should reflect the updated value

  @vendor_master @vendor_validation
  Scenario: Create form validates mandatory fields and field formats
    When I click "New Vendor"
    And I click "Create"
    Then I should see the vendor required field errors
    When I click "Cancel"

    When I click "New Vendor"
    And I fill in the new vendor form with an invalid phone, fax, and website
    And I click "Create"
    Then I should see the invalid vendor phone number errors
    And I should see the invalid vendor fax number error
    And I should see the invalid vendor website error
    When I fill in the new vendor form with an invalid email
    And I click "Create"
    Then the vendor email field should be invalid
    When I click "Cancel"

    Then no vendor should be created
