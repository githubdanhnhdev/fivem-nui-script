fx_version 'cerulean'
game 'gta5'lua54 'yes'
description 'Happy City Trộm Chó'
version '1.0.0'

shared_scripts {
    '@ox_lib/init.lua'
}

client_scripts {
    'config.lua',
    'cl_framework.lua',
    'client.lua'
}

server_scripts {
    'config.lua',
    'server.lua'
}

dependencies {
    'qbx_core',
    'ox_inventory',
    'ox_lib',
}