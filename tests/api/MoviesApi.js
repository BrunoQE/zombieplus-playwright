//@ts-check

export class MoviesApi {

    /**
     * 
     * @param {import('@playwright/test').APIRequestContext} request 
     */
    constructor(request) {
        this.request = request
    }

    /**
     * @param {{ token: any; }} token
     * @param {any} title
     */
    async cleanMovies(token, title) {

        const allFilmes = await this.request.get('http://localhost:3333/movies', {
            headers: {
                Authorization: `Bearer ${token.token}`
            }
        })
        const movies = await allFilmes.json()

        if (movies.data.length > 0) {
            await Promise.all(
                movies.data.map(async (/** @type {any} */ element) => {
                    if (element.title === title)
                        return this.request.delete(`http://localhost:3333/movies/${element.id}`, {
                            headers: {
                                Authorization: `Bearer ${token.token}`
                            }
                        })
                })
            )
        }
    }

}