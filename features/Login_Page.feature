Feature: Login Page
  As a user, I want to be able to log in to the application so that I can access my account and use its features.
@login @valid_login
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username and password
    And I click the login button
    Then I should be redirected to the dashboard page
    And I should see a welcome message
@login @invalid_login
  Scenario: Unsuccessful login with invalid credentials
    Given I am on the login page
    When I enter invalid username or password
    And I click the login button
    Then I should see an error message indicating invalid credentials
@login @empty_fields
  Scenario: Login with empty fields
    Given I am on the login page
    When I leave the username and password fields empty
    And I click the login button
    Then I should see an error message indicating that fields cannot be empty

  
  