@ui @anagram
Feature: Anagram checker page
  As a user
  I want to enter two strings in the web page
  So that I can see whether they are anagrams

  Scenario Outline: Check strings from the page
    Given I open the anagram checker
    When I check "<first>" against "<second>"
    Then I see the result "<message>"

    Examples:
      | first  | second | message                       |
      | listen | silent | The strings are anagrams.     |
      | hello  | world  | The strings are not anagrams. |
      | 12345  | 54321  | The strings are anagrams.     |
