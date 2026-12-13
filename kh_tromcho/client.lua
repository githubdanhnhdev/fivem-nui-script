local player = PlayerPedId()
local entities = {} 
local Catching = false
local Holding = false
local CurrentHolding = nil
local IconBlip = nil
local RadiusBlip = nil
local CurrentCops = 0

local function runFloodMinigameSequence(succeededCount, onComplete)
    exports['skillchecks']:flood(function(success)
        if success then
            local newSucceededCount = succeededCount + 1

            if newSucceededCount >= Config.FloodMinigame.RequiredSuccesses then
                onComplete(true)
            else
                runFloodMinigameSequence(newSucceededCount, onComplete)
            end
        else
            onComplete(false)
        end
    end,
    ("Trộm Chó [%d/%d]"):format(succeededCount + 1, Config.FloodMinigame.RequiredSuccesses),
    "Hoà màu độc nhất!",
    Config.FloodMinigame.Time,
    Config.FloodMinigame.Moves,
    Config.FloodMinigame.GridSize)
end

RegisterNetEvent('police:SetCopCount', function(Amount)
    CurrentCops = Amount
end)

local function OnCatchSuccess(ped, playerPed, isVehicleCatch)
    Catching = false
    Holding = true
    CurrentHolding = ped

    ClearPedTasksImmediately(playerPed)

    FreezeEntityPosition(ped, false)
    if not isVehicleCatch then
        FreezeEntityPosition(playerPed, false)
    end
    TriggerServerEvent("InteractSound_SV:PlayWithinDistance", 6.5, "chosua", 0.18)

    local carryDict = 'anim@heists@box_carry@'
    RequestAnimDict(carryDict)
    while not HasAnimDictLoaded(carryDict) do Wait(10) end
    TaskPlayAnim(playerPed, carryDict, 'idle', 8.0, 8.0, -1, 50, 0, false, false, false)

    local bone = GetPedBoneIndex(playerPed, 28422)
    AttachEntityToEntity(ped, playerPed, bone, 0.01, -0.1, -0.1, 50.0, 50.0, 50.0, true, false, false, false, 1, true)
    exports.qbx_core:Notify('Đã bắt thành công một con chó!', 'success')
    local caughtModel = GetEntityModel(ped)
    for _, dogModel in ipairs(Config.Peds) do
        if GetHashKey(dogModel) == caughtModel then
            TriggerServerEvent("kh_tromcho:server:incrementCatchCount", dogModel)
            break
        end
    end
end

local function OnCatchFailed(ped, playerPed, isVehicleCatch)
    if Config.ChoCan and math.random(1, 10) <= Config.ChanceChoCan then
        local model = GetEntityModel(ped)
        SetPedAsNoLongerNeeded(ped)
        SetModelAsNoLongerNeeded(model)
        FreezeEntityPosition(ped, false)
        TaskCombatPed(ped, playerPed, 0, 16)

        ClearPedTasks(playerPed)

        SetEntityHealth(playerPed, GetEntityHealth(playerPed) - Config.MauBiCan)
        exports.qbx_core:Notify('Bạn đã bị chó cắn!', 'error')
        TriggerServerEvent("InteractSound_SV:PlayWithinDistance", 6.5, "chocan", 0.18)
        Wait(1500)
        SetEntityAsNoLongerNeeded(ped)
        SetModelAsNoLongerNeeded(model)
        DeleteEntity(ped)
    else
        local model = GetEntityModel(ped)
        SetPedAsNoLongerNeeded(ped)
        SetModelAsNoLongerNeeded(model)
        DeleteEntity(ped)

        ClearPedTasks(playerPed)

        exports.qbx_core:Notify('Chó đã chạy đi!', 'error')
    end

    Catching = false
    if not isVehicleCatch then
        FreezeEntityPosition(playerPed, false)
    end
end

