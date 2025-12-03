exports.loginpage=class loginpage{

  constructor(page){
    this.page=page
    this.username=page.locator('#username')
    this.pwd=page.locator('#password')
    this.loginbutton=page.locator('.fa fa-2x fa-sign-in')

  }

  async gotoLoginpage() {
    await this.page.goto('https://the-internet.herokuapp.com/login')
    await this.page.waitforlocator('#content > div > h2')

  }

  async login(username,pwd){

    await this.username.fill(username)
    await this.pwd.fill()
    await this.loginbutton.click()

  }
}



