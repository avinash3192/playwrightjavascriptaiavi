import 'dotenv/config';

class BasePage {
constructor(page){
    this.page = page;
}

async baseNavigate(){
    await this.page.goto(process.env.BaseUrl);
}

//It returns a Promise that resolves to the page title string, not a Page object.
async getPageTitle(){
    return await this.page.title();
}

//If your intention is to verify the browser page title, update your BaseLoginPage.js method to return the page object.
 getPageTitleObj() {
    return this.page;
}
}

export default BasePage;