RegisterNetEvent('kh_tromcho:client:hasItemResponse', function(hasItem, vatpham, ped, playerPed, isVehicleCatch)
    if hasItem then
        Catching = true
        TriggerServerEvent('kh_tromcho:server:removeCatchItem', vatpham)
        FreezeEntityPosition(ped, true)
        if not isVehicleCatch then
            FreezeEntityPosition(playerPed, true)
        end
        
        local animDict = "anim@amb@clubhouse@tutorial@bkr_tut_ig3@"
        local animName = "machinic_loop_mechandplayer"
        
        RequestAnimDict(animDict)
        while not HasAnimDictLoaded(animDict) do Wait(10) end
        
        TaskPlayAnim(playerPed, animDict, animName, 8.0, -8.0, -1, 1, 0, false, false, false)

        runFloodMinigameSequence(0, function(finalSuccess)
            if finalSuccess then
                CreateThread(function()
                    local held = lib.progressBar({
                        duration = Config.ProgressBar.Time,
                        label = Config.ProgressBar.Label,
                        useWhileDead = false,
                        canCancel = Config.ProgressBar.CanCancel,
                        disable = {
                            move = not isVehicleCatch,
                            car = true,
                            combat = true,
                        },
                    })

                    if held then
                        OnCatchSuccess(ped, playerPed, isVehicleCatch)
                    else
                        OnCatchFailed(ped, playerPed, isVehicleCatch)
                    end
                end)
            else
                OnCatchFailed(ped, playerPed, isVehicleCatch)
            end
        end)
    else
        exports.qbx_core:Notify(isVehicleCatch and 'Bạn không có thòng lọng!' or 'Bạn không có xích chó!', 'error')
    end
end)

function IsPlayerInDogZone()
    local retval = false 
    local myPos = GetEntityCoords(PlayerPedId())
    if #(myPos - Config.ToaDo) <= Config.PhamVi then 
        retval = true 
    end 
    return retval
end 

Citizen.CreateThread(function()
    while true do 
        Wait(0)
        if Config.HienBlip then 
            local Hours = GetClockHours()
            if Hours >= Config.MinTime or Hours < Config.MaxTime then 
                if not DoesBlipExist(IconBlip) and not DoesBlipExist(RadiusBlip) then 
                    IconBlip = AddBlipForCoord(Config.ToaDo)
                    RadiusBlip = AddBlipForRadius(Config.ToaDo, Config.PhamVi)        
                    SetBlipRotation(RadiusBlip, 0)
                    SetBlipColour(RadiusBlip, Config.BigColour)
                    SetBlipAlpha(RadiusBlip, Config.BigAlpha)
                    SetBlipSprite (IconBlip, Config.Icon)
                    SetBlipDisplay(IconBlip, 4)
                    SetBlipScale  (IconBlip, Config.Scale)
                    SetBlipAsShortRange(IconBlip, true)
                    SetBlipColour(IconBlip, Config.Colour)
                    SetBlipAlpha(IconBlip, Config.Alpha)

                    BeginTextCommandSetBlipName("STRING")
                    AddTextComponentSubstringPlayerName(Config.Title)	
                    EndTextCommandSetBlipName(IconBlip)
                end 
            else 
                if DoesBlipExist(IconBlip) and DoesBlipExist(RadiusBlip) then 
                    RemoveBlip(IconBlip)
                    RemoveBlip(RadiusBlip)
                end
            end 
        end
    end 
end)

AddEventHandler('onResourceStop', function(name)
    if GetCurrentResourceName() ~= name then
        return
    end

    for key, value in pairs(entities) do
        DeleteEntity(value)
    end
end)

function RequestAnimationDict(AnimDict)
    RequestAnimDict(AnimDict)
    while not HasAnimDictLoaded(AnimDict) do
        Citizen.Wait(1)
    end
end

Citizen.CreateThread(function()			 
    while true do
        Wait(100)	
        RandomChoSua = math.random(15000, 30000)
        while Holding do
            Citizen.Wait(4)
            if not IsEntityPlayingAnim(PlayerPedId(), 'anim@heists@box_carry@', 'idle', 3) then
                RequestAnimationDict("anim@heists@box_carry@")
                TaskPlayAnim(PlayerPedId(), 'anim@heists@box_carry@', 'idle', 8.0, 8.0, -1, 50, 0, false, false, false)
            else
                Citizen.Wait(100)
            end
        end
        if Holding then 
            if DoesEntityExist(CurrentHolding) then
                TriggerServerEvent("InteractSound_SV:PlayWithinDistance", 6.5, "chosua", 0.18)
                Wait(RandomChoSua)
            end 
        end
    end
end)

