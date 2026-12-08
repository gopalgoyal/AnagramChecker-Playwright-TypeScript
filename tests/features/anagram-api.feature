@api @anagram
Feature: Anagram checker API
  As an integration
  I want to submit two strings to the anagram API
  So that I can validate the result without using the web page

  Scenario Outline: Check strings through the API
    When I submit "<first>" and "<second>" to the anagram API
    Then the API responds with status 200
    And the API anagram result is "<isAnagram>"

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
