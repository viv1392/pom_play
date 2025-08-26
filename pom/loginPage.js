const{expect}=require('@playwright/test')
export const loginPge=class loginPage{
    constructor(page){
        this.page=page;
        this.userName='//input[@placeholder="Username"]';
        this.password='//input[@placeholder="Password"]';
        this.loginButton='//button[normalize-space()="Login"]'
    }
    async navigate(){
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    async inputField(usernameInput,passwordInput){
        await this.page.fill(this.userName,usernameInput);
        await this.page.fill(this.password,passwordInput);
        await this.page.click(this.loginButton);
    }
    
}
//module.exports = { LoginPge };