function IsDog(entity)
    for i, ped in ipairs(Config.Peds) do
        if GetHashKey(ped) == GetEntityModel(entity) then
            return true
        end
    end
    return false
end

function GetNearbyPed()
    local player = PlayerPedId()
    local playerCoords = GetEntityCoords(player)
    local closestPed = nil
    local closestDistance = 999999.0
    local nearbyPeds = GetGamePool('CPed') -- Lấy tất cả các ped trong game

    for _, ped in ipairs(nearbyPeds) do
        if ped ~= player and not IsPedHuman(ped) and IsDog(ped) and not IsEntityDead(ped) then
            local pedCoords = GetEntityCoords(ped)
            local distance = #(playerCoords - pedCoords)
            if distance < closestDistance and distance < 2.0 then
                closestDistance = distance
                closestPed = ped
            end
        end
    end

    return closestPed
end

Citizen.CreateThread(function()
    while true do
        Wait(100)
        local PlayerData = exports.qbx_core:GetPlayerData()
        if PlayerData.metadata then
            if PlayerData.metadata["ishandcuffed"] or PlayerData.metadata["isdead"] or PlayerData.metadata["inlaststand"] then
                if Holding then
                    if DoesEntityExist(CurrentHolding) then
                        DetachEntity(CurrentHolding, true, true)
                        SetPedAsNoLongerNeeded(CurrentHolding)
                        CurrentHolding = nil
                        Holding = false
                        TriggerServerEvent("kh_tromcho:server:dropDog")
                        if GetResourceState('kh_illegallock') == 'started' then exports.kh_illegallock:End('tromcho') end -- vụ kết thúc -> bắt đầu cooldown
                    end
                end
            end
        end
    end
end)

