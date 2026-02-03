export default defineNuxtRouteMiddleware(async (to, from) => {
    const { user, fetchUser } = useAuth()

    // If user state is not populated, try to fetch it
    if (!user.value) {
        await fetchUser()
    }

    // If still no user, redirect to login
    if (!user.value) {
        return navigateTo('/admin/auth')
    }
})
