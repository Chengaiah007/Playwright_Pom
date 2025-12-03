import{test, expect} from '@playwright/test'
import{loginpage} from '../pages/login'
//page object model
test ('pom testing', async({page})=>{

    const Login=new loginpage(page)
    Login.gotoLoginpage()
    Login.login('tomsmith','SuperSecretPassword!')
})