Citizen.CreateThread(function()			 
    while true do
        Wait(200)		
        Wait(1500)
        local pos = GetEntityCoords(player, 1)
        local model = Config.Peds[math.random(1, #Config.Peds)]
        local Ground
        local Hours = GetClockHours()
        if Hours >= Config.MinTime or Hours < Config.MaxTime then
            if IsPlayerInDogZone() then 
                if #entities < Config.MaxSpawn then
                    RequestModel(model)
                    while not HasModelLoaded(model) or not HasCollisionForModelLoaded(model) do
                        Wait(1)
                    end				
                    posX = Config.ToaDo.x+math.random(-Config.PhamVi/2, Config.PhamVi/2)
                    posY = Config.ToaDo.y+math.random(-Config.PhamVi/2, Config.PhamVi/2)
                    Z = Config.ToaDo.z+999.0
                    heading = math.random(0,359)+0.0

                    Ground, posZ = GetGroundZFor_3dCoord(posX+0.0,posY+0.0,Z,1)

                    if (Ground) then
                        ped = CreatePed(28, model, posX, posY, posZ, heading, true, true)
                        SetEntityAsMissionEntity(ped, true, true)
                        TaskWanderStandard(ped, 10.0, 10)
                        SetModelAsNoLongerNeeded(ped)
                        table.insert(entities,ped)		   
                        
                        if Config.Debug then 
                            local blip = AddBlipForEntity(ped)
                            SetBlipSprite(blip, 1)
                            SetBlipColour(blip, 0)
                            BeginTextCommandSetBlipName("STRING")
                            AddTextComponentString("CHÓ")
                            EndTextCommandSetBlipName(blip)      
                        end 
                    end
                end
            else
                for i, ped in pairs(entities) do
                    local model = GetEntityModel(ped)
                    SetEntityAsNoLongerNeeded(ped)
                    SetModelAsNoLongerNeeded(model)
                    DeleteEntity(ped)
                    table.remove(entities,i)	
                end
            end
        else 
            if CurrentHolding then 
                CurrentHolding = nil 
                ClearPedTasksImmediately()
            end 
            if Holding then 
                Holding = false 
                ClearPedTasksImmediately()
                TriggerServerEvent("kh_tromcho:server:dropDog")
                if GetResourceState('kh_illegallock') == 'started' then exports.kh_illegallock:End('tromcho') end -- vụ kết thúc -> bắt đầu cooldown
            end 
            for i, ped in pairs(entities) do
                local model = GetEntityModel(ped)
                SetEntityAsNoLongerNeeded(ped)
                SetModelAsNoLongerNeeded(model)
                DeleteEntity(ped)
                table.remove(entities,i)	
            end
        end

        for i, ped in pairs(entities) do
            if DoesEntityExist(ped) then 
                if not IsEntityAttached(ped) then 
                    if IsEntityDead(ped) or IsEntityInWater(ped) then
                        local model = GetEntityModel(ped)
                        SetEntityAsNoLongerNeeded(ped)
                        SetModelAsNoLongerNeeded(model)
                        DeleteEntity(ped)
                        table.remove(entities,i)	
                    end 
                else 
                    table.remove(entities,i)
                end
            else 
                table.remove(entities,i)
            end
        end
    end
end)

Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        local Hours = GetClockHours()
        if IsPlayerInDogZone() and Hours >= Config.MinTime or Hours <= Config.MaxTime then
            local playerPed = PlayerPedId()
            local pos = GetEntityCoords(playerPed)
            local ped = GetNearbyPed()
            if ped then
                local PlayerData = exports.qbx_core:GetPlayerData()
                local playerJob = PlayerData.job
                local isJobBlocked = false

                for _, blockedJob in ipairs(Config.NganhNgheCam) do
                    if Config.BlockOnDutyJobs and playerJob.name == blockedJob and playerJob.onduty then
                        isJobBlocked = true
                        break
                    end
                end

                if not isJobBlocked then
                    local dogPos = GetEntityCoords(ped)
                    local dist = #(pos - dogPos)
                    local vatpham = Config.VatPham
                    local distance = 1.5
                    local isVehicleCatch = false
                    if IsPedInAnyVehicle(playerPed) then
                        if Config.PhuongTien.Allow then 
                            local MyVehicle = GetVehiclePedIsIn(playerPed, false)
                            do
                                local vehicleClass = GetVehicleClass(MyVehicle)
                                local isAllowedVehicle = false
                                for _, class in ipairs(Config.PhuongTien.NhomXe or {}) do
                                    if vehicleClass == class then
                                        isAllowedVehicle = true
                                        break
                                    end
                                end

                                if isAllowedVehicle then
                                    if GetPedInVehicleSeat(MyVehicle, -1) ~= playerPed then
                                        distance = Config.PhuongTien.Distance
                                        vatpham = Config.PhuongTien.VatPham
                                        isVehicleCatch = true
                                        if dist <= distance then
                                            DrawText3Ds(dogPos.x, dogPos.y, dogPos.z+0.5, "~g~[E]~w~ - Bắt Chó") 
                                            if IsControlJustPressed(1, 38) and not Catching and not Holding then
                                                CatchDog(ped, playerPed, vatpham, isVehicleCatch)
                                            end 
                                        end 
                                    end
                                end 
                            end 
                        else 
                            exports.qbx_core:Notify("Vui lòng xuống xe để bắt chó", "error")
                        end                                
                    else
                        if dist <= distance and not IsEntityAttached(ped) then 
                            DrawText3Ds(dogPos.x, dogPos.y, dogPos.z+0.5, "~g~[E]~w~ - Bắt Chó") 
                            if IsControlJustPressed(1, 38) and not Catching and not Holding then
                                CatchDog(ped, playerPed, vatpham, isVehicleCatch)
                            end
                        end
                    end
                end
            end
        end
    end
end)

function CatchDog(ped, playerPed, vatpham, isVehicleCatch)
    CopsCall()
    local dict = "anim@heists@box_carry@"
    RequestAnimDict(dict)
    while not HasAnimDictLoaded(dict) do
        RequestAnimDict(dict)
        Citizen.Wait(100)
    end
    if CurrentCops >= Config.CopRequired then 
        if GetResourceState('kh_illegallock') == 'started' and not exports.kh_illegallock:TryBegin('tromcho', 'Trộm chó', 300) then return end -- khoá chung việc phi pháp
        TriggerServerEvent('kh_tromcho:server:checkItem', vatpham, ped, playerPed, isVehicleCatch)
    else 
        exports.qbx_core:Notify("Không đủ cảnh sát ("..Config.CopRequired.." trở lên)", "error")
    end
end
	
Citizen.CreateThread(function()
    RequestModel(GetHashKey(Config.BanCho.NPC))
    while not HasModelLoaded(GetHashKey(Config.BanCho.NPC)) do 
        RequestModel(GetHashKey(Config.BanCho.NPC))
        Wait(0)
    end 
    NPC = CreatePed(4, Config.BanCho.NPC, Config.BanCho.ViTri.x, Config.BanCho.ViTri.y, Config.BanCho.ViTri.z-1, Config.BanCho.ViTri.w)
    SetEntityInvincible(NPC, true)
    SetEntityAsMissionEntity(NPC, true)
    SetBlockingOfNonTemporaryEvents(NPC, true)
    FreezeEntityPosition(NPC, true)
    if Config.BanCho.HienBlip then 
        Icon = AddBlipForCoord(Config.BanCho.ViTri)
        SetBlipSprite (Icon, Config.BanCho.Icon)
        SetBlipDisplay(Icon, 4)
        SetBlipScale  (Icon, 0.5)
        SetBlipAsShortRange(Icon, true)
        SetBlipColour(Icon, Config.BanCho.MauIcon)

        BeginTextCommandSetBlipName("STRING")
        AddTextComponentSubstringPlayerName(Config.BanCho.TenIcon)	
        EndTextCommandSetBlipName(Icon)
    end 

     while true do 
        Citizen.Wait(0)
        local PlayerPed = PlayerPedId()
        local Pos = GetEntityCoords(PlayerPed)
        if #(Pos - vector3(Config.BanCho.ViTri.x, Config.BanCho.ViTri.y, Config.BanCho.ViTri.z)) <= 2 then		
            DrawText3Ds(Config.BanCho.ViTri.x, Config.BanCho.ViTri.y, Config.BanCho.ViTri.z, "~g~[E]~w~ - Bán Chó")
            if IsControlJustPressed(1, 38) then
                if Holding then 
                    if DoesEntityExist(CurrentHolding) then 
                        for k, v in pairs(Config.BanCho.GiaCho) do 
                            if GetEntityModel(CurrentHolding) == GetHashKey(k) then 
                                TriggerServerEvent("kh_tromcho:server:BanCho", k)
                                if GetResourceState('kh_illegallock') == 'started' then exports.kh_illegallock:End('tromcho') end -- vụ kết thúc -> bắt đầu cooldown
                                DetachEntity(CurrentHolding, true, true)
                                DeleteEntity(CurrentHolding)
                                SetModelAsNoLongerNeeded(CurrentHolding)
                                CurrentHolding = nil
                                Holding = false
                                ClearPedTasksImmediately() -- Remove animation ôm chó
                            end 
                        end 
                    end
                else 
                    exports.qbx_core:Notify("Bạn không ôm bất kỳ con chó nào", "error")
                end 
            end 
        end				
    end
end)

function CopsCall()
    if Config.BCS.Enable then
        if math.random(1,10) <= Config.BCS.Chance then
            TriggerServerEvent("police:server:policeAlert", "Có người đang trộm chó")
            if GetResourceState('kh_illegallock') == 'started' then exports.kh_illegallock:MarkAlerted('tromcho') end -- HUD: nghề này vừa báo cảnh sát
        end
    end
end

function DrawText3Ds(x, y, z, text)
    local onScreen,_x,_y=World3dToScreen2d(x,y,z)
    local factor = #text / 460
    local px,py,pz=table.unpack(GetGameplayCamCoords())
    
    SetTextScale(0.3, 0.3)
    SetTextFont(6)
    SetTextProportional(1)
    SetTextColour(255, 255, 255, 160)
    SetTextEntry("STRING")
    SetTextCentre(1)
    AddTextComponentString(text)
    DrawText(_x,_y)
end
