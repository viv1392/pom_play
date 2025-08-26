const{expect}=require('@playwright/test')
import { loginPge } from './loginPage'
 export const Dashboard=class dashboard{
    constructor(page){
        this.page=page;
        this.dashboard="//*[@id='app']/div[1]/div[1]/aside/nav/div[1]/a/div[2]/img";
    }
    async dashboardVerfication(){
        await expect(this.page.locator(this.dashboard)).toBeVisible;
    }

 }