@database
Feature: Database connectivity
  As a test engineer
  I want to verify a database connection
  So that database checks can be added to the test suite

  Scenario: Run a basic database connectivity query
    Given database testing is configured
    When I run a basic database connectivity query
    Then the database query returns 1
