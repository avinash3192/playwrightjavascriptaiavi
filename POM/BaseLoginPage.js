import 'dotenv/config';
import BasePage from '../POM/BasePage.js';

export class BaseLoginPage extends BasePage {
//making locators private within your Page Object Model (POM) classes is a good way to improve encapsulation and maintainability.
//JavaScript supports private locators using the # prefix.

    #username;
    #password;
    #loginButton;

    constructor(page){
        super(page);
        this.#username = page.locator('#user-name');
        this.#password = page.locator('#password');
        this.#loginButton = page.locator('#login-button');
    }
        async validBaseLogin() {
        await this.#username.fill(process.env.user_name);
        await this.#password.fill(process.env.password);
        await this.#loginButton.click();
    }

}

// Public vs Private locators
// Feature	                        Public locator	Private locator
// Declaration	                    this.username	this.#username
// Accessible outside class	        Yes	             No
// Accessible in child class	    Yes	             No
// Encapsulation	                Limited	         Strong
// Maintainability	                Good	         Good