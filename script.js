// ==========================================
// CƠ SỞ DỮ LIỆU CÁC BỘ ĐỀ THI HỘI THI BÍ THƯ CHI BỘ
// ==========================================
const ALL_EXAMS = {
    exam1: [
        {
            question: "Câu 1: Theo Hướng dẫn số 01-HD/TW, việc xác nhận kết quả thẩm tra lý lịch của người vào Đảng khi gửi theo đường công văn trong nước không được chậm quá bao nhiêu ngày làm việc kể từ khi nhận được công văn đề nghị thẩm tra?",
            answers: { a: "15 ngày làm việc", b: "20 ngày làm việc", c: "30 ngày làm việc", d: "45 ngày làm việc" },
            correctAnswer: "c"
        },
        {
            question: "Câu 2: Đảng viên dự bị phải viết bản tự kiểm điểm đề nghị công nhận đảng viên chính thức sau thời gian:",
            answers: { a: "10 tháng kể từ ngày kết nạp.", b: "11 tháng kể từ ngày kết nạp.", c: "12 tháng kể từ ngày chi bộ kết nạp.", d: "12 tháng kể từ ngày cấp ủy ra quyết định kết nạp." },
            correctAnswer: "c"
        },
        {
            question: "Câu 3: Theo Quy định số 366-QĐ/TW, trong mục đích của công tác kiểm điểm, đánh giá, nội dung nào được nêu trước?",
            answers: { a: "Xây dựng tiêu chí đánh giá.", b: "Bảo đảm sự thống nhất, đồng bộ.", c: "Phát hiện, xử lý vi phạm.", d: "Đổi mới phương pháp đánh giá." },
            correctAnswer: "b"
        },
        {
            question: "Câu 4: Theo Quy định, đảng viên là người có công với cách mạng, đảng viên hưởng trợ cấp bệnh binh, trợ cấp mất sức lao động, trợ cấp bảo trợ xã hội hằng tháng thì mức đóng đảng phí bằng:",
            answers: { a: "30% mức quy định.", b: "40% mức quy định.", c: "50% mức quy định.", d: "70% mức quy định." },
            correctAnswer: "c"
        },
        {
            question: "Câu 5: Theo Quy định, trong thời gian từ 01/01/2026 đến hết 31/12/2027, mức đóng đảng phí của đảng viên đã đến tuổi nghỉ hưu trong điều kiện lao động bình thường bằng:",
            answers: { a: "0,1% mức lương tối thiểu tháng theo vùng.", b: "0,2% mức lương tối thiểu tháng theo vùng.", c: "0,3% mức lương tối thiểu tháng theo vùng.", d: "0,5% mức lương tối thiểu tháng theo vùng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 6: Theo Quy định số 332-QĐ/TW, đảng ủy cơ sở có từ bao nhiêu ủy viên trở lên thì bầu ban thường vụ?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 7: Theo Quy định số 332-QĐ/TW, chi bộ có đông đảng viên được bầu chi ủy không quá bao nhiêu ủy viên?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "b"
        },
        {
            question: "Câu 8: Theo Quy định số 332-QĐ/TW, căn cứ chủ yếu để xác định mô hình tổ chức đảng trong Quân đội là:",
            answers: { a: "Số lượng đảng viên của đơn vị.", b: "Cấp quản lý cán bộ.", c: "Tổ chức biên chế và nhiệm vụ của đơn vị.", d: "Địa bàn đóng quân của đơn vị." },
            correctAnswer: "c"
        },
        {
            question: "Câu 9: Theo Quy định số 332-QĐ/TW, nội dung nào sau đây là đúng?",
            answers: { a: "Mọi đảng ủy cơ sở đều có ban thường vụ.", b: "Mọi chi bộ đều có chi ủy.", c: "Đảng ủy bộ phận đều có ban thường vụ.", d: "Chỉ đảng ủy cơ sở có từ 09 cấp ủy viên trở lên mới bầu ban thường vụ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 10: Quy định số 21-QĐ/TW, ngày 11/4/2026 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng, các hình thức kỷ luật đối với tổ chức đảng gồm?",
            answers: { a: "Khiển trách, cảnh cáo, xóa tên", b: "Khiển trách, cảnh cáo, giải tán", c: "Khiển trách, cảnh cáo, giải thể", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "b"
        },
        {
            question: "Câu 11: Quy định số 21-QĐ/TW, ngày 11/4/2026 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng, các hình thức kỷ luật đối với đảng viên dự bị gồm?",
            answers: { a: "Khiển trách, cảnh cáo, cách chức, khai trừ", b: "Khiển trách, cảnh cáo, xoá tên", c: "Khiển trách, cảnh cáo", d: "Khiển trách, cảnh cáo, cách chức" },
            correctAnswer: "c"
        },
        {
            question: "Câu 12: Đảng viên vi phạm một trong các trường hợp nào sau đây thì cấp uỷ và uỷ ban kiểm tra có thẩm quyền trực tiếp xem xét, quyết định kỷ luật, không cần yêu cầu đảng viên đó phải kiểm điểm trước chi bộ?",
            answers: { a: "Vi phạm khi thực hiện nhiệm vụ cấp trên giao; nội dung vi phạm liên quan đến bí mật của Đảng và Nhà nước mà chi bộ không biết; vi phạm trước khi chuyển đến sinh hoạt ở chi bộ; vi phạm pháp luật đang bị khởi tố, tạm giam, truy nã, truy tố, xét xử.", b: "Suy thoái về đạo đức, lối sống; vi phạm kỷ luật nghiêm trọng.", c: "Vi phạm kỷ luật không gây hậu quả nghiêm trọng.", d: "Cả 3 đáp án trên đều đúng." },
            correctAnswer: "a"
        },
        {
            question: "Câu 13: Tổ chức đảng cấp dưới được uỷ quyền chậm nhất bao nhiêu ngày kể từ ngày nhận được uỷ quyền phải công bố quyết định cho tổ chức đảng, đảng viên bị kỷ luật hoặc khiếu nại kỷ luật. Nếu quá hạn trên phải báo cáo ngay với cấp có thẩm quyền quyết định?",
            answers: { a: "05 ngày", b: "10 ngày", c: "15 ngày", d: "20 ngày" },
            correctAnswer: "a"
        },
        {
            question: "Câu 14: Quy định số 21-QĐ/TW, ngày 11/4/2026 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 09/6/2025", b: "Ngày 27/6/2025", c: "Ngày 11/4/2026", d: "Ngày 08/4/2026" },
            correctAnswer: "c"
        },
        {
            question: "Câu 15: Theo Quy định số 69-QĐ/TW của Bộ Chính trị về kỷ luật tổ chức đảng, đảng viên vi phạm, có mấy tình tiết giảm nhẹ mức kỷ luật đối với tổ chức đảng?",
            answers: { a: "3", b: "4", c: "5", d: "6" },
            correctAnswer: "b"
        },
        {
            question: "Câu 16: Theo Quy định số 332-QĐ/TW, đảng ủy cơ sở có 08 cấp ủy viên thì:",
            answers: { a: "Được bầu ban thường vụ.", b: "Không bầu ban thường vụ.", c: "Được bầu không quá 03 ủy viên ban thường vụ.", d: "Do cấp trên quyết định." },
            correctAnswer: "b"
        },
        {
            question: "Câu 17: Kết luận số 01-KL/TW ngày 18/5/2021 của Bộ Chính trị nói về vấn đề gì?",
            answers: { a: "Về tiếp tục học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh trong giai đoạn mới.", b: "Về xây dựng Đảng và hệ thống chính trị, ngăn chặn “tự diễn biến”, “tự chuyển hóa” trong nội bộ.", c: "Về tiếp tục thực hiện Chỉ thị số 05-CT/TW của Bộ Chính trị “Về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh”.", d: "Về thi hành điều lệ Đảng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 18: Theo Quy định số 332-QĐ/TW, nội dung nào sau đây là đúng?",
            answers: { a: "Mọi đảng ủy cơ sở đều có ban thường vụ.", b: "Mọi chi bộ đều có chi ủy.", c: "Đảng ủy bộ phận đều có ban thường vụ.", d: "Chỉ đảng ủy cơ sở có từ 09 cấp ủy viên trở lên mới bầu ban thường vụ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 19: Theo Kết luận số 21-KL/TW, mục tiêu của công tác xây dựng, chỉnh đốn Đảng nhằm trực tiếp nâng cao năng lực nào của Đảng?",
            answers: { a: "Năng lực lãnh đạo, sức chiến đấu của tổ chức cơ sở đảng.", b: "Năng lực lãnh đạo, năng lực cầm quyền, sức chiến đấu của Đảng.", c: "Năng lực quản lý nhà nước và sức chiến đấu của Đảng.", d: "Năng lực lãnh đạo và hiệu lực quản lý của chính quyền." },
            correctAnswer: "b"
        },
        {
            question: "Câu 20: Kết luận số 21-KL/TW yêu cầu kiên quyết đấu tranh chống nội dung nào dưới đây?",
            answers: { a: "Chủ nghĩa cơ hội.", b: "Chủ nghĩa cá nhân.", c: "Chủ nghĩa bảo thủ.", d: "Chủ nghĩa hình thức." },
            correctAnswer: "b"
        },
        {
            question: "Câu 21: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT, ngày 25/12/2025 của Tổng cục Chính trị, quy định thời gian một buổi sinh hoạt thường kỳ hằng tháng đối với cấp chi bộ là bao nhiêu phút?",
            answers: { a: "Tối thiểu 90 phút đối với chi bộ có chi ủy, tối thiểu 60 phút đối với chi bộ không có chi uỷ.", b: "Tối thiểu 120 phút đối với chi bộ có chi ủy, tối thiểu 90 phút đối với chi bộ không có chi ủy.", c: "Không quá 60 phút đối với chi bộ không có chi ủy, không quá 90 phút đối với chi bộ có chi ủy.", d: "Không quá 120 phút đối với chi bộ có chi ủy, không quá 90 phút đối với chi bộ không có chi ủy." },
            correctAnswer: "a"
        },
        {
            question: "Câu 22: Đồng chí cho biết theo Hướng dẫn số 1031/HD-CT của TCCT về một số vấn đề về nghị quyết và chế độ ra nghị quyết lãnh đạo của các cấp uỷ, chi bộ trong Đảng bộ Quân đội có mấy loại Nghị quyết cơ bản?",
            answers: { a: "Có 2 loại nghị quyết cơ bản", b: "Có 3 loại nghị quyết cơ bản", c: "Có 4 loại nghị quyết cơ bản", d: "Có 5 loại nghị quyết cơ bản" },
            correctAnswer: "a"
        },
        {
            question: "Câu 23: Theo Kết luận số 21-KL/TW, đối tượng phải ngăn chặn, đẩy lùi và xử lý nghiêm là:",
            answers: { a: "Cán bộ suy thoái về đạo đức, lối sống.", b: "Đảng viên suy thoái về tư tưởng chính trị.", c: "Cán bộ, đảng viên suy thoái về tư tưởng chính trị, đạo đức, lối sống; biểu hiện “tự diễn biến”, “tự chuyển hóa”.", d: "Tổ chức đảng yếu kém kéo dài." },
            correctAnswer: "c"
        },
        {
            question: "Câu 24: Đồng chí cho biết Hướng dẫn số 2800/HD-SĐ của Sư đoàn về đăng ký sổ sách, văn kiện CTĐ, CTCT năm 2026, dung lượng dự thảo nghị quyết tháng khoảng bao nhiêu trang A4?",
            answers: { a: "2-3 trang A4", b: "Không quá 3 trang A4", c: "Không quá 4 trang A4", d: "3-5 trang A4" },
            correctAnswer: "b"
        },
        {
            question: "Câu 25: Đồng chí cho biết quy trình ra nghị quyết có mấy bước?",
            answers: { a: "2 bước", b: "3 bước", c: "4 bước", d: "5 bước" },
            correctAnswer: "b"
        },
        {
            question: "Câu 26: Theo Hướng dẫn số 2800-HD/CT ngày 12/12/2025 của Phòng Chính trị Sư đoàn, bố cục Nghị quyết gồm mấy phần?",
            answers: { a: "02 phần", b: "03 phần", c: "04 phần", d: "05 phần" },
            correctAnswer: "a"
        },
        {
            question: "Câu 27: Theo Kết luận số 21-KL/TW, nguyên nhân nào sau đây được nêu đối với một số cấp ủy, tổ chức đảng, cán bộ lãnh đạo, quản lý?",
            answers: { a: "Chưa phát huy dân chủ trực tiếp ở cơ sở.", b: "Còn thụ động, trông chờ vào sự chỉ đạo, hướng dẫn của cấp trên.", c: "Thiếu cán bộ có trình độ chuyên môn cao.", d: "Chưa có cơ chế phối hợp liên ngành." },
            correctAnswer: "b"
        },
        {
            question: "Câu 28: Theo Hướng dẫn, sinh hoạt chi bộ thường kỳ hằng tháng được gắn với sinh hoạt ngày Đảng, ngày chính trị và văn hóa tinh thần vào thời điểm nào?",
            answers: { a: "Thứ Hai tuần đầu tháng", b: "Thứ Tư tuần đầu tháng", c: "Thứ Năm tuần đầu tháng", d: "Thứ Sáu tuần cuối tháng" },
            correctAnswer: "c"
        },
        {
            question: "Câu 29: Đầu năm hoặc đầu quý, chi bộ phải xây dựng kế hoạch gì để báo cáo cấp ủy cấp trên trực tiếp theo dõi, chỉ đạo?",
            answers: { a: "Kế hoạch kiểm tra, giám sát", b: "Kế hoạch phát triển đảng viên", c: "Kế hoạch sinh hoạt chuyên đề", d: "Kế hoạch giáo dục chính trị" },
            correctAnswer: "c"
        },
        {
            question: "Câu 30: Trong tháng tổ chức sinh hoạt chuyên đề và sinh hoạt thường kỳ cùng một buổi thì thời gian tối thiểu là:",
            answers: { a: "90 phút", b: "100 phút", c: "110 phút", d: "120 phút" },
            correctAnswer: "d"
        },
        {
            question: "Câu 31: Thời gian dành để thông báo thời sự, quán triệt nghị quyết của cấp trên trong một buổi sinh hoạt chi bộ không được quá:",
            answers: { a: "15 phút", b: "20 phút", c: "30 phút", d: "45 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 32: Đồng chí cho biết Chỉ thị số 732-CT/ĐU của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”, “Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 10/12/2022", b: "Ngày 11/12/2022", c: "Ngày 12/12/2022", d: "Ngày 13/12/2022" },
            correctAnswer: "c"
        },
        {
            question: "Câu 33: Đồng chí cho biết nội dung “Chi bộ bốn tốt”, “Đảng bộ cơ sở bốn tốt” theo Chỉ thị 732 của Thường vụ Đảng ủy Quân khu về xây dựng chi bộ bốn tốt”, “đảng bộ cơ sở bốn tốt”?",
            answers: { a: "Hoàn thành tốt nhiệm vụ được giao; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", b: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; chấp hành kỷ luật tốt; cán bộ, đảng viên tốt.", c: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", d: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết tốt, kỷ luật nghiêm; cán bộ, đảng viên tốt." },
            correctAnswer: "c"
        },
        {
            question: "Câu 34: Đồng chí cho biết theo Hướng dẫn 2292/HD-CT ngày 21/12/2017 của TCCT về Hướng dẫn CTĐ, CTCT trong chuyển TTSSCĐ của QĐND và DQTV quy định thời gian họp cấp ủy, chi bộ ở trạng thái SSCĐ cao là bao nhiêu?",
            answers: { a: "Không quá 60 phút", b: "Không quá 45 phút", c: "Không quá 30 phút", d: "Không quá 20 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 35: Đồng chí cho biết theo Hướng dẫn 144/HD-CT của Phòng Chính trị Sư đoàn về CTĐ, CTCT trong chuyển TTSSCĐ cấp Trung đoàn, Tiểu đoàn, Đại đội, tổ chức họp cấp uỷ, chi bộ ra nghị quyết lãnh đạo đơn vị thực hiện nhiệm vụ trong trạng thái SSCĐ cao và chuẩn bị mọi mặt để chuyển lên trạng thái SSCĐ toàn bộ ở đâu?",
            answers: { a: "Vị trí thường xuyên", b: "Khu sơ tán", c: "Khu tập trung bí mật", d: "Khu tập kết chiến đấu" },
            correctAnswer: "b"
        },
        {
            question: "Câu 36: Đồng chí cho biết theo Quy định số 430/QyĐ-CT của Phòng Chính trị Sư đoàn, có mấy loại kế hoạch CTĐ, CTCT phải mang theo trong thực hiện nhiệm vụ?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "b"
        },
        {
            question: "Câu 37: Theo Hướng dẫn, trước thời gian sinh hoạt chi bộ ít nhất bao nhiêu ngày, chi ủy (bí thư, phó bí thư) phải gửi tài liệu sinh hoạt đến đảng viên?",
            answers: { a: "Trong ngày tổ chức sinh hoạt", b: "12 giờ", c: "Ít nhất 01 ngày", d: "03 ngày" },
            correctAnswer: "c"
        },
        {
            question: "Câu 38: Theo khung tiêu chí đánh giá chất lượng sinh hoạt chi bộ, tiêu chí “Tổ chức sinh hoạt chi bộ” được chấm tối đa bao nhiêu điểm?",
            answers: { a: "25 điểm", b: "30 điểm", c: "35 điểm", d: "40 điểm" },
            correctAnswer: "d"
        },
        {
            question: "Câu 39: Muốn được tính điểm tối đa ở tiêu chí tỷ lệ đảng viên dự sinh hoạt, tỷ lệ đảng viên tham dự phải đạt:",
            answers: { a: "Từ 80% trở lên", b: "Từ 85% trở lên", c: "Từ 90% trở lên", d: "100%" },
            correctAnswer: "c"
        },
        {
            question: "Câu 40: Theo Hướng dẫn, kết quả đánh giá chất lượng sinh hoạt chi bộ được sử dụng làm cơ sở để đánh giá mức độ hoàn thành nhiệm vụ của đối tượng nào?",
            answers: { a: "Chỉ chi bộ.", b: "Chỉ bí thư chi bộ.", c: "Chỉ cấp ủy cấp trên trực tiếp.", d: "Chi bộ, bí thư (phó bí thư) chi bộ và cấp ủy, bí thư cấp ủy cấp trên trực tiếp." },
            correctAnswer: "d"
        },
        {
            question: "Câu 41: Độ tuổi của người vào Đảng tại thời điểm chi bộ xét kết nạp là bao nhiêu?",
            answers: { a: "Từ đủ 18 tuổi đến đủ 55 tuổi.", b: "Từ đủ 18 tuổi đến đủ 60 tuổi (tính theo tháng)", c: "Từ đủ 20 tuổi đến đủ 60 tuổi.", d: "Không giới hạn độ tuổi." },
            correctAnswer: "b"
        },
        {
            question: "Câu 42: Nguyên tắc tổ chức cơ bản của Đảng là gì?",
            answers: { a: "Tập thể lãnh đạo, cá nhân phụ trách.", b: "Tự phê bình và phê bình.", c: "Tập trung dân chủ.", d: "Kỷ luật nghiêm minh, tự giác." },
            correctAnswer: "c"
        },
        {
            question: "Câu 43: Khi giải quyết công việc, bí thư không được làm điều gì?",
            answers: { a: "Lấy danh nghĩa cấp ủy để quyết định những vấn đề thuộc thẩm quyền của tập thể cấp ủy.", b: "Thống nhất với người chỉ huy.", c: "Lắng nghe ý kiến của cấp dưới.", d: "Tham mưu cho ban thường vụ." },
            correctAnswer: "a"
        },
        {
            question: "Câu 44: Một chi bộ có đông đảng viên thì bầu chi ủy không quá bao nhiêu thành viên?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "b"
        },
        {
            question: "Câu 45: Theo quy định hiện hành của Ban Bí thư, thẻ đảng viên được kiểm tra kỹ thuật theo định kỳ mấy năm một lần?",
            answers: { a: "3 năm một lần.", b: "5 năm 2 lần.", c: "5 năm một lần.", d: "Mỗi năm 1 lần" },
            correctAnswer: "c"
        },
        {
            question: "Câu 46: Quy định 144-QĐ/TW xác định chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới gồm mấy điều?",
            answers: { a: "3 điều.", b: "4 điều.", c: "5 điều.", d: "19 điều." },
            correctAnswer: "c"
        },
        {
            question: "Câu 47: Điều lệ Đảng Cộng sản Việt Nam quy định cơ quan lãnh đạo cao nhất của Đảng là cơ quan nào?",
            answers: { a: "Ban chấp hành Trung ương.", b: "Bộ Chính trị", c: "Ban Bí thư", d: "Đại hội đại biểu toàn quốc." },
            correctAnswer: "d"
        },
        {
            question: "Câu 48: Việc thẩm tra lý lịch người vào Đảng trong lực lượng vũ trang được đối chiếu với tài liệu nào?",
            answers: { a: "Lý lịch khai khi nhập ngũ hoặc khi được tuyển sinh, tuyển dụng.", b: "Sổ hộ khẩu gia đình.", c: "Học bạ trường phổ thông.", d: "Chỉ căn cứ vào lời khai hiện tại." },
            correctAnswer: "a"
        },
        {
            question: "Câu 49: Theo Quy định, thời hạn tối đa của một lần miễn hoặc giảm mức đóng đảng phí là:",
            answers: { a: "06 tháng.", b: "09 tháng.", c: "12 tháng.", d: "Không quy định." },
            correctAnswer: "c"
        },
        {
            question: "Câu 50: Theo Quy định, từ 01/01/2028, mức đóng của đảng viên đã đến tuổi nghỉ hưu tăng thêm bao nhiêu so với giai đoạn trước?",
            answers: { a: "0,1%.", b: "0,2%.", c: "0,3%.", d: "0,5%." },
            correctAnswer: "a"
        }
    ],
    exam2: [
        {
            question: "Câu 1: Theo Hướng dẫn số 01-HD/TW, việc xác nhận kết quả thẩm tra lý lịch của người vào Đảng khi gửi theo đường công văn trong nước không được chậm quá bao nhiêu ngày làm việc kể từ khi nhận được công văn đề nghị thẩm tra?",
            answers: { a: "15 ngày làm việc", b: "20 ngày làm việc", c: "30 ngày làm việc", d: "45 ngày làm việc" },
            correctAnswer: "c"
        },
        {
            question: "Câu 2: Người xin vào Đảng đã được cấp Giấy chứng nhận học lớp bồi dưỡng nhận thức về Đảng, nhưng quá thời hạn nào mà chi bộ chưa xem xét đề nghị kết nạp thì phải học lại để được cấp giấy chứng nhận mới?",
            answers: { a: "24 tháng", b: "36 tháng", c: "48 tháng", d: "60 tháng" },
            correctAnswer: "d"
        },
        {
            question: "Câu 3: Theo Hướng dẫn số 01-HD/TW, sau khi lập hồ sơ đề nghị xét kết nạp người vào Đảng, nếu quá bao nhiêu tháng chi bộ chưa xem xét đề nghị kết nạp thì phải làm lại một số tài liệu trong hồ sơ?",
            answers: { a: "06 tháng", b: "12 tháng", c: "18 tháng", d: "24 tháng" },
            correctAnswer: "b"
        },
        {
            question: "Câu 4: Theo Hướng dẫn số 01-HD/TW, Ban Tổ chức Trung ương hướng dẫn kiểm tra tình hình quản lý, sử dụng thẻ đảng viên trong toàn Đảng theo định kỳ:",
            answers: { a: "02 năm một lần.", b: "03 năm một lần.", c: "04 năm một lần.", d: "05 năm một lần." },
            correctAnswer: "d"
        },
        {
            question: "Câu 5: Hình thức khen thưởng đối với đảng viên?",
            answers: { a: "Tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước.", b: "Tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương.", c: "Biểu dương, tặng giấy khen, bằng khen, Huy hiệu Đảng và các danh hiệu vinh dự khác của Đảng và Nhà nước.", d: "Biểu dương, tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước." },
            correctAnswer: "d"
        },
        {
            question: "Câu 6: Đối với người đang học tập tập trung tại cơ sở đào tạo hoặc đang công tác biệt phái, tổ chức đảng nơi học tập hoặc nơi biệt phái xem xét kết nạp khi thời gian học tập, công tác biệt phái từ?",
            answers: { a: "06 tháng trở lên.", b: "09 tháng trở lên.", c: "12 tháng trở lên.", d: "18 tháng trở lên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 7: Theo Hướng dẫn số 01-HD/TW, đối với người trên 60 tuổi muốn được xem xét kết nạp Đảng, ngoài các điều kiện khác còn phải được?",
            answers: { a: "Ban Tổ chức Trung ương đồng ý bằng văn bản.", b: "Thường trực cấp ủy cấp tỉnh đồng ý bằng văn bản.", c: "Ban Chấp hành đảng bộ cấp trên trực tiếp đồng ý.", d: "Ban Thường vụ cấp ủy trực thuộc Trung ương đồng ý bằng văn bản trước khi cấp có thẩm quyền quyết định kết nạp." },
            correctAnswer: "d"
        },
        {
            question: "Câu 8: Chương trình buổi lễ kết nạp đảng viên thực hiện mấy nội dung?",
            answers: { a: "6 nội dung", b: "7 nội dung", c: "8 nội dung", d: "9 nội dung" },
            correctAnswer: "b"
        },
        {
            question: "Câu 9: Số lượng cấp uỷ viên của đảng uỷ bộ phận là bao nhiêu đồng chí?",
            answers: { a: "Không quá 9 đồng chí", b: "Không quá 5 đồng chí", c: "Không quá 7 đồng chí", d: "Không quá 11 đồng chí" },
            correctAnswer: "c"
        },
        {
            question: "Câu 10: Phương châm thi hành kỷ luật của Đảng là gì?",
            answers: { a: "Nghiêm minh, chính xác, kịp thời", b: "Tự giác, nghiêm minh", c: "Công minh, chính xác, kịp thời", d: "Nghiêm minh, tự giác, kịp thời" },
            correctAnswer: "c"
        },
        {
            question: "Câu 11: Quy định số 21 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng, các hình thức kỷ luật đối với tổ chức đảng gồm?",
            answers: { a: "Khiển trách, cảnh cáo, xóa tên", b: "Khiển trách, cảnh cáo, giải tán", c: "Khiển trách, cảnh cáo, giải thể", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "b"
        },
        {
            question: "Câu 12: Quy định số 21 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng, các hình thức kỷ luật đối với đảng viên chính thức gồm?",
            answers: { a: "Khiển trách, cảnh cáo, cách chức, khai trừ", b: "Khiển trách, cảnh cáo, cách chức, xoá tên", c: "Khiển trách, cảnh cáo, xoá tên", d: "Khiển trách, cảnh cáo, cách chức" },
            correctAnswer: "a"
        },
        {
            question: "Câu 13: Quy định số 21 của Ban Chấp hành Trung ương Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng, các hình thức kỷ luật đối với đảng viên dự bị gồm?",
            answers: { a: "Khiển trách, cảnh cáo, cách chức, khai trừ", b: "Khiển trách, cảnh cáo, xoá tên", c: "Khiển trách, cảnh cáo", d: "Khiển trách, cảnh cáo, cách chức" },
            correctAnswer: "c"
        },
        {
            question: "Câu 14: Chi bộ có thẩm quyền ra quyết định kỷ luật đảng viên tới hình thức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Khiển trách, cảnh cáo (xóa tên trong danh sách đảng viên đối với đảng viên dự bị)", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "d"
        },
        {
            question: "Câu 15: Tổ chức đảng bị kỷ luật khiển trách, cảnh cáo do cấp nào quyết định?",
            answers: { a: "Cấp ủy cấp trên trực tiếp quyết định.", b: "Cấp ủy trực thuộc Quân uỷ trung ương quyết định.", c: "Cấp ủy hoặc ban thường vụ cấp ủy cấp trên trực tiếp quyết định", d: "Ban Chấp hành Trung ương quyết định" },
            correctAnswer: "c"
        },
        {
            question: "Câu 16: Đảng viên vi phạm một trong các trường hợp nào sau đây thì cấp uỷ và uỷ ban kiểm tra có thẩm quyền trực tiếp xem xét, quyết định kỷ luật, không cần yêu cầu đảng viên đó phải kiểm điểm trước chi bộ?",
            answers: { a: "Vi phạm khi thực hiện nhiệm vụ cấp trên giao; nội dung vi phạm liên quan đến bí mật của Đảng và Nhà nước mà chi bộ không biết; vi phạm trước khi chuyển đến sinh hoạt ở chi bộ; vi phạm pháp luật đang bị khởi tố, tạm giam, truy nã, truy tố, xét xử.", b: "Suy thoái về đạo đức, lối sống; vi phạm kỷ luật nghiêm trọng.", c: "Vi phạm kỷ luật không gây hậu quả nghiêm trọng.", d: "Cả 3 đáp án trên đều đúng." },
            correctAnswer: "a"
        },
        {
            question: "Câu 17: Đảng viên sinh hoạt đảng tạm thời, nếu vi phạm kỷ luật thì cấp uỷ nơi đảng viên sinh hoạt tạm thời có trách nhiệm xem xét, xử lý kỷ luật tới mức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Cách chức", d: "Khai trừ" },
            correctAnswer: "b"
        },
        {
            question: "Câu 18: Theo Hướng dẫn số 01-HD/TW, khi người xin vào Đảng chuyển đơn vị công tác sau khi hồ sơ đã gửi lên cấp có thẩm quyền nhưng chưa có quyết định kết nạp, cấp ủy nơi chuyển đến phải ban hành quyết định kết nạp trong thời hạn bao nhiêu ngày làm việc kể từ khi nhận được công văn và hồ sơ?",
            answers: { a: "15 ngày.", b: "20 ngày.", c: "30 ngày.", d: "45 ngày." },
            correctAnswer: "c"
        },
        {
            question: "Câu 19: Theo Hướng dẫn số 01-HD/TW, đối với người vào Đảng là ngư dân thường xuyên làm việc ngoài biển, nếu không đủ trình độ học vấn theo quy định thì yêu cầu tối thiểu là?",
            answers: { a: "Biết đọc, biết viết.", b: "Hoàn thành lớp 3.", c: "Hoàn thành chương trình giáo dục bậc tiểu học.", d: "Hoàn thành trung học cơ sở." },
            correctAnswer: "c"
        },
        {
            question: "Câu 20: Quy định số 21-QĐ/TW của Ban Chấp hành Trung ương “Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 08/4/2026", b: "Ngày 11/4/2026", c: "Ngày 28/7/2021", d: "Ngày 29/7/2021" },
            correctAnswer: "b"
        },
        {
            question: "Câu 21: Theo Hướng dẫn số 01-HD/TW, khi nghiên cứu hồ sơ đảng viên tại phòng hồ sơ, người nghiên cứu được phép thực hiện hành vi nào dưới đây?",
            answers: { a: "Ghi chú vào hồ sơ để tiện theo dõi.", b: "Chụp ảnh toàn bộ hồ sơ.", c: "Bổ sung tài liệu còn thiếu.", d: "Không được tự ý xóa, sửa chữa, ghi thêm, đưa thêm hoặc làm thất lạc tài liệu trong hồ sơ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 22: Theo Quy định số 01-QĐ/TW, Quy định này có hiệu lực thi hành từ thời điểm nào?",
            answers: { a: "Ngày 03/02/2026.", b: "Ngày 06/02/2026.", c: "Ngày 01/02/2026.", d: "Ngày 01/01/2026." },
            correctAnswer: "c"
        },
        {
            question: "Câu 23: Đảng viên chưa đến tuổi nghỉ hưu trong điều kiện lao động bình thường đóng đảng phí bằng bao nhiêu phần trăm mức lương tối thiểu tháng theo vùng trong thời gian từ 01/01/2026 đến hết 31/12/2027?",
            answers: { a: "0,2%.", b: "0,3%.", c: "0,5%.", d: "1%." },
            correctAnswer: "b"
        },
        {
            question: "Câu 24: Kết luận số 01-KL/TW ngày 18/5/2021 của Bộ Chính trị nói về vấn đề gì?",
            answers: { a: "Về tiếp tục học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh trong giai đoạn mới.", b: "Về xây dựng Đảng và hệ thống chính trị, ngăn chặn “tự diễn biến”, “tự chuyển hóa” trong nội bộ.", c: "Về tiếp tục thực hiện Chỉ thị số 05-CT/TW của Bộ Chính trị “Về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh”.", d: "Về thi hành điều lệ Đảng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 25: Kể từ ngày 01/01/2028, đảng viên đã đến tuổi nghỉ hưu trong điều kiện lao động bình thường đóng đảng phí bằng?",
            answers: { a: "0,2% mức lương tối thiểu tháng theo vùng.", b: "0,3% mức lương tối thiểu tháng theo vùng.", c: "0,5% mức lương tối thiểu tháng theo vùng.", d: "0,4% mức lương tối thiểu tháng theo vùng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 26: Đảng viên có hoàn cảnh khó khăn (ngoài các trường hợp được miễn theo khoản 1 Điều 5), nếu được xem xét giảm đảng phí thì không có mức giảm nào sau đây?",
            answers: { a: "30%.", b: "50%.", c: "70%.", d: "80%." },
            correctAnswer: "d"
        },
        {
            question: "Câu 27: Mỗi lần xem xét miễn hoặc giảm mức đóng đảng phí theo khoản 2 Điều 5 được thực hiện trong thời gian tối đa là?",
            answers: { a: "03 tháng.", b: "06 tháng.", c: "12 tháng.", d: "24 tháng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 28: Theo Quy định số 01-QĐ/TW, chi bộ nào dưới đây được để lại 70% số đảng phí thu được?",
            answers: { a: "Chi bộ cơ quan cấp tỉnh.", b: "Chi bộ doanh nghiệp nhà nước.", c: "Chi bộ bệnh viện tuyến trung ương.", d: "Chi bộ đại đội." },
            correctAnswer: "d"
        },
        {
            question: "Câu 29: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT, ngày 25/12/2025 của TCCT về một số vấn đề về tiếp tục đổi mới và nâng cao chất lượng sinh hoạt chi bộ trong Đảng bộ Quân đội trong giai đoạn mới, có mấy tiêu chí đánh giá chất lượng sinh hoạt?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "d"
        },
        {
            question: "Câu 30: Theo Quy định, trường hợp đảng viên được xem xét giảm mức đóng đảng phí thì thời hạn giảm tối đa của một lần quyết định là?",
            answers: { a: "03 tháng.", b: "06 tháng.", c: "12 tháng.", d: "24 tháng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 31: Theo Điều 2 Quy định số 01-QĐ/TW, hình thức đóng đảng phí nào dưới đây được khuyến khích áp dụng?",
            answers: { a: "Chỉ bằng tiền mặt.", b: "Chỉ chuyển khoản ngân hàng.", c: "Đóng qua Cổng Dịch vụ công Quốc gia.", d: "Qua ví điện tử." },
            correctAnswer: "c"
        },
        {
            question: "Câu 32: Đảng ủy ở sư đoàn, vùng hải quân, vùng cảnh sát biển, cấp cục có đơn vị trực thuộc đủ điều kiện lập đảng bộ cơ sở; học viện, trường sĩ quan, trường đại học… có số lượng bao nhiêu ủy viên?",
            answers: { a: "Từ 7 đến 11 ủy viên.", b: "Từ 9 đến 13 ủy viên.", c: "Từ 9 đến 15 ủy viên.", d: "Từ 11 đến 15 ủy viên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 33: Theo Quy định số 332-QĐ/TW, đảng ủy cơ sở có từ bao nhiêu ủy viên trở lên thì bầu ban thường vụ?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 34: Đồng chí cho biết quy trình ra nghị quyết có mấy bước?",
            answers: { a: "2", b: "3", c: "4", d: "5" },
            correctAnswer: "b"
        },
        {
            question: "Câu 35: Theo Quy định số 332-QĐ/TW, chi bộ có đông đảng viên được bầu chi ủy không quá bao nhiêu ủy viên?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "b"
        },
        {
            question: "Câu 36: Theo Quy định số 332-QĐ/TW, việc thành lập, sáp nhập, chia tách, giải thể tổ chức đảng trong Quân đội phải căn cứ chủ yếu vào yếu tố nào?",
            answers: { a: "Nhu cầu của đơn vị.", b: "Đề nghị của cấp ủy cấp dưới.", c: "Tổ chức biên chế và nhiệm vụ của đơn vị.", d: "Số lượng đảng viên của đơn vị." },
            correctAnswer: "c"
        },
        {
            question: "Câu 37: Theo Quy định số 332-QĐ/TW, cấp ủy có thẩm quyền quyết định thành lập tổ chức đảng phải bảo đảm nguyên tắc nào?",
            answers: { a: "Phù hợp với nguyện vọng của cán bộ, đảng viên.", b: "Phù hợp với yêu cầu quản lý quân số.", c: "Đúng Điều lệ Đảng, quy định của Trung ương và tổ chức biên chế.", d: "Theo đề nghị của người chỉ huy đơn vị." },
            correctAnswer: "c"
        },
        {
            question: "Câu 38: Mức phân loại nào dưới đây không phải là mức đánh giá, phân loại chi bộ hằng năm?",
            answers: { a: "Hoàn thành tốt nhiệm vụ", b: "Hoàn thành nhiệm vụ", c: "Không hoàn thành nhiệm vụ", d: "Trong sạch vững mạnh" },
            correctAnswer: "d"
        },
        {
            question: "Câu 39: Hướng dẫn 1031/HD-CT ngày 20/6/2016 quy định nghị quyết lãnh đạo toàn diện năm cấp chi bộ không quá bao nhiêu trang?",
            answers: { a: "Không quá 3 trang khổ giấy A4.", b: "Không quá 5 trang khổ giấy A4.", c: "Không quá 6 trang khổ giấy A4.", d: "Không quá 7 trang khổ giấy A4." },
            correctAnswer: "b"
        },
        {
            question: "Câu 40: Theo Quy định số 332-QĐ/TW, đảng ủy cơ sở có 08 cấp ủy viên thì?",
            answers: { a: "Được bầu ban thường vụ.", b: "Không bầu ban thường vụ.", c: "Được bầu không quá 03 ủy viên ban thường vụ. ", d: "Do cấp trên quyết định." },
            correctAnswer: "b"
        },
        {
            question: "Câu 41: Theo Kết luận số 21-KL/TW, mục tiêu của công tác xây dựng, chỉnh đốn Đảng nhằm trực tiếp nâng cao năng lực nào của Đảng?",
            answers: { a: "Năng lực lãnh đạo, sức chiến đấu của tổ chức cơ sở đảng.", b: "Năng lực lãnh đạo, năng lực cầm quyền, sức chiến đấu của Đảng.", c: "Năng lực quản lý nhà nước và sức chiến đấu của Đảng.", d: "Năng lực lãnh đạo và hiệu lực quản lý của chính quyền." },
            correctAnswer: "b"
        },
        {
            question: "Câu 42: Theo Kết luận số 21-KL/TW, các cấp ủy, tổ chức đảng phải tập trung lãnh đạo, chỉ đạo thực hiện đồng bộ?",
            answers: { a: "Các nghị quyết và chương trình hành động.", b: "Các nhiệm vụ trước mắt.", c: "Các mục tiêu, nhiệm vụ, giải pháp chủ yếu.", d: "Các chương trình kiểm tra, giám sát." },
            correctAnswer: "c"
        },
        {
            question: "Câu 43: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT, ngày 25/12/2025 của Tổng cục Chính trị, quy định thời gian một buổi sinh hoạt thường kỳ hằng tháng đối với cấp chi bộ là bao nhiêu phút?",
            answers: { a: "Tối thiểu 90 phút đối với chi bộ có chi ủy, tối thiểu 60 phút đối với chi bộ không có chi uỷ.", b: "Tối thiểu 120 phút đối với chi bộ có chi ủy, tối thiểu 90 phút đối với chi bộ không có chi ủy.", c: "Không quá 60 phút đối với chi bộ không có chi ủy, không quá 90 phút đối với chi bộ có chi ủy.", d: "Không quá 120 phút đối với chi bộ có chi ủy, không quá 90 phút đối với chi bộ không có chi ủy." },
            correctAnswer: "a"
        },
        {
            question: "Câu 44: Trong tháng tổ chức sinh hoạt chuyên đề và sinh hoạt thường kỳ cùng một buổi thì thời gian tối thiểu là?",
            answers: { a: "90 phút", b: "100 phút", c: "110 phút", d: "120 phút" },
            correctAnswer: "d"
        },
        {
            question: "Câu 45: Đồng chí cho biết Chỉ thị số 732-CT/ĐU của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 10/12/2022", b: "Ngày 11/12/2022", c: "Ngày 12/12/2022", d: "Ngày 13/12/2022" },
            correctAnswer: "c"
        },
        {
            question: "Câu 46: Đồng chí cho biết Chỉ thị số 366-CT/ĐU của Thường vụ Đảng ủy Sư đoàn về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 02/01/2023,", b: "Ngày 03/01/2023", c: "Ngày 04/01/2023", d: "Ngày 05/01/2023" },
            correctAnswer: "b"
        },
        {
            question: "Câu 47: Thời gian dành để thông báo thời sự, quán triệt nghị quyết của cấp trên trong một buổi sinh hoạt chi bộ không được quá?",
            answers: { a: "15 phút,", b: "20 phút", c: "30 phút", d: "45 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 48: Đồng chí cho biết nội dung “Chi bộ bốn tốt”, “Đảng bộ cơ sở bốn tốt” theo Chỉ thị 732 của Thường vụ Đảng ủy Quân khu về xây dựng chi bộ bốn tốt”, “đảng bộ cơ sở bốn tốt”?",
            answers: { a: "Hoàn thành tốt nhiệm vụ được giao; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", b: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; chấp hành kỷ luật tốt; cán bộ, đảng viên tốt.", c: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", d: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết tốt, kỷ luật nghiêm; cán bộ, đảng viên tốt." },
            correctAnswer: "c"
        },
        {
            question: "Câu 49: Đồng chí cho biêt theo Hướng dẫn 2292/HD-CT ngày 21/12/2017 của TCCT về Hướng dẫn CTĐ, CTCT rtrong chuyển TTSSCĐ của QĐND và DQTV quy định thời gian họp cấp ủy, chi bộ ở trạng thái SSCĐ cao là bao nhiêu?",
            answers: { a: "Không quá 60 phút", b: "Không quá 45 phút", c: "Không quá 30 phút", d: "Không quá 20 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 50: Theo Hướng dẫn, trước thời gian sinh hoạt chi bộ ít nhất bao nhiêu ngày, chi ủy (bí thư, phó bí thư) phải gửi tài liệu sinh hoạt đến đảng viên?",
            answers: { a: "Trong ngày tổ chức sinh hoạt", b: "12 giờ", c: "Ít nhất 01 ngày", d: "03 ngày" },
            correctAnswer: "c"
        }
    ],
    exam3: [
        {
            question: "Câu 1: Đồng chí cho biết theo Hướng dẫn 144/HD-CT của Phòng Chính trị Sư đoàn về CTĐ, CTCT trong chuyển TTSSCĐ cấp Trung đoàn, Tiểu đoàn, Đại đội, tổ chức họp cấp uỷ, chi bộ ra nghị quyết lãnh đạo đơn vị thực hiện nhiệm vụ trong trạng thái SSCĐ cao và chuẩn bị mọi mặt để chuyển lên trạng thái SSCĐ toàn bộ ở đâu?",
            answers: { a: "Vị trí thường xuyên", b: "Khu sơ tán", c: "Khu tập trung bí mật", d: "Khu tập kết chiến đấu" },
            correctAnswer: "b"
        },
        {
            question: "Câu 2: Đồng chí cho biết theo Quy định số 430/QyĐ-CT của Phòng Chính trị Sư đoàn, có mấy loại kế hoạch CTĐ, CTCT phải mang theo trong thực hiện nhiệm vụ?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "b"
        },
        {
            question: "Câu 3: Theo quy định của Điều lệ Đảng cộng sản Việt Nam, đảng viên dự bị không có quyền nào sau đây?",
            answers: { a: "Được thông tin và thảo luận các vấn đề về Cương lĩnh chính trị, Điều lệ Đảng, đường lối, chủ trương, chính sách của Đảng; biểu quyết công việc của Đảng.", b: "Biểu quyết, ứng cử và bầu cử cơ quan lãnh đạo các cấp của Đảng theo quy định của Ban Chấp hành Trung ương.", c: "Phê bình và tự phê bình ở mọi cấp trong phạm vi tổ chức; báo cáo, kiến nghị với các cơ quan có trách nhiệm và yêu cầu được trả lời", d: "Trình bày ý kiến khi tổ chức đảng nhận xét, quyết định công tác hoặc thi hành kỷ luật đối với mình." },
            correctAnswer: "b"
        },
        {
            question: "Câu 4: Theo khung tiêu chí đánh giá chất lượng sinh hoạt chi bộ, tiêu chí “Tổ chức sinh hoạt chi bộ” được chấm tối đa bao nhiêu điểm?",
            answers: { a: "25 điểm", b: "30 điểm", c: "35 điểm", d: "40 điểm" },
            correctAnswer: "d"
        },
        {
            question: "Câu 5: Điều lệ Đảng cộng sản Việt Nam quy định tiến hành xử lý tổ chức đảng và đảng viên vi phạm kỷ luật như thế nào?",
            answers: { a: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý nghiêm túc, chính xác, kịp thời.", b: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý công minh, chính xác, kịp thời.", c: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý công bằng, chính xác, kịp thời.", d: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý kiên quyết, công bằng, chính xác, nhanh chóng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 6: Muốn được tính điểm tối đa ở tiêu chí tỷ lệ đảng viên dự sinh hoạt, tỷ lệ đảng viên tham dự phải đạt:",
            answers: { a: "Từ 80% trở lên", b: "Từ 85% trở lên", c: "Từ 90% trở lên", d: "100%" },
            correctAnswer: "c"
        },
        {
            question: "Câu 7: Theo Hướng dẫn, một đảng viên vắng mặt có lý do quá bao nhiêu lần liên tiếp trong năm thì chi bộ không được tính điểm tối đa về tỷ lệ dự sinh hoạt?",
            answers: { a: "02 lần", b: "03 lần", c: "04 lần", d: "05 lần" },
            correctAnswer: "b"
        },
        {
            question: "Câu 8: Theo quy định hiện hành của Ban Bí thư, thẻ đảng viên được kiểm tra kỹ thuật theo định kỳ mấy năm một lần?",
            answers: { a: "3 năm một lần.", b: "5 năm 2 lần.", c: "5 năm một lần.", d: "1 năm 1 lần" },
            correctAnswer: "c"
        },
        {
            question: "Câu 9: Sau sinh hoạt chi bộ, chậm nhất bao lâu chi ủy phải hoàn thiện, ban hành nghị quyết và báo cáo cấp trên?",
            answers: { a: "Trong ngày", b: "01-02 ngày", c: "03 ngày", d: "05 ngày" },
            correctAnswer: "b"
        },
        {
            question: "Câu 10: Theo Hướng dẫn một số nghiệp vụ về công tác tổ chức quản lý đảng viên trong Đảng bộ Quân đội do Tổng Cục Chính trị xuất bản năm 2016, đồng chí cho biết giấy giới thiệu sinh hoạt đảng nội bộ là loại nào?",
            answers: { a: "Loại 3 ô", b: "Loại 5 ô.", c: "Loại 7 ô.", d: "Loại 8 ô" },
            correctAnswer: "b"
        },
        {
            question: "Câu 11: Thời gian dành để thông báo thời sự, quán triệt nghị quyết của cấp trên trong một buổi sinh hoạt chi bộ không được quá:",
            answers: { a: "15 phút", b: "20 phút", c: "30 phút", d: "45 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 12: Những loại hình sinh hoạt chủ yếu của chi bộ là gì?",
            answers: { a: "Sinh hoạt chính trị, sinh hoạt chuyên đề, sinh hoạt tư tưởng", b: "Sinh hoạt chính trị; sinh hoạt học tập, sinh hoạt tư tưởng", c: "Sinh hoạt chính trị, sinh hoạt tự phê bình và phê bình; sinh hoạt học tập", d: "Sinh hoạt chính trị, sinh hoạt chuyên đề; sinh hoạt học tập" },
            correctAnswer: "d"
        },
        {
            question: "Câu 13: Điều lệ Đảng Cộng sản Việt Nam quy định cơ quan lãnh đạo cao nhất của Đảng là cơ quan nào?",
            answers: { a: "Ban chấp hành Trung ương.", b: "Bộ Chính trị", c: "Ban Bí thư", d: "Đại hội đại biểu toàn quốc." },
            correctAnswer: "d"
        },
        {
            question: "Câu 14: Quy định số 21-QĐ/TW của Ban Chấp hành Trung ương “Quy định về công tác Kiểm tra, giám sát và kỷ luật Đảng” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 26/7/2021", b: "Ngày 11/4/2026", c: "Ngày 28/7/2021", d: "Ngày 08/4/2026" },
            correctAnswer: "b"
        },
        {
            question: "Câu 15: Quy định số 69-QĐ/TW của Bộ Chính trị về kỷ luật tổ chức đảng, đảng viên vi phạm ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 05/7/2022", b: "Ngày 06/7/2022", c: "Ngày 07/7/2022", d: "Ngày 08/7/2022" },
            correctAnswer: "b"
        },
        {
            question: "Câu 16: Đầu năm hoặc đầu quý, chi bộ phải xây dựng kế hoạch gì để báo cáo cấp ủy cấp trên trực tiếp theo dõi, chỉ đạo?",
            answers: { a: "Kế hoạch kiểm tra, giám sát", b: "Kế hoạch phát triển đảng viên", c: "Kế hoạch sinh hoạt chuyên đề", d: "Kế hoạch giáo dục chính trị" },
            correctAnswer: "c"
        },
        {
            question: "Câu 17: Theo Hướng dẫn, sinh hoạt chi bộ thường kỳ hằng tháng được gắn với sinh hoạt ngày Đảng, ngày chính trị và văn hóa tinh thần vào thời điểm nào?",
            answers: { a: "Thứ Hai tuần đầu tháng", b: "Thứ Tư tuần đầu tháng", c: "Thứ Năm tuần đầu tháng", d: "Thứ Sáu tuần cuối tháng" },
            correctAnswer: "c"
        },
        {
            question: "Câu 18: Kết luận số 01-KL/TW ngày 18/5/2021 của Bộ Chính trị nói về vấn đề gì?",
            answers: { a: "Về tiếp tục học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh trong giai đoạn mới.", b: "Về xây dựng Đảng và hệ thống chính trị, ngăn chặn “tự diễn biến”, “tự chuyển hóa” trong nội bộ.", c: "Về tiếp tục thực hiện Chỉ thị số 05-CT/TW của Bộ Chính trị “Về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh”.", d: "Về thi hành điều lệ Đảng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 19: Tổ chức đảng bị kỷ luật khiển trách, cảnh cáo do cấp nào quyết định?",
            answers: { a: "Cấp ủy cấp trên trực tiếp quyết định.", b: "Cấp ủy trực thuộc Quân uỷ trung ương quyết định.", c: "Cấp ủy hoặc ban thường vụ cấp ủy cấp trên trực tiếp quyết định", d: "Ban Chấp hành Trung ương quyết định" },
            correctAnswer: "c"
        },
        {
            question: "Câu 20: Đảng viên vi phạm một trong các trường hợp nào sau đây thì cấp uỷ và uỷ ban kiểm tra có thẩm quyền trực tiếp xem xét, quyết định kỷ luật, không cần yêu cầu đảng viên đó phải kiểm điểm trước chi bộ?",
            answers: { a: "Vi phạm khi thực hiện nhiệm vụ cấp trên giao; nội dung vi phạm liên quan đến bí mật của Đảng và Nhà nước mà chi bộ không biết; vi phạm trước khi chuyển đến sinh hoạt ở chi bộ; vi phạm pháp luật đang bị khởi tố, tạm giam, truy nã, truy tố, xét xử.", b: "Suy thoái về đạo đức, lối sống; vi phạm kỷ luật nghiêm trọng.", c: "Vi phạm kỷ luật không gây hậu quả nghiêm trọng.", d: "Cả 3 đáp án trên đều đúng." },
            correctAnswer: "a"
        },
        {
            question: "Câu 21: Đảng viên sinh hoạt đảng tạm thời, nếu vi phạm kỷ luật thì cấp uỷ nơi đảng viên sinh hoạt tạm thời có trách nhiệm xem xét, xử lý kỷ luật tới mức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Cách chức", d: "Khai trừ" },
            correctAnswer: "b"
        },
        {
            question: "Câu 22: Kết luận số 21-KL/TW yêu cầu kiên quyết đấu tranh chống nội dung nào dưới đây?",
            answers: { a: "Chủ nghĩa cơ hội.", b: "Chủ nghĩa cá nhân.", c: "Chủ nghĩa bảo thủ.", d: "Chủ nghĩa hình thức." },
            correctAnswer: "b"
        },
        {
            question: "Câu 23: Theo Quy định số 332-QĐ/TW, nội dung nào sau đây là đúng?",
            answers: { a: "Mọi đảng ủy cơ sở đều có ban thường vụ.", b: "Mọi chi bộ đều có chi ủy.", c: "Đảng ủy bộ phận đều có ban thường vụ.", d: "Chỉ đảng ủy cơ sở có từ 09 cấp ủy viên trở lên mới bầu ban thường vụ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 24: Đồng chí cho biết theo Hướng dẫn số 1031/HD-CT của TCCT về một số vấn đề về nghị quyết và chế độ ra nghị quyết lãnh đạo của các cấp uỷ, chi bộ trong Đảng bộ Quân đội có mấy loại Nghị quyết cơ bản?",
            answers: { a: "Có 2 loại nghị quyết cơ bản", b: "Có 3 loại nghị quyết cơ bản", c: "Có 4 loại nghị quyết cơ bản", d: "Có 5 loại nghị quyết cơ bản" },
            correctAnswer: "a"
        },
        {
            question: "Câu 25: Theo Quy định số 332-QĐ/TW, khi đơn vị được điều chỉnh tổ chức biên chế nhưng chưa có quyết định của cấp có thẩm quyền về tổ chức đảng, tổ chức đảng:",
            answers: { a: "Đương nhiên chấm dứt hoạt động.", b: "Vẫn hoạt động theo tổ chức cũ cho đến khi có quyết định mới.", c: "Phải tổ chức đại hội bất thường.", d: "Tự bầu cấp ủy mới." },
            correctAnswer: "b"
        },
        {
            question: "Câu 26: Theo Quy định số 332-QĐ/TW, khi tổ chức lại đơn vị thì tổ chức đảng:",
            answers: { a: "Giữ nguyên, không thay đổi.", b: "Tự động giải thể.", c: "Được điều chỉnh, thành lập hoặc giải thể tương ứng theo quyết định của cấp có thẩm quyền.", d: "Chờ đại hội nhiệm kỳ mới." },
            correctAnswer: "c"
        },
        {
            question: "Câu 27: Theo Quy định số 332-QĐ/TW, tổ chức đảng trong Quân đội được tổ chức theo nguyên tắc nào?",
            answers: { a: "Độc lập với hệ thống chỉ huy quân sự.", b: "Phù hợp với tổ chức biên chế, bảo đảm sự lãnh đạo tuyệt đối, trực tiếp về mọi mặt của Đảng đối với Quân đội.", c: "Theo địa bàn đóng quân.", d: "Theo quân số của từng đơn vị." },
            correctAnswer: "b"
        },
        {
            question: "Câu 28: Đồng chí cho biết quy trình ra nghị quyết có mấy bước?",
            answers: { a: "2", b: "3", c: "4", d: "5" },
            correctAnswer: "b"
        },
        {
            question: "Câu 29: Theo Quy định số 332-QĐ/TW, chi bộ có đông đảng viên được bầu chi ủy không quá bao nhiêu ủy viên?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "b"
        },
        {
            question: "Câu 30: Theo Quy định số 332-QĐ/TW, đảng ủy cơ sở có từ bao nhiêu ủy viên trở lên thì bầu ban thường vụ?",
            answers: { a: "5 ủy viên.", b: "7 ủy viên.", c: "9 ủy viên.", d: "11 ủy viên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 31: Đảng ủy ở sư đoàn, vùng hải quân, vùng cảnh sát biển, cấp cục có đơn vị trực thuộc đủ điều kiện lập đảng bộ cơ sở; học viện, trường sĩ quan, trường đại học… có số lượng bao nhiêu ủy viên?",
            answers: { a: "Từ 7 đến 11 ủy viên.", b: "Từ 9 đến 13 ủy viên.", c: "Từ 9 đến 15 ủy viên.", d: "Từ 11 đến 15 ủy viên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 32: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT của TCCT về một số vấn đề về tiếp tục nâng cao chất lượng sinh hoạt chi bộ trong Đảng bộ Quân đội trong giai đoạn mới, có mấy tiêu chí đánh giá chất lượng sinh hoạt?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "d"
        },
        {
            question: "Câu 33: Theo Quy định số 332-QĐ/TW, Ban Thường vụ Quân ủy Trung ương có số lượng bao nhiêu đồng chí?",
            answers: { a: "Từ 5 đến 7 đồng chí.", b: "Từ 7 đến 9 đồng chí.", c: "Từ 9 đến 11 đồng chí.", d: "Từ 11 đến 13 đồng chí." },
            correctAnswer: "b"
        },
        {
            question: "Câu 34: Theo Quy định, thời hạn tối đa của một lần miễn hoặc giảm mức đóng đảng phí là:",
            answers: { a: "06 tháng.", b: "09 tháng.", c: "12 tháng.", d: "Không quy định." },
            correctAnswer: "c"
        },
        {
            question: "Câu 35: Mức phân loại nào dưới đây không phải là mức đánh giá, phân loại chi bộ hằng năm?",
            answers: { a: "Hoàn thành tốt nhiệm vụ", b: "Hoàn thành nhiệm vụ", c: "Không hoàn thành nhiệm vụ", d: "Trong sạch vững mạnh" },
            correctAnswer: "d"
        },
        {
            question: "Câu 36: Hướng dẫn 1031/HD-CT ngày 20/6/2016 quy định nghị quyết lãnh đạo toàn diện năm cấp chi bộ không quá bao nhiêu trang?",
            answers: { a: "Không quá 3 trang khổ giấy A4.", b: "Không quá 5 trang khổ giấy A4.", c: "Không quá 6 trang khổ giấy A4.", d: "Không quá 7 trang khổ giấy A4." },
            correctAnswer: "b"
        },
        {
            question: "Câu 37: Theo Quy định, từ 01/01/2028, mức đóng của đảng viên đã đến tuổi nghỉ hưu tăng thêm bao nhiêu so với giai đoạn trước?",
            answers: { a: "0,1%.", b: "0,2%.", c: "0,3%.", d: "0,5%." },
            correctAnswer: "a"
        },
        {
            question: "Câu 38: Theo Quy định, từ 01/01/2028, mức đóng của đảng viên chưa đến tuổi nghỉ hưu so với giai đoạn 2026-2027 tăng thêm bao nhiêu?",
            answers: { a: "0,1%.", b: "0,2%.", c: "0,3%.", d: "0,5%." },
            correctAnswer: "b"
        },
        {
            question: "Câu 39: Theo Quy định số 01-QĐ/TW, việc đóng đảng phí bằng hình thức nào sau đây được xác định là hình thức khuyến khích, nhưng không bắt buộc?",
            answers: { a: "Chuyển khoản ngân hàng.", b: "Ví điện tử.", c: "Qua Cổng Dịch vụ công Quốc gia.", d: "Qua tài khoản của chi bộ." },
            correctAnswer: "c"
        },
        {
            question: "Câu 40: Theo Quy định, đối tượng nào dưới đây được giảm còn 50% mức đóng đảng phí theo quy định, không phải do hoàn cảnh khó khăn được cấp có thẩm quyền xem xét?",
            answers: { a: "Đảng viên bị thiệt hại do thiên tai.", b: "Đảng viên mắc bệnh hiểm nghèo.", c: "Đảng viên là người có công với cách mạng, hưởng trợ cấp bệnh binh, trợ cấp mất sức lao động hoặc trợ cấp bảo trợ xã hội hằng tháng.", d: "Đảng viên có thu nhập thấp." },
            correctAnswer: "c"
        },
        {
            question: "Câu 41: Theo Quy định, trong thời gian từ 01/01/2026 đến hết 31/12/2027, mức đóng đảng phí của đảng viên đã đến tuổi nghỉ hưu trong điều kiện lao động bình thường bằng:",
            answers: { a: "0,1% mức lương tối thiểu tháng theo vùng.", b: "0,2% mức lương tối thiểu tháng theo vùng.", c: "0,3% mức lương tối thiểu tháng theo vùng.", d: "0,5% mức lương tối thiểu tháng theo vùng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 42: Đồng chí cho biết Chỉ thị số 732-CT/ĐU của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 10/12/2022", b: "Ngày 11/12/2022", c: "Ngày 12/12/2022", d: "Ngày 13/12/2022" },
            correctAnswer: "c"
        },
        {
            question: "Câu 43: Đồng chí cho biết Chỉ thị số 366-CT/ĐU của Thường vụ Đảng ủy Sư đoàn về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 02/01/2023", b: "Ngày 03/01/2023", c: "Ngày 04/01/2023", d: "Ngày 05/01/2023" },
            correctAnswer: "b"
        },
        {
            question: "Câu 44: Đồng chí cho biết Chỉ thị số 732-CT/ĐU ngày 12/12/2022 của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” xác định mấy nhiệm vụ và giải pháp thực hiện?",
            answers: { a: "8 nhiệm vụ giải pháp", b: "7 nhiệm vụ giải pháp", c: "6 nhiệm vụ giải pháp", d: "5 nhiệm vụ giải pháp" },
            correctAnswer: "d"
        },
        {
            question: "Câu 45: Đồng chí cho biết nội dung “Chi bộ bốn tốt”, “Đảng bộ cơ sở bốn tốt” theo Chỉ thị 732 của Thường vụ Đảng ủy Quân khu về xây dựng chi bộ bốn tốt”, “đảng bộ cơ sở bốn tốt”?",
            answers: { a: "Hoàn thành tốt nhiệm vụ được giao; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", b: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; chấp hành kỷ luật tốt; cán bộ, đảng viên tốt.", c: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", d: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết tốt, kỷ luật nghiêm; cán bộ, đảng viên tốt." },
            correctAnswer: "c"
        },
        {
            question: "Câu 46: Đồng chí cho biêt theo Hướng dẫn 2292/HD-CT ngày 21/12/2017 của TCCT về Hướng dẫn CTĐ, CTCT rtrong chuyển TTSSCĐ của QĐND và DQTV quy định thời gian họp cấp ủy, chi bộ ở trạng thái SSCĐ cao là bao nhiêu?",
            answers: { a: "Không quá 60 phút", b: "Không quá 45 phút", c: "Không quá 30 phút", d: "Không quá 20 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 47: Việc kết nạp vào Đảng những người trên 60 tuổi do cấp nào xem xét, quyết định?",
            answers: { a: "Chi bộ và Đảng ủy cơ sở.", b: "Ban Thường vụ Tỉnh ủy.", c: "Cấp ủy trực thuộc Trung ương.", d: "Ban Bí thư Trung ương Đảng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 48: Người giới thiệu người vào Đảng phải là đảng viên chính thức và cùng công tác ít nhất bao lâu?",
            answers: { a: "Ít nhất 6 tháng.", b: "Ít nhất 12 tháng.", c: "Ít nhất 24 tháng.", d: "Không quy định thời gian." },
            correctAnswer: "b"
        },
        {
            question: "Câu 49: Quy định 144-QĐ/TW xác định chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới gồm mấy điều?",
            answers: { a: "3 điều.", b: "4 điều.", c: "5 điều.", d: "19 điều." },
            correctAnswer: "c"
        },
        {
            question: "Câu 50: Chi bộ có thẩm quyền ra quyết định kỷ luật đảng viên tới hình thức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Khiển trách, cảnh cáo (xóa tên trong danh sách đảng viên đối với đảng viên dự bị)", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "d"
        }
    ],
    exam4: [
        {
            question: "Câu 1: Hình thức khen thưởng đối với đảng viên?",
            answers: { a: "Tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước.", b: "Tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương.", c: "Biểu dương, tặng giấy khen, bằng khen, Huy hiệu Đảng và các danh hiệu vinh dự khác của Đảng và Nhà nước.", d: "Biểu dương, tặng giấy khen, bằng khen, Huy hiệu Đảng; tặng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước." },
            correctAnswer: "d"
        },
        {
            question: "Câu 2: Người xin vào Đảng đã được cấp Giấy chứng nhận học lớp bồi dưỡng nhận thức về Đảng, nhưng quá thời hạn nào mà chi bộ chưa xem xét đề nghị kết nạp thì phải học lại để được cấp giấy chứng nhận mới?",
            answers: { a: "24 tháng", b: "36 tháng", c: "48 tháng", d: "60 tháng" },
            correctAnswer: "d"
        },
        {
            question: "Câu 3: Điều lệ Đảng Cộng sản Việt Nam quy định cơ quan lãnh đạo cao nhất của Đảng là cơ quan nào?",
            answers: { a: "Ban chấp hành Trung ương.", b: "Bộ Chính trị", c: "Ban Bí thư", d: "Đại hội đại biểu toàn quốc." },
            correctAnswer: "d"
        },
        {
            question: "Câu 4: Đồng chí cho biết theo Hướng dẫn 2292 của TCCT về Hướng dẫn CTĐ, CTCT trong chuyển TTSSCĐ của QĐND và DQTV quy định thời gian họp cấp ủy, chi bộ ở trạng thái SSCĐ toàn bộ là bao nhiêu?",
            answers: { a: "Không quá 60 phút", b: "Không quá 30 phút", c: "Không quá 45 phút", d: "Không quá 25 phút" },
            correctAnswer: "b"
        },
        {
            question: "Câu 5: Đồng chí cho biết theo Hướng dẫn 144/HD-CT của Phòng Chính trị Sư đoàn về CTĐ, CTCT trong chuyển TTSSCĐ cấp Trung đoàn, Tiểu đoàn, Đại đội, tổ chức họp cấp uỷ, chi bộ ra nghị quyết lãnh đạo đơn vị thực hiện nhiệm vụ trong trạng thái SSCĐ cao và chuẩn bị mọi mặt để chuyển lên trạng thái SSCĐ toàn bộ ở đâu?",
            answers: { a: "Vị trí thường xuyên", b: "Khu sơ tán", c: "Khu tập trung bí mật", d: "Khu tập kết chiến đấu" },
            correctAnswer: "b"
        },
        {
            question: "Câu 6: Đồng chí cho biết theo Quy định số 430/QyĐ-CT của Phòng Chính trị Sư đoàn, có mấy loại kế hoạch CTĐ, CTCT phải mang theo trong thực hiện nhiệm vụ?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "b"
        },
        {
            question: "Câu 7: Theo quy định của Điều lệ Đảng cộng sản Việt Nam, đảng viên dự bị không có quyền nào sau đây?",
            answers: { a: "Được thông tin và thảo luận các vấn đề về Cương lĩnh chính trị, Điều lệ Đảng, đường lối, chủ trương, chính sách của Đảng; biểu quyết công việc của Đảng.", b: "Biểu quyết, ứng cử và bầu cử cơ quan lãnh đạo các cấp của Đảng theo quy định của Ban Chấp hành Trung ương.", c: "Phê bình và tự phê bình ở mọi cấp trong phạm vi tổ chức; báo cáo, kiến nghị với các cơ quan có trách nhiệm và yêu cầu được trả lời", d: "Trình bày ý kiến khi tổ chức đảng nhận xét, quyết định công tác hoặc thi hành kỷ luật đối với mình." },
            correctAnswer: "b"
        },
        {
            question: "Câu 8: Theo Hướng dẫn số 01-HD/TW, Ban Tổ chức Trung ương hướng dẫn kiểm tra tình hình quản lý, sử dụng thẻ đảng viên trong toàn Đảng theo định kỳ:",
            answers: { a: "02 năm một lần.", b: "03 năm một lần.", c: "04 năm một lần.", d: "05 năm một lần." },
            correctAnswer: "d"
        },
        {
            question: "Câu 9: Điều lệ Đảng cộng sản Việt Nam quy định tiến hành xử lý tổ chức đảng và đảng viên vi phạm kỷ luật như thế nào?",
            answers: { a: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý nghiêm túc, chính xác, kịp thời.", b: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý công minh, chính xác, kịp thời", c: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý công bằng, chính xác, kịp thời.", d: "Tổ chức đảng và đảng viên vi phạm kỷ luật phải xử lý kiên quyết, công bằng, chính xác, nhanh chóng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 10: Đối với người đang học tập tập trung tại cơ sở đào tạo hoặc đang công tác biệt phái, tổ chức đảng nơi học tập hoặc nơi biệt phái xem xét kết nạp khi thời gian học tập, công tác biệt phái từ:",
            answers: { a: "06 tháng trở lên.", b: "09 tháng trở lên.", c: "12 tháng trở lên.", d: "18 tháng trở lên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 11: Theo Hướng dẫn số 01-HD/TW, đối với người trên 60 tuổi muốn được xem xét kết nạp Đảng, ngoài các điều kiện khác còn phải được:",
            answers: { a: "Ban Tổ chức Trung ương đồng ý bằng văn bản.", b: "Thường trực cấp ủy cấp tỉnh đồng ý bằng văn bản.", c: "Ban Chấp hành đảng bộ cấp trên trực tiếp đồng ý.", d: "Ban Thường vụ cấp ủy trực thuộc Trung ương đồng ý bằng văn bản trước khi cấp có thẩm quyền quyết định kết nạp." },
            correctAnswer: "d"
        },
        {
            question: "Câu 12: Theo Hướng dẫn số 01-HD/TW, trường hợp già làng, trưởng bản, người có uy tín ở vùng đặc biệt khó khăn muốn vào Đảng nhưng không đủ trình độ học vấn thì điều kiện tối thiểu là:",
            answers: { a: "Hoàn thành chương trình tiểu học.", b: "Hoàn thành lớp 5.", c: "Hoàn thành lớp 3.", d: "Biết đọc, biết viết chữ quốc ngữ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 13: Đảng viên chưa đến tuổi nghỉ hưu trong điều kiện lao động bình thường đóng đảng phí bằng bao nhiêu phần trăm mức lương tối thiểu tháng theo vùng trong thời gian từ 01/01/2026 đến hết 31/12/2027?",
            answers: { a: "0,2%.", b: "0,3%.", c: "0,5%.", d: "1%." },
            correctAnswer: "b"
        },
        {
            question: "Câu 14: Theo Quy định, trường hợp đảng viên được xem xét giảm mức đóng đảng phí thì thời hạn giảm tối đa của một lần quyết định là:",
            answers: { a: "03 tháng.", b: "06 tháng.", c: "12 tháng.", d: "24 tháng." },
            correctAnswer: "c"
        },
        {
            question: "Câu 15: Đồng chí cho biết Chỉ thị số 732-CT/ĐU của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 10/12/2022", b: "Ngày 11/12/2022", c: "Ngày 12/12/2022", d: "Ngày 13/12/2022" },
            correctAnswer: "c"
        },
        {
            question: "Câu 16: Theo Quy định, từ ngày 01/01/2028, mức đóng đảng phí của đảng viên chưa đến tuổi nghỉ hưu trong điều kiện lao động bình thường là:",
            answers: { a: "0,2% mức lương tối thiểu tháng theo vùng.", b: "0,5% mức lương tối thiểu tháng theo vùng.", c: "0,3% mức lương tối thiểu tháng theo vùng.", d: "1% mức lương tối thiểu tháng theo vùng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 17: Theo Quy định, đảng viên không đóng đảng phí 03 tháng trong năm mà không có lý do chính đáng, chi bộ thực hiện bước nào trước?",
            answers: { a: "Xóa tên ngay.", b: "Khai trừ ngay.", c: "Xem xét, đề nghị cấp có thẩm quyền quyết định xóa tên.", d: "Cảnh cáo." },
            correctAnswer: "c"
        },
        {
            question: "Câu 18: Theo Quy định, từ 01/01/2028, mức đóng của đảng viên đã đến tuổi nghỉ hưu tăng thêm bao nhiêu so với giai đoạn trước?",
            answers: { a: "0,1%.", b: "0,2%.", c: "0,3%.", d: "0,5%." },
            correctAnswer: "a"
        },
        {
            question: "Câu 19: Theo Quy định số 332-QĐ/TW, chi bộ có từ bao nhiêu đảng viên chính thức trở lên thì bầu chi ủy?",
            answers: { a: "Từ 7 đảng viên chính thức trở lên.", b: "Từ 8 đảng viên chính thức trở lên.", c: "Từ 9 đảng viên chính thức trở lên.", d: "Từ 10 đảng viên chính thức trở lên." },
            correctAnswer: "c"
        },
        {
            question: "Câu 20: Đồng chí cho biết quy trình ra nghị quyết có mấy bước?",
            answers: { a: "2", b: "3", c: "4", d: "5" },
            correctAnswer: "b"
        },
        {
            question: "Câu 21: Theo Quy định số 332-QĐ/TW, trường hợp thành lập đơn vị mới thì việc thành lập tổ chức đảng được thực hiện:",
            answers: { a: "Sau khi đơn vị ổn định tổ chức.", b: "Đồng thời hoặc kịp thời theo quyết định của cấp có thẩm quyền.", c: "Sau đại hội nhiệm kỳ đầu tiên.", d: "Khi đủ số lượng đảng viên theo quy định." },
            correctAnswer: "b"
        },
        {
            question: "Câu 22: Đồng chí cho biết Chỉ thị số 732-CT/ĐU ngày 12/12/2022 của Thường vụ Đảng ủy Quân khu về xây dựng “Chi bộ bốn tốt”,“Đảng bộ cơ sở bốn tốt” xác định mấy nhiệm vụ và giải pháp thực hiện?",
            answers: { a: "8 nhiệm vụ giải pháp", b: "7 nhiệm vụ giải pháp", c: "6 nhiệm vụ giải pháp", d: "5 nhiệm vụ giải pháp" },
            correctAnswer: "d"
        },
        {
            question: "Câu 23: Đồng chí cho biết nội dung “Chi bộ bốn tốt”, “Đảng bộ cơ sở bốn tốt” theo Chỉ thị 732 của Thường vụ Đảng ủy Quân khu về xây dựng chi bộ bốn tốt”, “đảng bộ cơ sở bốn tốt”?",
            answers: { a: "Hoàn thành tốt nhiệm vụ được giao; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", b: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; chấp hành kỷ luật tốt; cán bộ, đảng viên tốt.", c: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết, kỷ luật tốt; cán bộ, đảng viên tốt.", d: "Hoàn thành tốt nhiệm vụ chính trị; chất lượng sinh hoạt tốt; đoàn kết tốt, kỷ luật nghiêm; cán bộ, đảng viên tốt." },
            correctAnswer: "c"
        },
        {
            question: "Câu 24: Đồng chí cho biêt theo Hướng dẫn 2292/HD-CT ngày 21/12/2017 của TCCT về Hướng dẫn CTĐ, CTCT rtrong chuyển TTSSCĐ của QĐND và DQTV quy định thời gian họp cấp ủy, chi bộ ở trạng thái SSCĐ cao là bao nhiêu?",
            answers: { a: "Không quá 60 phút", b: "Không quá 45 phút", c: "Không quá 30 phút", d: "Không quá 20 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 25: Theo Quy định số 332-QĐ/TW, nội dung nào sau đây là đúng?",
            answers: { a: "Mọi đảng ủy cơ sở đều có ban thường vụ.", b: "Mọi chi bộ đều có chi ủy.", c: "Đảng ủy bộ phận đều có ban thường vụ.", d: "Chỉ đảng ủy cơ sở có từ 09 cấp ủy viên trở lên mới bầu ban thường vụ." },
            correctAnswer: "d"
        },
        {
            question: "Câu 26: Theo Kết luận số 21-KL/TW, đối tượng phải ngăn chặn, đẩy lùi và xử lý nghiêm là:",
            answers: { a: "Cán bộ suy thoái về đạo đức, lối sống.", b: "Đảng viên suy thoái về tư tưởng chính trị.", c: "Cán bộ, đảng viên suy thoái về tư tưởng chính trị, đạo đức, lối sống; biểu hiện “tự diễn biến”, “tự chuyển hóa”." , d: "Tổ chức đảng yếu kém kéo dài." },
            correctAnswer: "c"
        },
        {
            question: "Câu 27: Thời lượng tối thiểu của một buổi sinh hoạt chi bộ thường kỳ đối với chi bộ không có chi ủy là:",
            answers: { a: "60 phút", b: "75 phút", c: "90 phút", d: "120 phút" },
            correctAnswer: "a"
        },
        {
            question: "Câu 28: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT, ngày 25/12/2025 của TCCT, quy định thời gian một buổi sinh hoạt thường kỳ hằng tháng đối với cấp chi bộ là bao nhiêu phút?",
            answers: { a: "Tối thiểu 90 phút đối với chi bộ có chi ủy, tối thiểu 60 phút đối với chi bộ không có chi uỷ.", b: "Tối thiểu 120 phút đối với chi bộ có chi ủy, tối thiểu 90 phút đối với chi bộ không có chi ủy.", c: "Không quá 60 phút đối với chi bộ không có chi ủy, không quá 90 phút đối với chi bộ có chi ủy.", d: "Không quá 90 phút đối với chi bộ có chi ủy, không quá 60 phút đối với chi bộ không có chỉ ủy." },
            correctAnswer: "a"
        },
        {
            question: "Câu 29: Đồng chí cho biết theo Hướng dẫn số 1031/HD-CT của TCCT về một số vấn đề về nghị quyết và chế độ ra nghị quyết lãnh đạo của các cấp uỷ, chi bộ trong Đảng bộ Quân đội có mấy loại Nghị quyết cơ bản?",
            answers: { a: "Có 2 loại nghị quyết cơ bản", b: "Có 3 loại nghị quyết cơ bản", c: "Có 4 loại nghị quyết cơ bản", d: "Có 5 loại nghị quyết cơ bản" },
            correctAnswer: "a"
        },
        {
            question: "Câu 30: Thời gian dành để thông báo thời sự, quán triệt nghị quyết của cấp trên trong một buổi sinh hoạt chi bộ không được quá:",
            answers: { a: "15 phút", b: "20 phút", c: "30 phút", d: "45 phút" },
            correctAnswer: "c"
        },
        {
            question: "Câu 31: Đồng chí cho biết theo Hướng dẫn số 5119/HD-CT, ngày 25/12/2025 của TCCT về một số vấn đề về tiếp tục nâng cao chất lượng sinh hoạt chi bộ trong Đảng bộ Quân đội trong giai đoạn mới, có mấy tiêu chí đánh giá chất lượng sinh hoạt?",
            answers: { a: "4", b: "5", c: "6", d: "7" },
            correctAnswer: "d"
        },
        {
            question: "Câu 32: Theo Hướng dẫn, trước thời gian sinh hoạt chi bộ ít nhất bao nhiêu ngày, chi ủy (bí thư, phó bí thư) phải gửi tài liệu sinh hoạt đến đảng viên?",
            answers: { a: "Trong ngày tổ chức sinh hoạt", b: "12 giờ", c: "Ít nhất 01 ngày", d: "03 ngày" },
            correctAnswer: "c"
        },
        {
            question: "Câu 33: Tổ chức đảng bị kỷ luật khiển trách, cảnh cáo do cấp nào quyết định?",
            answers: { a: "Cấp ủy cấp trên trực tiếp quyết định.", b: "Cấp ủy trực thuộc Quân uỷ trung ương quyết định.", c: "Cấp ủy hoặc ban thường vụ cấp ủy cấp trên trực tiếp quyết định", d: "Ban Chấp hành Trung ương quyết định" },
            correctAnswer: "c"
        },
        {
            question: "Câu 34: Đảng viên vi phạm một trong các trường hợp nào sau đây thì cấp uỷ và uỷ ban kiểm tra có thẩm quyền trực tiếp xem xét, quyết định kỷ luật, không cần yêu cầu đảng viên đó phải kiểm điểm trước chi bộ?",
            answers: { a: "Vi phạm khi thực hiện nhiệm vụ cấp trên giao; nội dung vi phạm liên quan đến bí mật của Đảng và Nhà nước mà chi bộ không biết; vi phạm trước khi chuyển đến sinh hoạt ở chi bộ; vi phạm pháp luật đang bị khởi tố, tạm giam, truy nã, truy tố, xét xử.", b: "Suy thoái về đạo đức, lối sống; vi phạm kỷ luật nghiêm trọng.", c: "Vi phạm kỷ luật không gây hậu quả nghiêm trọng.", d: "Cả 3 đáp án trên đều đúng." },
            correctAnswer: "a"
        },
        {
            question: "Câu 35: Theo khung tiêu chí đánh giá chất lượng sinh hoạt chi bộ, tiêu chí “Tổ chức sinh hoạt chi bộ” được chấm tối đa bao nhiêu điểm?",
            answers: { a: "25 điểm", b: "30 điểm", c: "35 điểm", d: "40 điểm" },
            correctAnswer: "d"
        },
        {
            question: "Câu 36: Theo Hướng dẫn, một đảng viên vắng mặt có lý do quá bao nhiêu lần liên tiếp trong năm thì chi bộ không được tính điểm tối đa về tỷ lệ dự sinh hoạt?",
            answers: { a: "02 lần", b: "03 lần", c: "04 lần", d: "05 lần" },
            correctAnswer: "b"
        },
        {
            question: "Câu 37: Chương trình buổi lễ kết nạp đảng viên thực hiện mấy nội dung?",
            answers: { a: "6 nội dung", b: "7 nội dung", c: "8 nội dung", d: "9 nội dung" },
            correctAnswer: "b"
        },
        {
            question: "Câu 38: Thời hiệu xử lý kỷ luật đảng viên vi phạm đối với hình thức Khiển trách là bao lâu?",
            answers: { a: "01 năm..", b: "05 năm.", c: "10 năm.", d: "Vô thời hạn." },
            correctAnswer: "b"
        },
        {
            question: "Câu 39: Phương châm thi hành kỷ luật của Đảng là gì?",
            answers: { a: "Nghiêm minh, chính xác, kịp thời", b: "Tự giác, nghiêm minh", c: "Công minh, chính xác, kịp thời", d: "Nghiêm minh, tự giác, kịp thời" },
            correctAnswer: "c"
        },
        {
            question: "Câu 40: Quy định số 21-QĐ/TW, ngày 11/4/2026 của Ban Chấp hành Trung ương “Quy định về công tác Kiểm tra, giám sát và kỷ luật của Đảng”, các hình thức kỷ luật đối với tổ chức đảng gồm?",
            answers: { a: "Khiển trách, cảnh cáo, xóa tên", b: "Khiển trách, cảnh cáo, giải tán", c: "Khiển trách, cảnh cáo, giải thể", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "b"
        },
        {
            question: "Câu 41: Thẻ đảng viên được kiểm tra định kỳ bao lâu một lần?",
            answers: { a: "Hằng năm.", b: "5 năm một lần.", c: "10 năm một lần.", d: "Mỗi khi chuyển sinh hoạt đảng." },
            correctAnswer: "b"
        },
        {
            question: "Câu 42: Hình thức khen thưởng đối với tổ chức đảng?",
            answers: { a: "Biểu dương, tặng giấy khen, bằng khen, Huy hiệu Đảng, tặng cờ, tặng thưởng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước.", b: "Biểu dương, tặng giấy khen, bằng khen, tặng cờ, tặng thưởng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước.", c: "Tặng giấy khen, bằng khen, Huy hiệu Đảng, tặng cờ, tặng thưởng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước.", d: "Tặng giấy khen, bằng khen, tặng cờ, tặng thưởng huân chương, huy chương và các danh hiệu vinh dự khác của Đảng và Nhà nước." },
            correctAnswer: "b"
        },
        {
            question: "Câu 43: Quy định số 21-QĐ/TW, ngày 11/4/2026 của Ban Chấp hành Trung ương “Quy định về công tác Kiểm tra, giám sát và kỷ luật của Đảng”, các hình thức kỷ luật đối với đảng viên chính thức gồm?",
            answers: { a: "Khiển trách, cảnh cáo, cách chức, khai trừ", b: "Khiển trách, cảnh cáo, cách chức, xoá tên", c: "Khiển trách, cảnh cáo, xoá tên", d: "Khiển trách, cảnh cáo, cách chức" },
            correctAnswer: "a"
        },
        {
            question: "Câu 44: Đảng viên dự bị có quyền biểu quyết tại chi bộ không?",
            answers: { a: "Có, quyền lợi như đảng viên chính thức", b: "Không có quyền biểu quyết.", c: "Chỉ được biểu quyết các vấn đề nhỏ.", d: "Được biểu quyết nếu bí thư cho phép." },
            correctAnswer: "b"
        },
        {
            question: "Câu 45: Chi bộ có thẩm quyền ra quyết định kỷ luật đảng viên tới hình thức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Khiển trách, cảnh cáo (xóa tên trong danh sách đảng viên đối với đảng viên dự bị)", d: "Khiển trách, cảnh cáo" },
            correctAnswer: "d"
        },
        {
            question: "Câu 46: Quy định số 21-QĐ/TW của Ban Chấp hành Trung ương “Quy định về công tác Kiểm tra, giám sát và kỷ luật của Đảng” ban hành ngày, tháng, năm nào?",
            answers: { a: "Ngày 28/7/2021", b: "Ngày 27/7/2021", c: "Ngày 11/4/2026", d: "Ngày 08/4/2026" },
            correctAnswer: "c"
        },
        {
            question: "Câu 47: Đảng viên được miễn công tác và sinh hoạt đảng trong trường hợp nào?",
            answers: { a: "Tuổi cao, sức yếu có xác nhận của y tế hoặc đi làm ăn xa có lý do chính đáng.", b: "Khi cảm thấy không còn hứng thú sinh hoạt.", c: "Khi bận việc gia đình thường xuyên.", d: "Khi là lãnh đạo cao cấp." },
            correctAnswer: "a"
        },
        {
            question: "Câu 48: Đảng viên sinh hoạt đảng tạm thời, nếu vi phạm kỷ luật thì cấp uỷ nơi đảng viên sinh hoạt tạm thời có trách nhiệm xem xét, xử lý kỷ luật tới mức nào?",
            answers: { a: "Khiển trách", b: "Cảnh cáo", c: "Cách chức", d: "Khai trừ" },
            correctAnswer: "b"
        },
        {
            question: "Câu 49: Việc kết nạp vào Đảng đối với người trên 60 tuổi do cấp nào xem xét, quyết định?",
            answers: { a: "Ban Thường vụ tỉnh ủy và tương đương", b: "Ban Bí thư", c: "Cấp ủy trực thuộc Trung ương", d: "Bộ Chính trị" },
            correctAnswer: "c"
        },
        {
            question: "Câu 50: Kết luận số 01-KL/TW ngày 18/5/2021 của Bộ Chính trị nói về vấn đề gì?",
            answers: { a: "Về tiếp tục học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh trong giai đoạn mới.", b: "Về xây dựng Đảng và hệ thống chính trị, ngăn chặn “tự diễn biến”, “tự chuyển hóa” trong nội bộ.", c: "Về tiếp tục thực hiện Chỉ thị số 05-CT/TW của Bộ Chính trị “Về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh”.", d: "Về thi hành điều lệ Đảng." },
            correctAnswer: "c"
        }
    ]
};

// ==========================================
// BIẾN TOÀN CỤC QUẢN LÝ TRẠNG THÁI HỆ THỐNG
// ==========================================
let candidateName = "";
let candidateUnit = "";
let currentExamKey = "";
let currentExamQuestions = [];
let timeLeft = 45 * 60; // 45 phút thành giây
let timerInterval = null;

// Điều hướng màn hình khởi động
function goToLogin() {
    document.getElementById("intro-screen").classList.add("hide");
    document.getElementById("login-screen").classList.remove("hide");
}

// Xử lý logic Đăng nhập thông tin thí sinh
function handleLogin() {
    const nameInput = document.getElementById("user-name").value.trim();
    const unitInput = document.getElementById("user-unit").value.trim();

    if (!nameInput || !unitInput) {
        alert("Đồng chí vui lòng điền đầy đủ Họ tên và Chức vụ - Đơn vị!");
        return;
    }

    candidateName = nameInput.toUpperCase();
    candidateUnit = unitInput;

    // Hiển thị thông tin lên màn hình chờ bốc thăm
    document.getElementById("display-name").textContent = candidateName;
    document.getElementById("display-unit").textContent = candidateUnit;

    document.getElementById("login-screen").classList.add("hide");
    document.getElementById("waiting-screen").classList.remove("hide");
}

// BỐC THĂM ĐỀ NGẪU NHIÊN VÀ CHẠY ĐỒNG HỒ ĐẾM NGƯỢC
function startExam() {
    const examKeys = Object.keys(ALL_EXAMS);
    currentExamKey = examKeys[Math.floor(Math.random() * examKeys.length)];
    currentExamQuestions = ALL_EXAMS[currentExamKey];

    const examNumber = currentExamKey.replace("exam", "");
    document.getElementById("current-exam-title").textContent = "BỘ ĐỀ SỐ " + examNumber;

    renderQuestions(currentExamQuestions);

    document.getElementById("waiting-screen").classList.add("hide");
    document.getElementById("quiz-screen").classList.remove("hide");

    // KÍCH HOẠT CHẠY ĐỒNG HỒ ĐẾM NGƯỢC 45 PHÚT
    startTimer();
}

// Hàm khởi chạy đồng hồ đếm ngược
function startTimer() {
    if (timerInterval) clearInterval(timerInterval); // Xóa bộ đếm cũ nếu có
    
    const timerBox = document.getElementById("quiz-timer");
    const timerDisplay = document.getElementById("timer-countdown");
    
    // Hiển thị khung đồng hồ cố định
    timerBox.classList.remove("hide");
    timeLeft = 45 * 60; // Reset lại đủ 45 phút

    timerInterval = setInterval(function() {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        timerDisplay.textContent = minutes + ":" + seconds;

        // XỬ LÝ KHI BỊ HẾT GIỜ (Tự động nộp bài)
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = "00:00";
            alert("Đã hết thời gian 45 phút làm bài! Hệ thống tự động ghi nhận các kết quả và nộp bài.");
            showResults(); // Ép hệ thống nộp bài ngay lập tức
        }

        timeLeft--;
    }, 1000);
}

// Hàm render danh sách câu hỏi ra màn hình
function renderQuestions(questions) {
    const container = document.getElementById("quiz-container");
    container.innerHTML = ""; 

    questions.forEach((q, index) => {
        const qBlock = document.createElement("div");
        qBlock.className = "question-block";

        let answersHtml = "";
        for (const letter in q.answers) {
            answersHtml += `
                <li class="answer-item">
                    <label>
                        <input type="radio" name="question-${index}" value="${letter}">
                        <span><strong>${letter.toUpperCase()}.</strong> ${q.answers[letter]}</span>
                    </label>
                </li>
            `;
        }

        qBlock.innerHTML = `
            <div class="question-text">${q.question}</div>
            <ul class="answers-list">${answersHtml}</ul>
        `;
        container.appendChild(qBlock);
    });
}

// XỬ LÝ TÍNH ĐIỂM, DỪNG ĐỒNG HỒ VÀ ĐỒNG BỘ GOOGLE SHEET
function showResults() {
    // 1. Dừng đồng hồ và ẩn đi ngay lập tức khi kết thúc bài thi
    if (timerInterval) clearInterval(timerInterval);
    document.getElementById("quiz-timer").classList.add("hide");

    let correctCount = 0;
    let wrongCount = 0;
    const totalQuestions = currentExamQuestions.length;

    currentExamQuestions.forEach((q, index) => {
        const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);
        if (selectedOption && selectedOption.value === q.correctAnswer) {
            correctCount++;
        } else {
            wrongCount++;
        }
    });

    const finalScore = ((correctCount / totalQuestions) * 10).toFixed(2);

    document.getElementById("res-name").textContent = candidateName;
    document.getElementById("res-unit").textContent = candidateUnit;
    document.getElementById("final-score").textContent = finalScore;
    document.getElementById("correct-count").textContent = correctCount;
    document.getElementById("wrong-count").textContent = wrongCount;

    document.getElementById("quiz-screen").classList.add("hide");
    document.getElementById("result-screen").classList.remove("hide");

    fireConfetti();

    const friendlyExamName = "Bộ đề số " + currentExamKey.replace("exam", "");

    // 2. Đồng bộ kết quả thẳng về Google Sheet qua SheetDB
    sendDataToGoogleSheet(candidateName, candidateUnit, friendlyExamName, correctCount, wrongCount, finalScore);
}

// API gửi dữ liệu về Google Sheet giữ nguyên cấu hình cũ của bạn
function sendDataToGoogleSheet(name, unit, currentExamName, correct, wrong, points) {
    const API_URL = "https://sheetdb.io/api/v1/id61mxk3qucij";
    const currentTime = new Date().toLocaleString('vi-VN');
    
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
            data: [{ 
                'ThoiGian': currentTime, 
                'HoTen': name, 
                'DonVi': `${unit} (${currentExamName})`, 
                'SoCauDung': String(correct), 
                'SoCauSai': String(wrong), 
                'DiemSo': String(points) 
            }]
        })
    }).then(res => console.log("Hệ thống đồng bộ dữ liệu thành công!"))
      .catch(err => console.error("Lỗi kết nối máy chủ:", err));
}

// Hiệu ứng pháo hoa chúc mừng hoàn thành hội thi
function fireConfetti() {
    var duration = 4 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };
    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random() * 0.3, y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random() * 0.3 + 0.7, y: Math.random() - 0.2 } }));
    }, 250);
}