Feature: Login Feature Functionality

    @login
    Scenario Outline: verify login functionality
        Given the user is on the login page '<url>'
        When the user enters valid username '<username>' and password '<password>'
        And  user clicks on the login button
        Then the user should be redirected to the dashboard page

            Examples:
            | url                                                                | username | password |
            | https://opensource-demo.orangehrmlive.com/web/index.php/auth/login | Admin    | admin123 |