//@ts-check

export class Login {

    /**
     * 
     * @param {import('@playwright/test').APIRequestContext} request 
     */
    constructor(request) {
        this.request = request
    }

    async loginApi() {
        const response = await this.request.post('http://localhost:3333/sessions', {
            data: {
                "email": "admin@zombieplus.com",
                "password": "pwd123"
            }
        })

        return response.json()
    }

}