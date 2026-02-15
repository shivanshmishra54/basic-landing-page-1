export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/shivanshmishra54')
    return response.json()
}