export type MeResponse = {
    id: number
    role: string
}

export async function login(mail: string, password: string): Promise<MeResponse> {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({mail, password}),
    })

    if (!response.ok) {
        throw new Error('Identifiants incorrects')
    }
    return response.json()
}

export async function me(): Promise<MeResponse> {
    const response = await fetch('/api/auth/me')

    if (!response.ok) {
        throw new Error('Non connectée')
    }
    return response.json()
}

export async function logout(): Promise<void> {
  await fetch('/api/auth/logout', { method: 'POST' })
}