Config = {}

Config.Debug = false -- BẬT CÁI NÀY LÊN ĐỂ CHECK XEM CHÓ CÓ SPAWN KHÔNG

--[[ CHUNG ]]--
Config.BlockOnDutyJobs = true -- BẬT/TẮT CHẶN CÁC NGHỀ BÊN DƯỚI KHI ĐANG LÀM NHIỆM VỤ (ONDUTY)
Config.NganhNgheCam = {"police", "ambulance"} -- DANH SÁCH CÁC NGHỀ BỊ CẤM TRỘM CHÓ
Config.ToaDo = vector3(-348.782, 484.7171, 113.34) -- TỌA ĐỘ MÀ CHÓ SẼ XUẤT HIỆN
Config.Peds = {"a_c_husky", "a_c_poodle", "a_c_pug", "a_c_retriever", "a_c_rottweiler", "a_c_shepherd", "a_c_westy"} -- LOẠI CHÓ SẼ XUẤT HIỆN https://docs.fivem.net/docs/game-references/ped-models/#animals
Config.MaxSpawn = 5 -- MỖI NGƯỜI CHƠI SẼ XUẤT HIỆN NHIỀU NHẤT 5 CON
Config.PhamVi = 200.0 -- NHỚ LÀ SỐ THẬP PHÂN
Config.VatPham = "xichcho" -- VẬT PHẨM CẦN ĐỂ BẮT CHÓ
Config.ChoCan = true -- CÓ CHO CHÓ CẮN HAY KHÔNG
Config.ChanceChoCan = 10 -- TỈ LỆ BỊ CHÓ CẮN (TỪ 1 TỚI 10)
Config.MauBiCan = 10 -- MÁU MẤT KHI BỊ CẮN
Config.MaxCatchPerPlayer = 3 -- SỐ LƯỢNG CHÓ TỐI ĐA MỖI NGƯỜI CHƠI CÓ THỂ BẮT (RESET KHI SCRIPT RESTART)
Config.CatchCooldown = 900 -- GIÃN CÁCH THỜI GIAN GIỮA MỖI LẦN BẮT (TÍNH BẰNG GIÂY, 900 = 15 PHÚT)

--[[ THỜI GIAN XUẤT HIỆN ]] -- 
Config.CopRequired = 0 -- quản lý bởi kh_illegallock (đặt 0/false, chỉnh trong kh_illegallock/config.lua)
Config.MinTime = 20 -- XUẤT HIỆN TỪ 20H
Config.MaxTime = 5 -- TỚI 5H


--[[ BIỂU TƯỢNG TRÊN BẢN ĐỒ ]]--
Config.HienBlip = true -- HIỆN ICON TRÊN BẢN ĐỒ
Config.Title = "Khu Vực Chó" -- TÊN ICON 
Config.Icon = 362 -- https://docs.fivem.net/docs/game-references/blips/
Config.Scale = 0.5 -- ĐỘ LỚN (0 < n < 1)
Config.Colour = 7 -- MÀU https://docs.fivem.net/docs/game-references/blips/ (CUỐI TRANG SẼ CÓ BẢNG MÀU)
Config.Alpha = 255 -- ĐỘ MỜ (từ 0 tới 255)
--[[ VÒNG TO ]]--
Config.BigColour = 1 -- MÀU https://docs.fivem.net/docs/game-references/blips/ (CUỐI TRANG SẼ CÓ BẢNG MÀU)
Config.BigAlpha = 50 -- ĐỘ MỜ (từ 0 tới 255)

--[[ PHƯƠNG TIỆN - BẮT CHÓ Ở KHOẢNG CÁCH XA ]]--
Config.PhuongTien = {}
Config.PhuongTien.Allow = true -- CHO PHÉP BẮT CHÓ BẰNG PHƯƠNG TIỆN HAY KHÔNG
-- NHÓM XE (VEHICLE CLASS) ĐƯỢC DÙNG ĐỂ BẮT CHÓ: 8 = MÔ TÔ, 13 = XE ĐẠP
-- https://docs.fivem.net/natives/?_0x29439776AAA00A62
Config.PhuongTien.NhomXe = {8}
Config.PhuongTien.Distance = 3 -- KHOẢNG CÁCH CÓ THỂ BẮT CHÓ Ở XA
Config.PhuongTien.VatPham = "thonglong" -- VẬT PHẨM CẦN DÙNG KHI BẮT BẰNG PHƯƠNG TIỆN

--[[ BÁO CẢNH SÁT ]] -- 
Config.BCS = {}
Config.BCS.Enable = true -- CÓ BÁO CẢNH SÁT HAY KHÔNG
Config.BCS.Chance = 10 -- TỈ LỆ BÁO CẢNH SÁT (TỪ 1 TỚI 10)
Config.BCS.Event = "" -- LIÊN HỆ ĐỂ ĐƯỢC SETUP

--[[ MINIGAME ]] --
Config.FloodMinigame = {}
Config.FloodMinigame.RequiredSuccesses = 5 -- SỐ LẦN PHẢI THÀNH CÔNG LIÊN TIẾP
Config.FloodMinigame.Time = 15000          -- Thời gian tối đa để hoàn thành (tính bằng ms)
Config.FloodMinigame.Moves = 5             -- Độ khó: Số lần di chuyển cho phép
Config.FloodMinigame.GridSize = 5

--[[ PROGRESSBAR SAU KHI THẮNG MINIGAME ]] --
Config.ProgressBar = {}
Config.ProgressBar.Time = 60000 -- THỜI GIAN GIỮ CHÓ (TÍNH BẰNG MS, 60000 = 60 GIÂY)
Config.ProgressBar.Label = "Đang khống chế chó..." -- CHỮ HIỆN TRÊN THANH
Config.ProgressBar.CanCancel = true -- CHO PHÉP NHẤN X ĐỂ HỦY (HỦY = CHÓ CHẠY MẤT)

--[[ BÁN CHÓ ]]--
Config.BanCho = {}
Config.BanCho.NPC = "a_m_m_hillbilly_02"
Config.BanCho.ViTri = vector4(352.76, -1703.06, 28.45, 239.71)
Config.BanCho.TenIcon = "Bán Chó"
Config.BanCho.Icon = 23
Config.BanCho.MauIcon = 1
Config.BanCho.HienBlip = false
Config.BanCho.LoaiTien = "tienban" -- tiensach, tienban 
Config.BanCho.GiaCho = { -- GIÁ CHÓ
    ["a_c_husky"] = 11000,
    ["a_c_poodle"] = 12000,
    ["a_c_pug"] = 13000, 
    ["a_c_retriever"] = 14000, 
    ["a_c_rottweiler"] = 15000, 
    ["a_c_shepherd"] = 16000, 
    ["a_c_westy"] = 17000
}