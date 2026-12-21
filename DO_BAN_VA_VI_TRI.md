# 🕶️ Tài Liệu Đồ Bẩn, Giá Tiền Bẩn & Vị Trí Làm Bẩn (Happy City)

> [!NOTE]
> Tổng hợp từ client resource dump `116.107.14.21.30120` (`kh_shop`, `kh_illegallock`, `kh_tromcho`, `kh_trommo`, `kh_golau`, `kh_vanglau`, `kh_atmrobbery`, `kh_meterrobbery`, `kh_mailrobbery`, `kh_doitienban`, `kh_tromsieuxe`, `kh_gang`, `0r-illegalpack`, `ox_inventory`).
> Một số script xử lý tọa độ hoặc phần thưởng hoàn toàn ở phía **server** (`kh_doitienban`, `kh_tromsieuxe`, `kh_mailrobbery`, giá cọc tiền `kh_atmrobbery`, bác sĩ/bảo kê `kh_gang`) nên không có thông số chi tiết trong dump client.

---

## 📑 Mục Lục

- [1. Cơ Chế Chung & Giới Hạn Phi Pháp (`kh_illegallock`)](#1-cơ-chế-chung--giới-hạn-phi-pháp-kh_illegallock)
- [2. Bảng Giá Đồ Bẩn (`black_money`)](#2-bảng-giá-đồ-bẩn-black_money)
  - [2.1. Chợ Đen (`kh_shop` - `illegal`)](#21-chợ-đen-kh_shop---illegal)
  - [2.2. Bán Chó (`kh_tromcho`)](#22-bán-chó-kh_tromcho)
  - [2.3. Bán Ma Túy Góc Phố (`corner_deal`)](#23-bán-ma-túy-góc-phố-corner_deal)
  - [2.4. Hoạt Động & Phi Vụ Trả Thẳng Tiền Bẩn](#24-hoạt-động--phi-vụ-trả-thẳng-tiền-bẩn)
  - [2.5. Các Item `rarity = "black"` Khác Trong Túi Đồ](#25-các-item-rarity--black-khác-trong-túi-đồ)
- [3. Toàn Bộ Vị Trí Làm Bẩn & Tọa Độ](#3-toàn-bộ-vị-trí-làm-bẩn--tọa-độ)
  - [3.1. Shop Đồ Bẩn, Bàn Chế Tạo & Vật Tư](#31-shop-đồ-bẩn-bàn-chế-tạo--vật-tư)
  - [3.2. Rửa Tiền & Đổi Tiền Bẩn](#32-rửa-tiền--đổi-tiền-bẩn)
  - [3.3. Khai Thác Lậu, Trộm Cắp & Nghề Lẻ](#33-khai-thác-lậu-trộm-cắp--nghề-lẻ)
  - [3.4. Hệ Thống Phi Vụ `0r-illegalpack`](#34-hệ-thống-phi-vụ-0r-illegalpack)

---

## 1. Cơ Chế Chung & Giới Hạn Phi Pháp (`kh_illegallock`)

> [!IMPORTANT]
> - Hệ thống khóa chung `kh_illegallock` đang bật (`enabled = true`, `cooldownFrom = 'start'`).
> - Các nghề đánh dấu `limited = true` bị giới hạn số vụ chạy đồng thời theo số cảnh sát on-duty (`policePerCrime = 3`).
> - Gõ `/phiphap` trong game để bật/tắt HUD theo dõi cooldown, hoặc nhấn `PgDn` (`/phiphapall`) để mở rộng danh sách.

| Mã nghề | Hoạt động | Trạng thái | Cảnh sát tối thiểu | Cooldown chung | Thời gian tối đa | Giới hạn số vụ (`limited`) |
|---|---|---:|---:|---:|---:|:---:|
| `golau` | Gỗ lậu | ✅ Bật | 4 | 0 phút | 10 phút | Không |
| `vanglau` | Vàng lậu | ✅ Bật | 4 | 0 phút | 10 phút | Không |
| `tromcho` | Trộm chó | ✅ Bật | 4 | 30 phút | 15 phút | Không |
| `trommo` | Trộm mộ | ✅ Bật | 3 | 40 phút | 10 phút | Không |
| `meter` | Cạy đồng hồ đỗ xe | ✅ Bật | 3 | 10 phút | 5 phút | Không |
| `mail` | Cạy hòm thư | ✅ Bật | 3 | 20 phút | 5 phút | Không |
| `atm` | Cướp ATM | ✅ Bật | 5 | 50 phút | 10 phút | ✅ Có |
| `tromsieuxe` | Trộm siêu xe | ✅ Bật | 5 | 60 phút | 45 phút | ✅ Có |
| `doitienban` | Đổi tiền bẩn | ✅ Bật | 0 | 0 phút | 5 phút | Không |
| `pickpocket` | Móc túi | ✅ Bật | 0 | 0 phút | 2 phút | Không |
| `store` | Cướp tạp hóa | ❌ Tắt | 5 | 70 phút | 10 phút | ✅ Có |
| `houserob` | Trộm nhà | ❌ Tắt | 5 | 90 phút | 20 phút | ✅ Có |
| `chopshop` | Rã xe | ❌ Tắt | 5 | 80 phút | 30 phút | ✅ Có |
| `weed_shipment` | Chuyến hàng cần sa | ❌ Tắt | 0 | 10 phút | 60 phút | ✅ Có |

---

## 2. Bảng Giá Đồ Bẩn (`black_money`)

### 2.1. Chợ Đen (`kh_shop` - `illegal`)

> [!TIP]
> - **Loại tiền nhận**: Tiền bẩn (`black_money`).
> - **Giờ NPC xuất hiện**: **00:00 – 05:00** (giờ game, `nightOnly = true`), không có Blip trên bản đồ.
> - **Biến động giá**: Giá nhảy ngẫu nhiên **50% – 130%** giá gốc mỗi **5 – 10 phút**.
> - **Bảo hộ giá sàn**: Nếu một món bị rớt dưới **100%** giá gốc **2 chu kỳ liên tiếp**, chu kỳ thứ **3** chắc chắn được ép tăng từ **100% trở lên**.

#### A. Khai thác lậu (`kh_golau`, `kh_vanglau`)

| Item ID | Tên vật phẩm | Giá gốc | Khoảng dao động (50%–130%) | Ghi chú |
|---|---|---:|---:|---|
| `tramlau` | Trầm lậu | **10.000** | 5.000 – 13.000 | Chặt gỗ lậu (`1h–5h`, tỷ lệ thành công 60%) |
| `vanglau` | Vàng lậu | **10.000** | 5.000 – 13.000 | Đào vàng lậu (`1h–5h`, tỷ lệ thành công 60%) |

#### B. Trộm mộ (`kh_trommo`)

| Item ID | Tên vật phẩm | Độ hiếm | Tỷ lệ rơi / lượt | Giá gốc Chợ Đen | Khoảng dao động (50%–130%) |
|---|---|---|---:|---:|---:|
| `cursed_skull` | Hộp sọ bị nguyền | `cursed` | 0,08% | **15.000** | 7.500 – 19.500 |
| `ancient_artifact` | Cổ vật | `legendary` | 0,12% | **10.000** | 5.000 – 13.000 |
| `gold_necklace` | Dây chuyền vàng | `epic` | 0,40% | **8.000** | 4.000 – 10.400 |
| `old_weapon` | Vũ khí cổ | `rare` | 0,70% | **7.000** | 3.500 – 9.100 |
| `diamond` | Kim cương | `epic` | 0,26% | **6.000** | 3.000 – 7.800 |
| `emerald` | Ngọc lục bảo | `rare` | 0,80% | **5.000** | 2.500 – 6.500 |
| `ruby` | Hồng ngọc | `rare` | 0,80% | **4.000** | 2.000 – 5.200 |
| `old_ring` | Nhẫn cũ | `uncommon` | 16,20% | **2.000** | 1.000 – 2.600 |
| `silver_coin` | Đồng bạc cổ | `uncommon` | 3,10% | **1.000** | 500 – 1.300 |
| `bone` | Xương | `common` | 30,90% | **200** | 100 – 260 |

> *Ghi chú `kh_trommo`: tỷ lệ không trúng vật phẩm (`noRewardWeight`) là **46,64%**, cần `shovel` (tỷ lệ gãy xẻng **30%**).*

#### C. Trang sức & Đồ điện tử trộm nhà

| Item ID | Tên vật phẩm | Giá gốc | Khoảng dao động (50%–130%) | Ghi chú |
|---|---|---:|---:|---|
| `diamond_ring` | Nhẫn kim cương | **20.000** | 10.000 – 26.000 | |
| `10kgoldchain` | Dây chuyền vàng 10K | **15.000** | 7.500 – 19.500 | |
| `goldchain` | Thỏi vàng | **10.000** | 5.000 – 13.000 | |
| `rolex` | Đồng hồ | **10.000** | 5.000 – 13.000 | |
| `goldbar` | Dây chuyền vàng | **10.000** | 5.000 – 13.000 | |
| `small_tv` | Ti vi nhỏ | **8.000** | 4.000 – 10.400 | |
| `microwave` | Lò vi sóng | **6.000** | 3.000 – 7.800 | |
| `toaster` | Máy nướng bánh | **4.000** | 2.000 – 5.200 | |
| `stolen_battery` | Pin điện gió đã trộm | *(15.000)* | — | Đang bị comment tắt trong `kh_shop` |

#### D. Phụ tùng rã xe

| Item ID | Tên vật phẩm | Giá gốc | Khoảng dao động (50%–130%) |
|---|---|---:|---:|
| `radiator` | Bộ Tản Nhiệt Ô Tô | **8.000** | 4.000 – 10.400 |
| `trunk` | Cốp Xe Ô Tô | **4.000** | 2.000 – 5.200 |
| `car_door` | Cửa Xe Ô Tô | **3.000** | 1.500 – 3.900 |
| `car_wheel` | Bánh Xe Ô Tô | **1.000** | 500 – 1.300 |

#### E. Cần sa thành phẩm (`kh_weed`) & Hàng phi vụ (`0r-illegalpack`)

| Item ID | Tên vật phẩm | Giá gốc | Khoảng dao động (50%–130%) | Ghi chú |
|---|---|---:|---:|---|
| `copperwire` | Dây Đồng | **500** | 250 – 650 | Rớt từ túi cướp `bag_snatch` |
| `moonshine` | Rượu Lậu | **300** | 150 – 390 | Nấu trong phi vụ `moonshine` |
| `joint_exotic_weed` | Điếu Exotic | **260** | 130 – 338 | Cuốn từ búp Exotic (`kh_weed`) |
| `joint_purple_palm_tree_delight` | Điếu Purple Palm Tree Delight | **240** | 120 – 312 | Cuốn từ búp Purple Palm (`kh_weed`) |
| `joint_hybrid` | Điếu Hybrid | **220** | 110 – 286 | Cuốn từ búp Hybrid (`kh_weed`) |
| `joint_skunk` | Điếu Skunk | **200** | 100 – 260 | Cuốn từ búp Skunk (`kh_weed`) |
| `joint_purple_runtz` | Điếu Purple Runtz | **180** | 90 – 234 | Cuốn từ búp Purple Runtz (`kh_weed`) |
| `rolled_weed` | Cần Sa Cuốn | **150** | 75 – 195 | Cuốn từ `weed_job` |
| `scrapmetal` | Phế Liệu Kim Loại | **100** | 50 – 130 | Từ túi cướp / lặn biển |
| `blunt_exotic_weed` | Xì gà Exotic | **520** | 260 – 676 | ⚠️ Chưa có công thức cuốn blunt |
| `blunt_purple_palm_tree_delight` | Xì gà Purple Palm | **480** | 240 – 624 | ⚠️ Chưa có công thức cuốn blunt |
| `blunt_hybrid` | Xì gà Hybrid | **440** | 220 – 572 | ⚠️ Chưa có công thức cuốn blunt |
| `blunt_skunk` | Xì gà Skunk | **400** | 200 – 520 | ⚠️ Chưa có công thức cuốn blunt |
| `blunt_purple_runtz` | Xì gà Purple Runtz | **360** | 180 – 468 | ⚠️ Chưa có công thức cuốn blunt |

---

### 2.2. Bán Chó (`kh_tromcho`)

- **Loại tiền nhận**: Tiền bẩn (`LoaiTien = "tienban"`), **giá cố định** (không biến động theo Chợ Đen).
- **Khung giờ trộm chó**: **20:00 – 05:00**, tối đa **3 con/lượt** (cooldown 15 phút), cần `xichcho` (bộ) hoặc `thonglong` (trên mô tô `class 8`).

| Model Ped | Tên gợi nhớ | Giá tiền bẩn / con |
|---|---|---:|
| `a_c_husky` | Husky | **11.000** |
| `a_c_poodle` | Poodle | **12.000** |
| `a_c_pug` | Pug | **13.000** |
| `a_c_retriever` | Retriever | **14.000** |
| `a_c_rottweiler` | Rottweiler | **15.000** |
| `a_c_shepherd` | Shepherd (Becgie) | **16.000** |
| `a_c_westy` | Westy | **17.000** |

---

### 2.3. Bán Ma Túy Góc Phố (`corner_deal`)

- **Loại tiền nhận**: Tiền bẩn (`money_type = 'dirty_money'`).
- Mỗi lượt khách NPC hỏi mua **1 – 3 gói**.

| Item ID | Tên vật phẩm | Giá tiền bẩn / 1 gói |
|---|---|---:|
| `packed_meth` | Gói Meth | **25 – 400** |
| `packed_weed` | Gói Cần Sa | **25 – 400** |
| `packed_coke` | Gói Cocaine | **25 – 400** |
| `rolled_weed` | Cần Sa Cuốn | **25 – 400** |

---

### 2.4. Hoạt Động & Phi Vụ Trả Thẳng Tiền Bẩn

#### A. Hoạt động ngoài `0r-illegalpack`

| Hoạt động | Resource | Phần thưởng `black_money` | Yêu cầu / Ghi chú |
|---|---|---:|---|
| Cạy đồng hồ đỗ xe | `kh_meterrobbery` | **11.500 – 15.500** / lần | Cần `lockpick`, progress 60s |
| Cướp ATM | `kh_atmrobbery` | **10 cọc** (`account = 'dirty'`) | Cần `drillatm` khi khoan; giá trị mỗi cọc cấu hình ở server |
| Hòm thính Clan | `kh_gang` | **10.000 – 50.000** + vật phẩm | Xuất hiện ngẫu nhiên theo chu kỳ 1–5 giờ |
| Cạy hòm thư | `kh_mailrobbery` | *(server)* | Dùng `WEAPON_CROWBAR` (`enableLockpick = false`) |
| Trộm siêu xe | `kh_tromsieuxe` | *(server)* | Nhận từ NPC giao xe & trả `heist_papers` |

#### B. Phi vụ trong Máy Tính Bảng Đen (`0r-illegalpack` - `illegal_tablet`)

> [!NOTE]
> `Config.RequirePoliceCheck = false` đang tắt kiểm tra cảnh sát riêng trong `0r-illegalpack`. Phần thưởng kết thúc phi vụ trả bằng `black_money`.

| Cấp | Mã phi vụ | Tên phi vụ | Trạng thái | Thưởng `black_money` | Đồ phụ rơi thêm / Ghi chú |
|---:|---|---|---:|---:|---|
| 1 | `counterfeit_money` | Tiền giả | ✅ Bật | **8.000 – 10.000** | Cắt xong công đoạn cuối nhận thêm `black_money` x16; 40% rớt `plant_spray` |
| 2 | `money_laundering` | Rửa tiền | ✅ Bật | **0** *(đổi 1:1)* | Đổi `black_money` → tiền mặt (`swapRate = 1.0`, tối đa 10.000/lần); 40% rớt `plant_spray` |
| 3 | `weed_job` | Cần sa | ✅ Bật | **9.000 – 11.000** | Sản xuất `rolled_weed`/`packed_weed`; 40% rớt `ammonia`, `sacid` |
| 4 | `meth_job` | Nấu Meth | ✅ Bật | **9.500 – 11.500** | Sản xuất `packed_meth`; 40% rớt `powdered_milk` |
| 5 | `cocaine_job` | Cocaine | ✅ Bật | **10.000 – 12.000** | Sản xuất `packed_coke`; 40% rớt `weapon_crowbar` |
| 6 | `corner_deal` | Bán góc phố | ✅ Bật | **10.500 – 12.500** | Cộng thêm tiền bán từng gói; 40% rớt `weapon_crowbar` |
| 7 | `bag_snatch` | Cướp giật | ✅ Bật | **11.000 – 13.000** | Mở túi quân sự rớt thêm 100–300 / 500–1.500 `black_money`; 40% rớt `WEAPON_DIGISCANNER` |
| 8 | `npc_boxing` | Đấm bốc NPC | ✅ Bật | **12.000** | 40% rớt `WEAPON_DIGISCANNER` |
| 9 | `chop_shop` | Tiệm rã xe | ✅ Bật | **16.000** | Cần `WEAPON_DIGISCANNER` |
| — | `diving` | Lặn biển | ❌ Tắt | *(17.000)* | Đang tắt (`enabled = false`) |
| 10 | `illegal_delivery` | Giao hàng lậu | ✅ Bật | **17.500** | 40% rớt `moonshine_pack` |
| 11 | `gun_smuggling` | Buôn lậu súng | ✅ Bật | **18.500** | 80% rớt `moonshine_still` |
| 12 | `moonshine` | Rượu lậu | ✅ Bật | **20.000** | 40% rớt `blank_card`, `atm_hack_device` |
| 13 | `fraud` | Lừa đảo | ✅ Bật | **22.500** | Cần `atm_hack_device`, `blank_card`, `fake_credit_card`; 40% rớt `lockpick` |
| 14 | `chicken_kidnapping` | Buôn lậu động vật | ✅ Bật | **25.000** | 40% rớt `lockpick` |
| 15 | `plane_drug_delivery` | Giao ma túy máy bay | ✅ Bật | **28.000** | 40% rớt `lockpick` |
| 16 | `car_theft` | Trộm ô tô | ✅ Bật | **30.000** | Cần `lockpick` |
| 17 | `container_heli` | Vận chuyển Container | ✅ Bật | **35.000** | — |

---

### 2.5. Các Item `rarity = "black"` Khác Trong Túi Đồ

Nhóm vật phẩm gắn nhãn đồ bẩn trong `ox_inventory/data/items.lua` dùng làm công cụ, nguyên liệu hoặc giao dịch Chợ Đen Clan (`kh_gang`, hiện đang đặt thanh toán bằng tiền ngân hàng trừ khi admin bật `useDirtyMoney = true`):

- **Tiền / Chứng từ**: `black_money`, `moneybag`, `cryptostick`, `heist_papers`, `treasure_map`, `fake_credit_card`, `blank_card`, `money_sheet`, `uncutted_money`, `cutted_money`.
- **Dụng cụ phi pháp**: `lockpick`, `advancedlockpick`, `advancedlockpickcraft`, `drillatm`, `drillcraft`, `shovel`, `xichcho`, `thonglong`, `wire_cutter`, `screwdriverset`, `gatecrack`, `trojan_usb`, `black_usb`, `thermite`, `security_card_01`, `security_card_02`, `labkey`, `anchor`, `atm_hack_device`, `illegal_tablet`, `rope`, `crime_bag`, `spy_binoculars`, `spy_gps`, `spy_cam`, `spy_motionsensor`, `spy_cam_terminal`.
- **Đồ điện tử / hàng trộm / chế tạo**: `iphone`, `laptop`, `tabletrob`, `samsungphone`, `stolen_battery`, `airdrop_crate`.
- **Ma túy & nguyên liệu `kh_weed` / `0r-illegalpack`**: `weed_brick`, `coke_brick`, `xtcbaggy`, `crack_baggy`, `cokebaggy`, `cocaine`, `meth`, `weed`, `weed_*`, hạt giống & búp `purple_runtz`, `skunk`, `hybrid`, `purple_palm_tree_delight`, `exotic`, `ammonia`, `sacid`, `powdered_milk`, `plant_spray`, `moonshine_still`, `moonshine_pack`, `old_corn`, `old_fruit`, `tap_water`, `stolen_bag`.

---

## 3. Toàn Bộ Vị Trí Làm Bẩn & Tọa Độ

### 3.1. Shop Đồ Bẩn, Bàn Chế Tạo & Vật Tư

| Địa điểm | Tọa độ (`x, y, z, heading`) | Giờ hoạt động / Điều kiện |
|---|---|---|
| **Chợ Đen (`illegal`)** — Bán đồ bẩn nhận `black_money` | `-216.7476, -2650.5457, 6.0003, 168.4246` | **00:00 – 05:00** (`nightOnly`), không Blip |
| **Bàn chế tạo đồ bẩn (`chetaodoban`)** — Xẻng, lockpick, khoan ATM, xích chó, thòng lọng | `2873.4596, 1484.5956, 15.4901, 75.7112` | Mọi lúc, dùng Target, không Blip |
| **Smoke on the Water** — Đồ trồng & cuốn cần sa | `-1172.1800, -1571.7700, 3.6600, 305.0000` | Khu Vespucci |
| **Vật tư nhà thầu (`smokeonthewater_contractor`)** — Chậu & bàn chế biến cần | `-1227.5600, -1406.1000, 3.1800, 305.0000` | Cần đủ điểm loyalty `kh_weed`, không Blip |

---

### 3.2. Rửa Tiền & Đổi Tiền Bẩn

| Hệ thống | Điểm | Tọa độ (`x, y, z[, w]`) | Ghi chú |
|---|---|---|---|
| **Rửa tiền (`0r-illegalpack`)** | Cửa vào MLO Lab | `198.9336, 2459.0754, 55.6908` | Cửa chung các phòng lab MLO |
| **Rửa tiền (`0r-illegalpack`)** | Máy rửa bên trong Lab | `1122.51, -3194.5, -40.4` & `1125.55, -3194.5, -40.4` | Phí rửa chung config: `10%`, tối đa `10.000`/lần |
| **Rửa tiền Clan (`kh_gang`)** | NPC nhận việc & xe `boxville4` | `78.8508, 112.5588, 80.1682, 161.7077` *(xe: `68.4445, 119.2293, 79.1232, 161.5234`)* | ⚠️ `Disable = true` mặc định (`20.000`/điểm, thuế `15%`) |
| **Rửa tiền Clan (`kh_gang`)** | Điểm dừng 1 | `237.7540, 22.6503, 82.6137, 341.4727` | |
| **Rửa tiền Clan (`kh_gang`)** | Điểm dừng 2 | `-77.5555, -1200.6666, 26.6352, 92.4784` | |
| **Rửa tiền Clan (`kh_gang`)** | Điểm dừng 3 | `232.4930, -1771.4315, 27.6610, 48.4330` | |
| **Rửa tiền Clan (`kh_gang`)** | Điểm dừng 4 | `967.5204, -1823.1718, 30.0824, 229.1019` | |
| **Rửa tiền Clan (`kh_gang`)** | Điểm dừng 5 | `947.5532, -1698.1992, 29.0851, 84.8497` | |
| **Đổi tiền bẩn (`kh_doitienban`)** | NPC đổi tiền | *(Lấy từ phía server)* | Client chỉ nhận qua `kh_doitienban:client:cacheConfig` |

---

### 3.3. Khai Thác Lậu, Trộm Cắp & Nghề Lẻ

| Hoạt động | Điểm | Tọa độ (`x, y, z[, w]`) | Ghi chú |
|---|---|---|---|
| **Trộm chó (`kh_tromcho`)** | Khu vực chó spawn | `-348.782, 484.7171, 113.34` *(bán kính `200.0`)* | Hoạt động `20:00 – 05:00` |
| **Bán chó (`kh_tromcho`)** | NPC thu mua chó | `352.76, -1703.06, 28.45, 239.71` | Trả `black_money`, ẩn Blip |
| **Gỗ lậu (`kh_golau`)** | Tâm khu vực & 8 cây | `569.23, 4454.12, 99.03` *(r = `100.0`)* | Hoạt động `01:00 – 05:00`, cần Rìu (`axe_1..5`) |
| **Vàng lậu (`kh_vanglau`)** | Tâm khu vực & 8 mỏ | `1892.65, 3265.09, 61.36` *(r = `100.0`)* | Hoạt động `01:00 – 05:00`, cần Cuốc (`pickaxe_1..5`) |
| **Trộm mộ (`kh_trommo`)** | Nghĩa trang (140+ mộ) | Khu vực `-1617 .. -1806`, `-125 .. -309`, `43 .. 59` | Dùng Xẻng (`shovel`) |
| **Hòm thư & Đồng hồ đỗ xe** | Vùng hợp lệ trung tâm | Tâm `17.67, -769.54, 44.22` *(bán kính `500.0`)* | `kh_mailrobbery` & `kh_meterrobbery` |
| **Trộm siêu xe (`kh_tromsieuxe`)** | NPC nhận việc / trả giấy | *(Lấy từ phía server)* | Trả giấy `heist_papers` tại NPC giao nhiệm vụ |
| **Bác sĩ phi pháp & Bảo kê** | Các điểm `kh_gang` | *(Lấy từ phía server / DB)* | Admin tạo trong `crimeadmin` |

<details>
<summary>📍 Xem tọa độ chi tiết từng cây Gỗ lậu (8 điểm) & từng mỏ Vàng lậu (8 điểm)</summary>

**8 cây Gỗ lậu (`kh_golau/shared/locations.lua`):**
- `584.0712, 4443.1597, 96.9487, 72.1865`
- `584.3304, 4463.5986, 107.2174, 358.9584`
- `559.5789, 4491.4092, 110.7200, 335.9655`
- `532.2144, 4506.3911, 111.4656, 29.5936`
- `515.1548, 4488.5166, 112.4949, 163.0409`
- `535.7990, 4465.1758, 85.6224, 22.5097`
- `508.8259, 4436.2393, 81.1627, 263.9992`
- `552.1558, 4445.2700, 86.4562, 186.2511`

**8 mỏ Vàng lậu (`kh_vanglau/shared/locations.lua`):**
- `1892.0381, 3264.6143, 60.4798, 292.2817`
- `1895.7996, 3270.9797, 56.8627, 289.9646`
- `1902.7637, 3259.9607, 48.9771, 38.3182`
- `1884.4668, 3263.9272, 53.5397, 143.7773`
- `1905.4722, 3267.0591, 52.3523, 245.0593`
- `1887.3184, 3280.6550, 49.3670, 293.8724`
- `1882.3929, 3275.8315, 52.0835, 199.5829`
- `1888.4398, 3257.2700, 53.1408, 53.2528`

</details>

---

### 3.4. Hệ Thống Phi Vụ `0r-illegalpack`

| Phi vụ | Vị trí chính (`x, y, z[, w]`) | Điểm phụ / Giao hàng |
|---|---|---|
| **Bán góc phố (`corner_deal`)** | • Rủi ro thấp: `2319.5386, 5074.2871, 45.6101` (r=50)<br>• Rủi ro vừa: `59.3743, -1901.7849, 21.6863` (r=50)<br>• Rủi ro cao: `33.8028, 256.6443, 109.6017` (r=50) | Đứng trong vòng tròn để bán gói Meth/Cần sa/Cocaine |
| **Tiền giả (`counterfeit_money`)** | • Shell Lab: `84.04, -1551.96, 29.6` & `-1083.1752, -1262.0634, 5.5935`<br>• MLO Lab: `198.9336, 2459.0754, 55.6908` | Interior làm việc: `1121.897, -3195.338, -40.4025` |
| **Cần sa (`weed_job`)** | • Shell Lab: `2566.7854, 4273.9097, 41.9890` & `1546.7220, 2166.5020, 78.7224`<br>• MLO Lab: `198.9336, 2459.0754, 55.6908` | Interior làm việc: `1051.491, -3196.536, -39.14842` |
| **Nấu Meth (`meth_job`)** | • Shell Lab: `2200.7668, 3318.1777, 46.9442` / `1569.6664, -2130.1208, 78.3301` / `916.6868, 3576.9949, 33.5550`<br>• MLO Lab: `198.9336, 2459.0754, 55.6908` | Interior làm việc: `1009.5, -3196.6, -38.99682` |
| **Cocaine (`cocaine_job`)** | • Shell Lab: `1002.5323, -1527.9481, 30.8359` / `173.5297, 2778.8118, 46.0773` / `2318.8870, 2553.4263, 47.6905`<br>• MLO Lab: `198.9336, 2459.0754, 55.6908` | Interior làm việc: `1093.6, -3196.6, -38.99841` |
| **Rượu lậu (`moonshine`)** | • NPC nhận việc: `283.7112, 6795.4688, 14.6949, 253.0113`<br>• Khu nấu: `1540.7693, 6335.1919, 24.0742` (r=50) | Giao hàng: `-685.9651, 5787.2026, 17.3309, 219.8593` |
| **Cướp giật (`bag_snatch`)** | • Bãi xe 1: `658.3257, 637.8564, 128.9108`<br>• Bãi xe 2: `343.2067, 3408.9004, 36.5082` | Giao túi: `(1918.65, 587.26)`, `(1212.09, 1892.81)`, `(774.83, 2171.13)`, `(731.95, 2575.50)`, `(698.41, 2889.80)` |
| **Đấm bốc NPC (`npc_boxing`)** | • NPC: `-307.5648, -1623.3242, 30.8488, 231.1333`<br>• Sàn đấu: `-302.4370, -1641.3625, 32.1851` | Thắng 2 trận đấu tay không |
| **Tiệm rã xe (`chop_shop`)** | • Lấy xe: `-462.2772, 641.7559, 144.1884` & `-710.04, 643.80, 154.83` | Điểm rã: `(-555.86, -1684.70)`, `(-417.91, -1685.77)`, `(1741.10, 3318.36)`, `(2350.81, 3127.95)` |
| **Giao hàng lậu (`illegal_delivery`)** | • Kho lấy xe & thùng: `-70.67, -2230.22, 7.63` / `-84.61, -2231.28, 6.81` | 30 điểm giao rải tại Los Santos & Sandy Shores |
| **Buôn lậu súng (`gun_smuggling`)** | • NPC: `-462.9305, -2748.3926, 5.0002, 11.2053`<br>• Xe nâng: `-47.54, -2423.39, 5.46, 90.0` | 4 điểm giao: `(33.33, -2681.22)`, `(666.34, -2671.67)`, `(1012.10, -2523.02)`, `(693.90, -831.95)` |
| **Lừa đảo (`fraud`)** | • ATM: `-386.8752, 6046.0938, 31.5017, 318.0056`<br>• Laptop ghi thẻ: `1275.10, -1709.90, 54.50, 0.0` | Banker rút tiền: `149.80, -1041.60, 29.58` |
| **Buôn lậu động vật (`chicken_kidnapping`)** | • Trang trại: `1460.0917, 1113.3566, 114.3272` | Xe & giao hàng: `1091.27, 2635.77, 37.80` |
| **Giao ma túy máy bay (`plane_drug_delivery`)** | • Sân bay Sandy Shores: `1729.82, 3282.56, 41.90` & `1750.34, 3288.51, 41.91` | 15 điểm thả hàng trên không (`altitude 80–600m`), trả máy bay `1739.58, 3283.35, 41.09` |
| **Trộm ô tô (`car_theft`)** | • Lấy xe: `2133.24, 4785.09, 40.97` & `1521.98, 1718.20, 110.01` | Giao xe: `1565.26, -2140.47, 76.6312` & `598.6751, -430.8378, 23.7449` |
| **Container trực thăng (`container_heli`)** | • Cảng: `1114.81, -3142.48, 5.5` & `1158.48, -3080.15, 5.5` | Giao container: `2840.8608, -1447.6238, 40.5677` & `3311.0664, -90.3273, 51.5395` |
