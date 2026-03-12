export class LoginPage {
  constructor(private page) {}

  async login(user: string, password: string) {
    await this.page.fill("#user", user)
    await this.page.fill("#password", password)
    await this.page.click("button")
  }
}
