@logic @anagram
Feature: Anagram checker logic
  As a developer
  I want to validate the anagram function directly
  So that the core logic can be tested independently of the API and browser

  Scenario Outline: Compare strings with the direct checker
    Given the input strings "<first>" and "<second>"
    When I check them directly for anagrams
    Then the direct checker result is "<isAnagram>"

    Examples:
      | first           | second          | isAnagram |
      | listen          | silent          | true      |
      | hello           | world           | false     |
      | conversation    | voices rant on  | true      |
      | school master   | the classroom   | true      |
      | a gentleman     | elegant man     | true      |
      | eleven plus two | twelve plus one | true      |
      | apple           | paple           | true      |
      | rat             | car             | false     |
      | 12345           | 54321           | true      |
      | 12345           | 543210          | false     |
      | 12-34           | 4321            | true      |
