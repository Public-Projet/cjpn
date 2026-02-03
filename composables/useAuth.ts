export const useAuth = () => {
    const user = useState<any>('auth-user', () => null)
    const loading = useState('auth-loading', () => true)

    // Fetch user on initial load
    const fetchUser = async () => {
        loading.value = true
        try {
            const data = await $fetch<{ user: any }>('/api/auth/user')
            user.value = data.user
        } catch (error) {
            user.value = null
        } finally {
            loading.value = false
        }
    }

    // Login
    const login = async (email: string, password: string) => {
        try {
            const data = await $fetch<{ user: any }>('/api/auth/login', {
                method: 'POST',
                body: { email, password }
            })
            user.value = data.user
            return { success: true }
        } catch (error: any) {
            return {
                success: false,
                error: error.data?.statusMessage || 'Erreur de connexion'
            }
        }
    }

    // Logout
    const logout = async () => {
        try {
            await $fetch('/api/auth/logout', { method: 'POST' })
            user.value = null
            return navigateTo('/admin/auth')
        } catch (error) {
            console.error('Logout error', error)
        }
    }

    return {
        user,
        loading,
        fetchUser,
        login,
        logout
    }
}
