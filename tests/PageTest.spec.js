import { loginPge } from "../pom/loginPage";
import { Dashboard } from "../pom/Dashboard";
const{test}=require('@playwright/test')

test.describe('login page input',()=>{

    test('login test',async({page})=>{
        const login= new loginPge(page);
       await login.navigate();
       await login.inputField('Admin','admin123');
       const dashboard=new Dashboard(page);
       dashboard.dashboardVerfication();

    });

});

