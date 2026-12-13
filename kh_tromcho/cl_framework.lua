LoggedIn = false

RegisterNetEvent('qbx_core:playerLoaded', function()
    LoggedIn = true
end)

RegisterNetEvent('qbx_core:playerLoggedOut', function()
    LoggedIn = false
end)