/* C1: 5.1 Nghe và đọc nội dung phức tạp · 5.2 Diễn đạt ý tưởng trừu tượng · 5.3 Sắc thái, văn phong và lựa chọn từ */
CONTENT['5.1'] = {
  story: 'Lan tham dự một buổi tọa đàm về tương lai của việc làm từ xa. Cô cần theo dõi bài nói dài, ghi chú, nhận ra thái độ của diễn giả và tách dữ kiện khỏi quan điểm trước khi viết bản tóm tắt.',
  lessons: [
    L('5.1.1', 'Nhận ra cấu trúc bài nói', 'Tôi có thể nhận ra cấu trúc của một bài nói dài qua các tín hiệu chuyển ý.', 'c51a',
      'Diễn giả báo trước bài nói sẽ có ba phần, rồi chuyển ý bằng những cụm cố định. Nhận ra các tín hiệu này giúp bạn không lạc khi nghe lâu.',
      [
        I('threeparts', 'I’d like to structure my talk around three questions.', 'Tôi muốn cấu trúc bài nói quanh ba câu hỏi.', 'i51_threeparts', 'Diễn giả báo trước khung bài nói.', { key: 'structure', sit: 'Bạn nghe diễn giả báo trước cấu trúc bài nói.' }),
        I('turnnow', 'Let me now turn to the question of productivity.', 'Giờ tôi xin chuyển sang vấn đề năng suất.', 'i51_turnnow', '“Turn to” = chuyển sang.', { key: 'turn to' }),
        I('whichbrings', 'Which brings me to my second point.', 'Điều đó đưa tôi đến ý thứ hai.', 'i51_whichbrings', 'Tín hiệu nối ý.', { key: 'second point' }),
        I('asidehere', 'That’s a bit of a tangent, so let me return to the main argument.', 'Đó hơi lạc đề, nên để tôi quay lại lập luận chính.', 'i51_asidehere', '“Tangent” = lạc đề. Tín hiệu quay về chủ đề.', { key: 'tangent', sit: 'Bạn nghe diễn giả quay lại sau khi lạc đề.' }),
        I('crucially', 'Crucially, none of this works without trust.', 'Quan trọng nhất, mọi điều này không hiệu quả nếu thiếu lòng tin.', 'i51_crucially', '“Crucially” báo hiệu ý then chốt.', { key: 'Crucially' }),
        I('torecap', 'To recap, we’ve looked at three questions and reached two conclusions.', 'Tóm lại, chúng ta đã xem ba câu hỏi và có hai kết luận.', 'i51_torecap', '“To recap” báo hiệu phần kết.', { key: 'recap', sit: 'Bạn nghe diễn giả tóm lại phần kết.' })
      ],
      [
        D([
          ['Speaker', 'Good morning. I’d like to structure my talk around three questions: Does remote work raise productivity? What happens to culture? And who benefits most?', 'Chào buổi sáng. Tôi muốn cấu trúc bài nói quanh ba câu hỏi: làm từ xa có tăng năng suất không? Văn hóa ra sao? Và ai hưởng lợi nhiều nhất?'],
          ['Speaker', 'Let me now turn to the question of productivity. The evidence is mixed, which brings me to my second point: culture.', 'Giờ tôi xin chuyển sang năng suất. Bằng chứng còn lẫn lộn, điều đó đưa tôi đến ý thứ hai: văn hóa.'],
          ['Speaker', 'Crucially, none of this works without trust.', 'Quan trọng nhất, mọi điều này không hiệu quả nếu thiếu lòng tin.'],
          ['Speaker', 'That’s a bit of a tangent, so let me return to the main argument.', 'Đó hơi lạc đề, nên để tôi quay lại lập luận chính.'],
          ['Speaker', 'To recap, we’ve looked at three questions and reached two conclusions.', 'Tóm lại, chúng ta đã xem ba câu hỏi và có hai kết luận.']
        ], G('Diễn giả nói điều gì là then chốt?', 'Lòng tin', ['Công nghệ', 'Chi phí'], 'Diễn giả nói “Crucially, none of this works without trust”.')),
        PH(['threeparts', 'turnnow', 'whichbrings', 'asidehere', 'crucially', 'torecap']),
        M([['báo trước cấu trúc', 'I’d like to structure my talk around…'], ['chuyển ý', 'Let me now turn to…'], ['quay lại chủ đề', 'Let me return to the main argument.'], ['báo hiệu phần kết', 'To recap…']], 'Nối tín hiệu của diễn giả với chức năng.'),
        Q('Khi diễn giả nói “To recap”, bạn nên chuẩn bị làm gì?', 'Ghi lại các kết luận chính', ['Bắt đầu hỏi câu mới', 'Bỏ qua vì chưa quan trọng'], '“To recap” báo hiệu phần tóm tắt.'),
        F('Let me now ___ to the question of productivity.', 'turn', ['turned', 'turning'], '“Turn to” = chuyển sang.'),
        Q('Nghe và chọn: diễn giả có mấy câu hỏi chính?', 'Ba', ['Hai', 'Năm'], 'Diễn giả nói “three questions”.', { listen: 'I’d like to structure my talk around three questions.' }),
        O('Sắp xếp: “Điều đó đưa tôi đến ý thứ hai.”', 'Which brings me to my second point.'),
        P('Viết 4 câu mô phỏng cách bạn mở đầu và chuyển ý trong một bài nói ngắn: báo cấu trúc, chuyển sang ý hai, nhấn mạnh điểm then chốt và tóm lại.', [[/\b(structure|three (questions|points|parts)|i['’]?d like to (start|begin))\b/i, 'Báo cấu trúc.'], [/\b(turn to|move on|brings me to|second point|next)\b/i, 'Chuyển ý: Let me now turn to…'], [/\b(crucially|importantly|above all|the key (point|issue))\b/i, 'Điểm then chốt: Crucially…'], [/\b(to recap|to sum up|in short|in conclusion)\b/i, 'Tóm lại: To recap…']], 'I’d like to structure my talk around two questions. Let me now turn to the second one. Crucially, it affects everyone. To recap, both matter.', 'Báo → chuyển → nhấn → tóm.', { minSentences: 4, uses: ['turnnow', 'torecap'] })
      ]),

    L('5.1.2', 'Dấu hiệu thái độ và hàm ý', 'Tôi có thể nhận ra thái độ và ý ngầm của người nói.', 'c51b',
      'Câu chữ bề mặt có thể khác ý thật. Lan học nhận ra thái độ qua từ chọn, giọng và điều người nói tránh nói thẳng.',
      [
        I('hardlyideal', 'It’s hardly an ideal solution.', 'Đó khó có thể gọi là giải pháp lý tưởng.', 'i51_hardlyideal', 'Nói giảm nhưng thực ra phê phán mạnh.', { key: 'hardly', sit: 'Bạn nghe một câu nói giảm nhưng ý là chê.' }),
        I('somewould', 'Some would argue that the policy has been a success.', 'Một số người cho rằng chính sách đã thành công.', 'i51_somewould', '“Some would argue” = người nói không nhất thiết đồng ý.', { key: 'Some would argue' }),
        I('tosaytheleast', 'The rollout was, to say the least, disappointing.', 'Triển khai, nói nhẹ nhất, là đáng thất vọng.', 'i51_tosaytheleast', '“To say the least” = nói nhẹ thôi.', { key: 'to say the least' }),
        I('notwithout', 'It’s not without its problems.', 'Nó không phải không có vấn đề.', 'i51_notwithout', 'Phủ định kép = có khá nhiều vấn đề.', { key: 'not without', sit: 'Bạn nhận ra phủ định kép mang nghĩa có vấn đề.' }),
        I('fairlytosay', 'With the best will in the world, I can’t see this working.', 'Dù thiện chí đến mấy, tôi không thấy cái này chạy được.', 'i51_fairlytosay', 'Nhượng bộ giả rồi phản đối.', { key: 'best will in the world' }),
        I('readbetween', 'You have to read between the lines.', 'Bạn phải đọc giữa các dòng.', 'i51_readbetween', '“Read between the lines” = hiểu ý ngầm.', { key: 'between the lines' })
      ],
      [
        D([
          ['Anna', 'What did the minister say about the new scheme?', 'Bộ trưởng nói gì về chương trình mới?'],
          ['Lan', 'She said it’s not without its problems.', 'Bà nói nó không phải không có vấn đề.'],
          ['Anna', 'So she likes it?', 'Vậy bà thích nó à?'],
          ['Lan', 'Not really. Then she added that the rollout was, to say the least, disappointing.', 'Không hẳn. Rồi bà bổ sung triển khai, nói nhẹ nhất, là đáng thất vọng.'],
          ['Anna', 'And she said some would argue it’s a success?', 'Và bà nói một số người cho rằng nó thành công?'],
          ['Lan', 'Yes, but she didn’t say she was one of them. You have to read between the lines.', 'Đúng, nhưng bà không nói mình là một trong số đó. Bạn phải đọc giữa các dòng.']
        ], G('Bộ trưởng thực sự nghĩ gì về chương trình?', 'Không hài lòng', ['Rất hài lòng', 'Không có ý kiến'], '“not without problems… to say the least, disappointing” là chê kín đáo.')),
        PH(['hardlyideal', 'somewould', 'tosaytheleast', 'notwithout', 'fairlytosay', 'readbetween']),
        Q('“It’s not without its problems” nghĩa thật là gì?', 'Nó có khá nhiều vấn đề', ['Nó hoàn toàn hoàn hảo', 'Nó không có vấn đề gì'], 'Phủ định kép làm nhẹ nhưng ý là có vấn đề.'),
        Q('“Some would argue that…” cho thấy người nói', 'chưa chắc đã đồng ý', ['chắc chắn đồng ý', 'chắc chắn không biết'], 'Người nói nêu quan điểm của người khác, không tự nhận.'),
        M([['nói giảm', 'to say the least'], ['phủ định kép', 'not without its problems'], ['hiểu ý ngầm', 'read between the lines'], ['nhượng bộ giả', 'with the best will in the world']], 'Nối kiểu hàm ý với ví dụ.'),
        Q('Nghe và chọn thái độ của người nói.', 'Thất vọng nhưng nói giảm', ['Rất hào hứng', 'Trung lập hoàn toàn'], '“To say the least, disappointing” là nói giảm.', { listen: 'The rollout was, to say the least, disappointing.' }),
        O('Sắp xếp: “Bạn phải đọc giữa các dòng.”', 'You have to read between the lines.'),
        P('Viết 3 câu: một câu nói giảm, một câu dùng “Some would argue” và một câu giải thích ý thật của người nói.', [[/\b(to say the least|hardly|not without|not exactly|not the best)\b/i, 'Nói giảm: to say the least / hardly / not without.'], [/\bsome (would|people) (argue|say|claim)\b/i, 'Dùng Some would argue…'], [/\b(in other words|what (she|he|they) (really )?(means|meant)|between the lines|actually)\b/i, 'Giải thích ý thật: In other words…']], 'The plan is, to say the least, risky. Some would argue it is brave. In other words, she doubts it will work.', 'Bề mặt khác ý thật.', { minSentences: 3, uses: ['tosaytheleast', 'somewould'] })
      ]),

    L('5.1.3', 'Phân biệt dữ kiện và quan điểm', 'Tôi có thể phân biệt điều được chứng minh với điều chỉ là ý kiến hay suy đoán.', 'c51a',
      'Lan ghi chú bài nói và gạch dưới những câu là dữ kiện, những câu là quan điểm. Từ chọn của người nói giúp bạn phân biệt.',
      [
        I('accordingto', 'According to the survey, forty percent of staff work remotely.', 'Theo khảo sát, bốn mươi phần trăm nhân viên làm từ xa.', 'i51_accordingto', '“According to” dẫn nguồn.', { key: 'According to', sit: 'Bạn ghi chú một dữ kiện kèm nguồn.' }),
        I('arguably2', 'Arguably, this is the biggest change in a generation.', 'Có thể nói đây là thay đổi lớn nhất trong một thế hệ.', 'i51_arguably2', '“Arguably” = quan điểm có thể tranh luận.', { key: 'Arguably' }),
        I('itisclaimed', 'It is claimed that remote workers are more productive.', 'Có người cho rằng nhân viên từ xa năng suất hơn.', 'i51_itisclaimed', '“It is claimed that” = chưa được xác nhận.', { key: 'claimed', sit: 'Bạn nhận ra đây là tuyên bố chưa được xác nhận.' }),
        I('provedthat', 'Studies have demonstrated a link between flexibility and retention.', 'Các nghiên cứu đã chứng minh mối liên hệ giữa linh hoạt và giữ chân nhân viên.', 'i51_provedthat', '“Demonstrate” = chứng minh.', { key: 'demonstrated' }),
        I('inmyview', 'In my view, offices will never disappear completely.', 'Theo tôi, văn phòng sẽ không bao giờ biến mất hoàn toàn.', 'i51_inmyview', '“In my view” = quan điểm cá nhân.', { key: 'In my view', sit: 'Bạn nhận ra đây là quan điểm cá nhân của người nói.' }),
        I('speculation', 'It is likely, though not certain, that hybrid work will become standard.', 'Nhiều khả năng, dù chưa chắc, làm việc kết hợp sẽ thành chuẩn.', 'i51_speculation', 'Dự đoán, không phải dữ kiện.', { key: 'likely' })
      ],
      [
        D([
          ['Speaker', 'According to the survey, forty percent of staff work remotely.', 'Theo khảo sát, bốn mươi phần trăm nhân viên làm từ xa.'],
          ['Speaker', 'Studies have demonstrated a link between flexibility and retention.', 'Các nghiên cứu đã chứng minh mối liên hệ giữa linh hoạt và giữ chân nhân viên.'],
          ['Speaker', 'It is claimed that remote workers are more productive, but the data is thin.', 'Có người cho rằng nhân viên từ xa năng suất hơn, nhưng dữ liệu còn mỏng.'],
          ['Speaker', 'Arguably, this is the biggest change in a generation.', 'Có thể nói đây là thay đổi lớn nhất trong một thế hệ.'],
          ['Speaker', 'In my view, offices will never disappear completely.', 'Theo tôi, văn phòng sẽ không bao giờ biến mất hoàn toàn.'],
          ['Speaker', 'It is likely, though not certain, that hybrid work will become standard.', 'Nhiều khả năng, dù chưa chắc, làm việc kết hợp sẽ thành chuẩn.']
        ], G('Câu nào là quan điểm cá nhân của diễn giả?', 'Văn phòng sẽ không bao giờ biến mất hoàn toàn', ['40% nhân viên làm từ xa', 'Có liên hệ giữa linh hoạt và giữ chân'], 'Diễn giả dùng “In my view”.')),
        PH(['accordingto', 'arguably2', 'itisclaimed', 'provedthat', 'inmyview', 'speculation']),
        Q('Câu nào là dữ kiện có nguồn?', 'According to the survey, forty percent work remotely.', ['In my view, offices will disappear.', 'It is likely that hybrid work will become standard.'], '“According to the survey” dẫn nguồn cụ thể.'),
        Q('“It is claimed that…” cho thấy thông tin', 'chưa được xác nhận', ['đã được kiểm chứng chắc chắn', 'là ý kiến của người nói'], 'Đó là một tuyên bố chưa chắc đúng.'),
        M([['dữ kiện có nguồn', 'According to…'], ['quan điểm cá nhân', 'In my view…'], ['tuyên bố chưa xác nhận', 'It is claimed that…'], ['dự đoán', 'It is likely that…']], 'Nối loại thông tin với dấu hiệu.'),
        Q('Nghe và chọn: đây là dữ kiện hay quan điểm?', 'Quan điểm', ['Dữ kiện', 'Dự đoán'], '“In my view” là quan điểm.', { listen: 'In my view, offices will never disappear completely.' }),
        O('Sắp xếp: “Theo khảo sát, bốn mươi phần trăm nhân viên làm từ xa.”', 'According to the survey, forty percent of staff work remotely.'),
        P('Viết 4 câu: một dữ kiện có nguồn, một tuyên bố chưa xác nhận, một quan điểm cá nhân và một dự đoán.', [[/\b(according to|the (survey|report|study|data) (shows|found|says))\b/i, 'Dữ kiện có nguồn: According to…'], [/\b(it is claimed|some claim|it is said|allegedly)\b/i, 'Tuyên bố: It is claimed that…'], [/\b(in my view|i believe|in my opinion|i think)\b/i, 'Quan điểm: In my view…'], [/\b(it is likely|is likely to|will probably|may well)\b/i, 'Dự đoán: It is likely that…']], 'According to the report, sales rose ten percent. It is claimed that the new design helped. In my view, the marketing mattered more. It is likely that sales will keep growing.', 'Dữ kiện – tuyên bố – quan điểm – dự đoán.', { minSentences: 4, uses: ['accordingto', 'inmyview'] })
      ]),

    L('5.1.4', 'Ghi chú và tóm tắt', 'Tôi có thể ghi chú ngắn gọn và tóm tắt bằng lời của mình.', 'c51b',
      'Lan chuyển ghi chú thành tóm tắt 3 câu bằng cách diễn đạt lại, không chép nguyên văn.',
      [
        I('theauthor', 'The author argues that flexibility improves retention.', 'Tác giả lập luận rằng sự linh hoạt cải thiện việc giữ chân nhân viên.', 'i51_theauthor', '“Argues that” = lập luận rằng (động từ tóm tắt).', { key: 'argues', sit: 'Bạn mở đầu bản tóm tắt bằng lập luận chính của tác giả.' }),
        I('keyfindings', 'The key finding is that productivity remained stable.', 'Phát hiện chính là năng suất giữ ổn định.', 'i51_keyfindings', '“Key finding” = phát hiện chính.', { key: 'key finding' }),
        I('suggests', 'The data suggests that the effect is stronger for senior staff.', 'Dữ liệu gợi ý tác động mạnh hơn với nhân viên cấp cao.', 'i51_suggests', '“Suggest” giữ mức thận trọng.', { key: 'suggests' }),
        I('whereas', 'Whereas managers were optimistic, employees were more cautious.', 'Trong khi quản lý lạc quan, nhân viên thận trọng hơn.', 'i51_whereas', '“Whereas” = trong khi (đối lập).', { key: 'Whereas', sit: 'Bạn tóm tắt hai quan điểm đối lập.' }),
        I('briefly', 'In brief, the report recommends a gradual transition.', 'Ngắn gọn, báo cáo khuyến nghị chuyển đổi dần dần.', 'i51_briefly', '“In brief” mở đầu câu kết.', { key: 'In brief', sit: 'Bạn kết bản tóm tắt bằng khuyến nghị chính.' }),
        I('paraphrase', 'In other words, the benefits depend on how it is managed.', 'Nói cách khác, lợi ích phụ thuộc vào cách quản lý.', 'i51_paraphrase', 'Diễn đạt lại bằng “in other words”.', { key: 'depend on' })
      ],
      [
        D([
          ['Lan', 'Here are my notes. The author argues that flexibility improves retention. The key finding is that productivity remained stable.', 'Đây là ghi chú của mình. Tác giả lập luận rằng sự linh hoạt cải thiện việc giữ chân nhân viên. Phát hiện chính là năng suất ổn định.'],
          ['Anna', 'Is the effect the same for everyone?', 'Tác động có giống nhau với mọi người không?'],
          ['Lan', 'The data suggests that the effect is stronger for senior staff.', 'Dữ liệu gợi ý tác động mạnh hơn với nhân viên cấp cao.'],
          ['Anna', 'And what about managers?', 'Còn quản lý thì sao?'],
          ['Lan', 'Whereas managers were optimistic, employees were more cautious. In other words, the benefits depend on how it is managed.', 'Trong khi quản lý lạc quan, nhân viên thận trọng hơn. Nói cách khác, lợi ích phụ thuộc vào cách quản lý.'],
          ['Anna', 'So what does the report recommend?', 'Vậy báo cáo khuyến nghị gì?'],
          ['Lan', 'In brief, the report recommends a gradual transition.', 'Ngắn gọn, báo cáo khuyến nghị chuyển đổi dần dần.']
        ], G('Báo cáo khuyến nghị điều gì?', 'Chuyển đổi dần dần', ['Chuyển ngay lập tức', 'Giữ nguyên'], 'Lan nói “recommends a gradual transition”.')),
        PH(['theauthor', 'keyfindings', 'suggests', 'whereas', 'briefly', 'paraphrase']),
        Q('Câu nào là cách diễn đạt lại, không chép nguyên văn?', 'In other words, the success depends on management.', ['Copy: “The success of the scheme depends on how it is managed” (nguyên văn)', 'The scheme is a success.'], 'Diễn đạt lại giữ ý nhưng đổi từ ngữ và cấu trúc.'),
        F('The data ___ that the effect is stronger for senior staff.', 'suggests', ['proves', 'denies'], '“Suggest” = gợi ý, thận trọng.'),
        M([['lập luận rằng', 'argues that'], ['phát hiện chính', 'key finding'], ['trong khi (đối lập)', 'whereas'], ['ngắn gọn', 'in brief']], 'Nối cụm tóm tắt với nghĩa.'),
        Q('Nghe và chọn thái độ của nhân viên.', 'Thận trọng hơn', ['Lạc quan hơn', 'Phản đối hoàn toàn'], 'Lan nói “employees were more cautious”.', { listen: 'Whereas managers were optimistic, employees were more cautious.' }),
        O('Sắp xếp: “Ngắn gọn, báo cáo khuyến nghị chuyển đổi dần dần.”', 'In brief, the report recommends a gradual transition.'),
        P('Viết bản tóm tắt 4 câu về một bài báo hoặc bài nói bạn đã đọc/nghe (có thể tưởng tượng): lập luận chính, phát hiện, một đối lập và khuyến nghị.', [[/\b(the author|the report|the article|the speaker)\s+(argues|claims|says|states)\b/i, 'Lập luận chính: The author argues that…'], [/\b(key finding|main finding|found that|the data (suggests|shows))\b/i, 'Phát hiện: The key finding is…'], [/\b(whereas|while|by contrast|however|on the other hand)\b/i, 'Đối lập: Whereas…'], [/\b(in brief|in short|recommends|to sum up)\b/i, 'Khuyến nghị: In brief, the report recommends…']], 'The author argues that cities need more parks. The key finding is that residents are happier nearby. Whereas planners focus on cost, residents focus on health. In brief, the report recommends more green spaces.', 'Tóm tắt bằng lời của mình.', { minSentences: 4, uses: ['theauthor', 'briefly'] })
      ]),

    L('5.1.5', 'Đánh giá lập luận trong bài đọc', 'Tôi có thể đánh giá điểm mạnh và điểm yếu của một lập luận.', 'c51a',
      'Lan viết nhận xét ngắn về một bài báo: lập luận mạnh ở đâu, yếu ở đâu và điều gì còn thiếu.',
      [
        I('compelling', 'The central argument is compelling and well supported.', 'Lập luận trung tâm thuyết phục và được hỗ trợ tốt.', 'i51_compelling', '“Compelling” = thuyết phục.', { key: 'compelling', sit: 'Bạn nhận xét lập luận chính thuyết phục.' }),
        I('weakness', 'However, the article relies heavily on a single study.', 'Tuy nhiên, bài báo dựa nhiều vào một nghiên cứu duy nhất.', 'i51_weakness', '“Rely on” = dựa vào.', { key: 'relies' }),
        I('overlooks', 'It overlooks the fact that many workers lack suitable space at home.', 'Nó bỏ qua việc nhiều người không có không gian phù hợp ở nhà.', 'i51_overlooks', '“Overlook” = bỏ sót.', { key: 'overlooks', sit: 'Bạn chỉ ra điều bài báo bỏ sót.' }),
        I('generalises', 'The author generalises from a small sample.', 'Tác giả khái quát hóa từ một mẫu nhỏ.', 'i51_generalises', '“Generalise” = khái quát hóa.', { key: 'generalises' }),
        I('bias', 'The conclusions may reflect the author’s own bias.', 'Kết luận có thể phản ánh thiên kiến của tác giả.', 'i51_bias', '“Bias” = thiên kiến.', { key: 'bias', sit: 'Bạn nêu khả năng thiên kiến.' }),
        I('overall', 'Overall, it is a thought-provoking piece, but not conclusive.', 'Nhìn chung, đó là bài viết gợi suy nghĩ, nhưng chưa dứt khoát.', 'i51_overall', '“Conclusive” = dứt khoát.', { key: 'conclusive' })
      ],
      [
        D([
          ['Anna', 'What did you make of the article?', 'Bạn thấy bài báo thế nào?'],
          ['Lan', 'The central argument is compelling and well supported.', 'Lập luận trung tâm thuyết phục và được hỗ trợ tốt.'],
          ['Anna', 'Any weaknesses?', 'Có điểm yếu nào không?'],
          ['Lan', 'However, it relies heavily on a single study, and the author generalises from a small sample.', 'Tuy nhiên, nó dựa nhiều vào một nghiên cứu và tác giả khái quát từ mẫu nhỏ.'],
          ['Anna', 'Anything missing?', 'Có gì còn thiếu không?'],
          ['Lan', 'It overlooks the fact that many workers lack space at home. Overall, it is thought-provoking, but not conclusive.', 'Nó bỏ qua việc nhiều người thiếu không gian ở nhà. Nhìn chung gợi suy nghĩ nhưng chưa dứt khoát.']
        ], G('Điểm yếu mà Lan nêu là gì?', 'Dựa vào một nghiên cứu và mẫu nhỏ', ['Văn phong kém', 'Dữ liệu quá cũ'], 'Lan nói “relies heavily on a single study… small sample”.')),
        PH(['compelling', 'weakness', 'overlooks', 'generalises', 'bias', 'overall']),
        M([['thuyết phục', 'compelling'], ['bỏ sót', 'overlook'], ['khái quát hóa', 'generalise'], ['thiên kiến', 'bias']], 'Nối từ đánh giá với nghĩa.'),
        Q('Bạn thấy bài viết có điểm mạnh nhưng còn thiếu. Câu nào hợp?', 'It is thought-provoking, but not conclusive.', [['It is perfect.', 'Không phản ánh điểm yếu.'], ['It is useless.', 'Quá phủ nhận.']], 'Đánh giá cân bằng.'),
        F('The author ___ from a small sample. (khái quát hóa)', 'generalises', ['generates', 'generous'], '“Generalise” = khái quát hóa.'),
        Q('Nghe và chọn điều bài báo bỏ sót.', 'Nhiều người thiếu không gian ở nhà', ['Chi phí văn phòng', 'Dữ liệu năng suất'], 'Lan nói “many workers lack space at home”.', { listen: 'It overlooks the fact that many workers lack suitable space at home.' }),
        O('Sắp xếp: “Nhìn chung, đó là bài viết gợi suy nghĩ, nhưng chưa dứt khoát.”', 'Overall, it is a thought-provoking piece, but not conclusive.'),
        P('Viết 4 câu nhận xét một bài báo hoặc một ý kiến bạn vừa đọc: điểm mạnh, điểm yếu, điều bị bỏ sót và đánh giá chung.', [[/\b(compelling|convincing|well (supported|argued)|strong)\b/i, 'Điểm mạnh.'], [/\b(however|but|relies|weakness|generalis)/i, 'Điểm yếu: However, …'], [/\b(overlooks|ignores|fails to|does not (consider|address))\b/i, 'Bỏ sót: It overlooks…'], [/\b(overall|in conclusion|on balance)\b/i, 'Đánh giá chung: Overall, …']], 'The main argument is convincing. However, it relies on one source. It overlooks the cost to families. Overall, it is useful but not conclusive.', 'Mạnh – yếu – thiếu – chung.', { minSentences: 4, uses: ['compelling', 'overall'] })
      ])
  ],
  task: T({
    title: 'Nghe bài nói dài, ghi chú và tóm tắt',
    goal: 'Theo dõi một bài nói, tách dữ kiện khỏi quan điểm, đánh giá lập luận và viết tóm tắt.',
    scene: 'c51b',
    profile: ['Chủ đề: tương lai làm việc từ xa', 'Dữ kiện: 40% nhân viên làm từ xa (khảo sát)', 'Tuyên bố chưa kiểm chứng: từ xa luôn năng suất hơn', 'Quan điểm diễn giả: văn phòng không biến mất hoàn toàn', 'Khuyến nghị: chuyển đổi dần'],
    setup: 'Anna hỏi bạn về bài nói. Hãy chọn câu bạn dùng theo thẻ ghi chú.',
    turns: [
      { npc: 'What was the talk about?', vi: 'Anna hỏi chủ đề.', opts: [ok('The speaker argued that remote work is here to stay, and structured the talk around three questions.', 'Tóm tắt lập luận và cấu trúc.'), mid('About work.', 'Quá chung.'), bad('It was a cooking demonstration.', 'Sai nội dung.')] },
      { npc: 'Were there any hard facts?', vi: 'Anna hỏi dữ kiện.', opts: [ok('According to the survey, forty percent of staff work remotely.', 'Dữ kiện có nguồn.'), mid('Some numbers, I think.', 'Mơ hồ.'), bad('The speaker proved everyone is more productive at home.', 'Thẻ ghi đó chỉ là tuyên bố chưa kiểm chứng.')] },
      { npc: 'And what was just opinion?', vi: 'Anna hỏi quan điểm.', opts: [ok('In my view of the talk, the claim that remote workers are always more productive was unproven, and the idea that offices won’t disappear was the speaker’s opinion.', 'Phân biệt tuyên bố và quan điểm.'), mid('Everything was an opinion.', 'Thiếu phân biệt.'), bad('Everything was a proven fact.', 'Không đúng thẻ.')] },
      { npc: 'How did the speaker feel about the current policy?', vi: 'Anna hỏi hàm ý.', opts: [ok('She said it’s not without its problems, so I read between the lines that she isn’t fully satisfied.', 'Nhận ra hàm ý.'), mid('She said something about problems.', 'Chưa diễn giải.'), bad('She loved it.', 'Không đúng hàm ý.')] },
      { npc: 'Could you sum it up for me in one sentence?', vi: 'Anna xin tóm tắt.', opts: [ok('In brief, she recommends a gradual transition because the evidence is mixed.', 'Tóm tắt ngắn có lý do.'), mid('Remote work.', 'Quá cụt.'), bad('She recommends everyone quits.', 'Sai nội dung.')] }
    ],
    produce: P('Viết bản tóm tắt 5–6 câu về bài nói: lập luận chính, một dữ kiện có nguồn, một quan điểm, một điểm yếu và khuyến nghị.',
      [[/\b(argues|argued|claims|says)\b/i, 'Lập luận chính: The speaker argues…'], [/\b(according to|survey|study|data)\b/i, 'Dữ kiện có nguồn.'], [/\b(in (her|his|my) view|opinion|believes)\b/i, 'Quan điểm.'], [/\b(however|weakness|relies|overlooks|unproven)\b/i, 'Điểm yếu.'], [/\b(in brief|recommends|overall)\b/i, 'Khuyến nghị.']],
      'The speaker argues that remote work is here to stay. According to the survey, forty percent of staff work remotely. In her view, offices will not disappear. However, the claim that remote workers are more productive is unproven. Overall, she recommends a gradual transition.', 'Lập luận → dữ kiện → quan điểm → điểm yếu → khuyến nghị.', { minSentences: 5 }),
    can: ['Tôi nhận ra cấu trúc bài nói qua tín hiệu chuyển ý.', 'Tôi nhận ra thái độ và hàm ý.', 'Tôi phân biệt dữ kiện, tuyên bố và quan điểm.', 'Tôi ghi chú và tóm tắt bằng lời của mình.', 'Tôi đánh giá được điểm mạnh và yếu của lập luận.']
  })
};

CONTENT['5.2'] = {
  story: 'Câu lạc bộ thảo luận của thành phố có buổi chủ đề “Công nghệ thay đổi cách chúng ta sống như thế nào”. Lan được mời làm người điều phối: giới thiệu chủ đề, đặt câu hỏi, nối các quan điểm và tóm lại.',
  lessons: [
    L('5.2.1', 'Nói về giá trị và ý niệm trừu tượng', 'Tôi có thể diễn đạt các khái niệm trừu tượng như tự do, riêng tư, công bằng.', 'c52a',
      'Chủ đề thảo luận hôm nay là quyền riêng tư và tiện ích. Lan cần từ ngữ để nói về khái niệm không nhìn thấy được.',
      [
        I('privacy', 'Privacy is often treated as a luxury, when it is in fact a basic right.', 'Quyền riêng tư thường bị coi là xa xỉ, trong khi thực ra là quyền cơ bản.', 'i52_privacy', '“Treated as” = bị coi là.', { key: 'Privacy', sit: 'Bạn nói quyền riêng tư là quyền cơ bản.' }),
        I('tradeoff', 'There is an inherent trade-off between convenience and control.', 'Có một sự đánh đổi vốn có giữa tiện lợi và kiểm soát.', 'i52_tradeoff', '“Inherent” = vốn có.', { key: 'trade-off' }),
        I('whatdoweMean', 'It depends on what we mean by freedom.', 'Còn tùy ta hiểu tự do là gì.', 'i52_whatdoweMean', 'Làm rõ định nghĩa.', { key: 'what we mean', sit: 'Bạn muốn làm rõ cách hiểu một khái niệm.' }),
        I('atstake', 'What’s at stake is our ability to make our own choices.', 'Điều đang bị đe dọa là khả năng tự đưa ra lựa chọn.', 'i52_atstake', '“At stake” = đang bị đe dọa/được cân nhắc.', { key: 'at stake' }),
        I('fairness', 'Fairness doesn’t always mean treating everyone identically.', 'Công bằng không phải lúc nào cũng có nghĩa là đối xử với mọi người như nhau.', 'i52_fairness', 'Nêu nghịch lý của khái niệm.', { key: 'Fairness', sit: 'Bạn nói công bằng không đồng nghĩa với giống nhau.' }),
        I('deeper', 'At a deeper level, this is a question about trust.', 'Ở tầng sâu hơn, đây là câu hỏi về lòng tin.', 'i52_deeper', '“At a deeper level” = ở tầng sâu hơn.', { key: 'deeper level' })
      ],
      [
        D([
          ['Lan', 'Welcome, everyone. Tonight’s topic is privacy versus convenience. Privacy is often treated as a luxury, when it is in fact a basic right.', 'Chào mừng. Chủ đề tối nay là riêng tư và tiện lợi. Riêng tư thường bị coi là xa xỉ, trong khi thực ra là quyền cơ bản.'],
          ['Tom', 'But I like free apps. Convenience matters.', 'Nhưng mình thích app miễn phí. Tiện lợi cũng quan trọng.'],
          ['Lan', 'There is an inherent trade-off between convenience and control.', 'Có sự đánh đổi vốn có giữa tiện lợi và kiểm soát.'],
          ['Sara', 'What’s at stake is our ability to make our own choices.', 'Điều đang bị đe dọa là khả năng tự lựa chọn.'],
          ['Lan', 'It depends on what we mean by freedom. At a deeper level, this is a question about trust.', 'Còn tùy ta hiểu tự do là gì. Ở tầng sâu hơn, đây là câu hỏi về lòng tin.'],
          ['Tom', 'Fairness doesn’t always mean treating everyone identically, though.', 'Nhưng công bằng không phải lúc nào cũng là đối xử như nhau.']
        ], G('Lan nói điều gì ở tầng sâu hơn?', 'Đó là câu hỏi về lòng tin', ['Đó là câu hỏi về tiền', 'Đó là câu hỏi về luật'], 'Lan nói “a question about trust”.')),
        PH(['privacy', 'tradeoff', 'whatdoweMean', 'atstake', 'fairness', 'deeper']),
        M([['sự đánh đổi', 'trade-off'], ['vốn có', 'inherent'], ['đang bị đe dọa', 'at stake'], ['ở tầng sâu hơn', 'at a deeper level']], 'Nối từ khái niệm với nghĩa.'),
        Q('Bạn muốn làm rõ cách hiểu một từ trừu tượng. Câu nào hợp?', 'It depends on what we mean by freedom.', [['Freedom is freedom.', 'Không làm rõ gì.'], ['Everyone knows what freedom is.', 'Bỏ qua khác biệt cách hiểu.']], 'Làm rõ định nghĩa trước khi tranh luận.'),
        F('There is an inherent ___ between convenience and control.', 'trade-off', ['trade', 'offer'], '“Trade-off” = sự đánh đổi.'),
        Q('Nghe và chọn quan điểm của Lan về riêng tư.', 'Là quyền cơ bản', ['Là điều xa xỉ', 'Không quan trọng'], 'Lan nói “a basic right”.', { listen: 'Privacy is often treated as a luxury, when it is in fact a basic right.' }),
        O('Sắp xếp: “Công bằng không phải lúc nào cũng có nghĩa là đối xử với mọi người như nhau.”', 'Fairness doesn’t always mean treating everyone identically.'),
        P('Viết 4 câu về một khái niệm trừu tượng bạn quan tâm (tự do, thành công, công bằng…): nêu quan điểm, làm rõ định nghĩa, nêu sự đánh đổi và nói ở tầng sâu hơn.', [[/\b(is (often )?(treated|seen|regarded)|is in fact|is a basic|i (believe|think))\b/i, 'Nêu quan điểm.'], [/\b(depends on what we mean|what do we mean|by .* we mean|means different things)\b/i, 'Làm rõ: It depends on what we mean by…'], [/\b(trade-?off|on the one hand|at stake|cost)\b/i, 'Nêu đánh đổi.'], [/\b(at a deeper level|ultimately|fundamentally|at its core)\b/i, 'Tầng sâu hơn: Ultimately…']], 'Success is often treated as money, when it is more than that. It depends on what we mean by success. There is a trade-off between ambition and health. Ultimately, it is a question of values.', 'Khái niệm trừu tượng cần định nghĩa.', { minSentences: 4, uses: ['whatdoweMean', 'deeper'] })
      ]),

    L('5.2.2', 'Đặt câu hỏi mở và dẫn dắt thảo luận', 'Tôi có thể đặt câu hỏi mở để người khác trình bày quan điểm sâu hơn.', 'c52b',
      'Người điều phối giỏi hỏi những câu không thể trả lời có/không. Lan học cách mời người khác nói và đào sâu.',
      [
        I('tothink', 'What do you make of the idea that data is the new oil?', 'Bạn nghĩ sao về ý rằng dữ liệu là dầu mỏ mới?', 'i52_tothink', '“What do you make of…?” = bạn nghĩ gì về…?', { key: 'make of', sit: 'Bạn hỏi ý kiến người khác về một luận điểm.' }),
        I('couldyouelaborate', 'Could you elaborate on that?', 'Bạn nói rõ hơn được không?', 'i52_couldyouelaborate', '“Elaborate on” = nói rõ thêm.', { key: 'elaborate', sit: 'Bạn mời người khác nói sâu hơn.' }),
        I('whatwouldchange', 'What would need to change for you to feel differently?', 'Điều gì cần thay đổi để bạn nghĩ khác?', 'i52_whatwouldchange', 'Câu hỏi khám phá giới hạn quan điểm.', { key: 'feel differently' }),
        I('whereyouseeit', 'Where do you see this heading in ten years?', 'Bạn thấy điều này đi về đâu sau mười năm?', 'i52_whereyouseeit', 'Câu hỏi dự đoán.', { key: 'heading' }),
        I('anyonedisagree', 'Does anyone see it differently?', 'Có ai nhìn khác không?', 'i52_anyonedisagree', 'Mời ý kiến đối lập.', { key: 'differently', sit: 'Bạn mời ý kiến khác.' }),
        I('whatisimplication', 'What are the implications for ordinary people?', 'Hệ quả với người bình thường là gì?', 'i52_whatisimplication', '“Implication” = hệ quả.', { key: 'implications' })
      ],
      [
        D([
          ['Lan', 'Let’s start with a provocative idea. What do you make of the claim that data is the new oil?', 'Hãy bắt đầu bằng một ý gây tranh cãi. Bạn nghĩ sao về tuyên bố dữ liệu là dầu mỏ mới?'],
          ['Sara', 'I think it’s misleading, because data isn’t depleted when it’s used.', 'Mình nghĩ nó gây hiểu lầm vì dữ liệu không cạn khi dùng.'],
          ['Lan', 'Could you elaborate on that?', 'Bạn nói rõ hơn được không?'],
          ['Sara', 'Oil is consumed. Data can be copied endlessly, so its value depends on context.', 'Dầu bị tiêu hao. Dữ liệu sao chép vô hạn nên giá trị tùy ngữ cảnh.'],
          ['Lan', 'Does anyone see it differently? What are the implications for ordinary people?', 'Có ai nhìn khác không? Hệ quả với người bình thường là gì?'],
          ['Tom', 'I’d say they’re paying with their attention.', 'Mình nghĩ họ đang trả bằng sự chú ý.']
        ], G('Vì sao Sara nghĩ so sánh với dầu mỏ gây hiểu lầm?', 'Dữ liệu không cạn khi dùng', ['Dữ liệu rất đắt', 'Dữ liệu không có giá trị'], 'Sara nói “data isn’t depleted when it’s used”.')),
        PH(['tothink', 'couldyouelaborate', 'whatwouldchange', 'whereyouseeit', 'anyonedisagree', 'whatisimplication']),
        Q('Câu nào là câu hỏi mở tốt cho người điều phối?', 'What do you make of this idea?', [['Do you agree? Yes or no?', 'Câu hỏi đóng, không đào sâu.'], ['Right?', 'Quá cụt.']], 'Câu hỏi mở mời giải thích.'),
        Q('Bạn muốn ai đó nói rõ hơn. Câu nào hợp?', 'Could you elaborate on that?', [['Say it again.', 'Không mời giải thích thêm.'], ['That’s wrong.', 'Phán xét, không đào sâu.']], 'Elaborate = nói rõ thêm.'),
        F('Could you ___ on that?', 'elaborate', ['elevate', 'illustrate to'], '“Elaborate on” = nói rõ thêm.'),
        Q('Nghe và chọn câu hỏi Lan đặt.', 'Có ai nhìn khác không?', ['Có ai đồng ý không?', 'Có ai muốn nghỉ không?'], 'Lan nói “Does anyone see it differently?”', { listen: 'Does anyone see it differently?' }),
        O('Sắp xếp: “Hệ quả với người bình thường là gì?”', 'What are the implications for ordinary people?'),
        P('Viết 4 câu hỏi mở bạn sẽ dùng để điều phối một cuộc thảo luận về mạng xã hội: hỏi quan điểm, mời nói rõ hơn, mời ý kiến khác và hỏi hệ quả.', [[/\bwhat do you (make of|think about)\b.*\?/i, 'Hỏi quan điểm: What do you make of…?'], [/\bcould you (elaborate|explain|say more)\b.*\?/i, 'Mời nói rõ hơn: Could you elaborate on that?'], [/\b(does anyone|is there anyone|who (sees|thinks)).*\?/i, 'Mời ý khác: Does anyone see it differently?'], [/\bwhat (are|would be) the (implications|consequences)\b.*\?/i, 'Hỏi hệ quả: What are the implications…?']], 'What do you make of social media influencers? Could you elaborate on that? Does anyone see it differently? What are the implications for young people?', 'Câu hỏi mở mời giải thích.', { minSentences: 4, uses: ['couldyouelaborate', 'anyonedisagree'] })
      ]),

    L('5.2.3', 'Giới hạn mức khẳng định và nêu nhiều chiều', 'Tôi có thể nêu quan điểm nhiều chiều và giới hạn mức độ khẳng định cho phù hợp.', 'c52a',
      'Với chủ đề trừu tượng, hiếm khi có đúng/sai tuyệt đối. Lan học cách nói “vừa… vừa…” và hạn chế khẳng định quá mức.',
      [
        I('onthe', 'On the one hand, technology connects us; on the other, it isolates us.', 'Một mặt công nghệ kết nối chúng ta; mặt khác nó cô lập chúng ta.', 'i52_onthe', 'On the one hand… on the other…', { key: 'On the one hand', sit: 'Bạn nêu hai mặt của công nghệ.' }),
        I('toalarge', 'To a large extent, the problem lies in how we use it.', 'Ở mức độ lớn, vấn đề nằm ở cách chúng ta dùng.', 'i52_toalarge', '“To a large extent” = ở mức độ lớn.', { key: 'large extent' }),
        I('itwouldbeoversimplistic', 'It would be an oversimplification to blame the technology itself.', 'Sẽ là quá đơn giản khi đổ lỗi cho chính công nghệ.', 'i52_itwouldbeoversimplistic', '“Oversimplification” = đơn giản hóa quá mức.', { key: 'oversimplification', sit: 'Bạn tránh đơn giản hóa quá mức.' }),
        I('muchdepends', 'Much depends on the context and on who is affected.', 'Nhiều thứ tùy bối cảnh và người bị ảnh hưởng.', 'i52_muchdepends', '“Much depends on…”', { key: 'Much depends' }),
        I('tosomedegree', 'There is, to some degree, a generational divide.', 'Ở một mức độ nào đó có sự chia rẽ giữa các thế hệ.', 'i52_tosomedegree', 'Giảm khẳng định.', { key: 'to some degree' }),
        I('itwouldbefair', 'It would be fair to say that opinions are divided.', 'Có thể nói ý kiến còn chia rẽ.', 'i52_itwouldbefair', '“It would be fair to say…”', { key: 'divided', sit: 'Bạn tóm lại rằng ý kiến còn chia rẽ.' })
      ],
      [
        D([
          ['Lan', 'On the one hand, technology connects us; on the other, it isolates us.', 'Một mặt công nghệ kết nối chúng ta; mặt khác nó cô lập chúng ta.'],
          ['Tom', 'So technology is bad.', 'Vậy công nghệ là xấu.'],
          ['Lan', 'It would be an oversimplification to blame the technology itself. To a large extent, the problem lies in how we use it.', 'Sẽ là đơn giản hóa quá mức khi đổ lỗi cho công nghệ. Ở mức độ lớn, vấn đề nằm ở cách ta dùng.'],
          ['Sara', 'Isn’t it different for young people?', 'Với người trẻ chẳng phải khác sao?'],
          ['Lan', 'Much depends on the context and on who is affected. There is, to some degree, a generational divide.', 'Nhiều thứ tùy bối cảnh và ai bị ảnh hưởng. Ở mức độ nào đó có sự chia rẽ thế hệ.'],
          ['Lan', 'It would be fair to say that opinions are divided.', 'Có thể nói ý kiến còn chia rẽ.']
        ], G('Lan không đồng ý với ý nào của Tom?', 'Công nghệ là xấu', ['Công nghệ là tốt', 'Công nghệ là không quan trọng'], 'Lan nói đổ lỗi cho công nghệ là “oversimplification”.')),
        PH(['onthe', 'toalarge', 'itwouldbeoversimplistic', 'muchdepends', 'tosomedegree', 'itwouldbefair']),
        M([['một mặt… mặt khác', 'on the one hand… on the other'], ['đơn giản hóa quá mức', 'oversimplification'], ['ở mức độ lớn', 'to a large extent'], ['ý kiến còn chia rẽ', 'opinions are divided']], 'Nối cụm với nghĩa.'),
        Q('Bạn muốn tránh nói tuyệt đối. Câu nào hợp?', 'To a large extent, the problem lies in how we use it.', [['The problem is always how we use it.', 'Quá tuyệt đối.'], ['The problem is never how we use it.', 'Quá tuyệt đối.']], 'To a large extent giảm mức khẳng định.'),
        F('It would be an ___ to blame the technology itself.', 'oversimplification', ['oversight', 'overview'], '“Oversimplification” = đơn giản hóa quá mức.'),
        Q('Nghe và chọn ý của Lan về công nghệ.', 'Vừa kết nối vừa cô lập', ['Chỉ kết nối', 'Chỉ cô lập'], 'Lan nói “connects us… isolates us”.', { listen: 'On the one hand, technology connects us; on the other, it isolates us.' }),
        O('Sắp xếp: “Có thể nói ý kiến còn chia rẽ.”', 'It would be fair to say that opinions are divided.'),
        P('Viết 4 câu về một chủ đề phức tạp (giáo dục trực tuyến, du lịch quá đông…): hai mặt, giới hạn khẳng định, tránh đơn giản hóa và kết luận thận trọng.', [[/\bon the one hand\b.*\bon the other\b/i, 'Hai mặt: On the one hand… on the other…'], [/\b(to (a large|some|a certain) (extent|degree)|largely|in part)\b/i, 'Giới hạn khẳng định.'], [/\b(oversimplif\w*|too simple|not (that )?simple|more complex)\b/i, 'Tránh đơn giản hóa.'], [/\b(it would be fair to say|it seems|perhaps|opinions are divided)\b/i, 'Kết luận thận trọng.']], 'On the one hand, online learning is flexible; on the other, it can be lonely. To some extent, it depends on the student. It would be an oversimplification to call it good or bad. It would be fair to say opinions are divided.', 'Nhiều chiều, thận trọng.', { minSentences: 4, uses: ['onthe', 'itwouldbefair'] })
      ]),

    L('5.2.4', 'Phản biện tinh tế', 'Tôi có thể phản biện bằng cách chỉ ra giả định ngầm và đặt lại vấn đề.', 'c52b',
      'Lan không chỉ nói “tôi không đồng ý”. Cô chỉ ra giả định ngầm của luận điểm và đặt lại câu hỏi.',
      [
        I('assumption', 'That argument rests on the assumption that everyone has equal access.', 'Lập luận đó dựa trên giả định rằng ai cũng có cơ hội tiếp cận như nhau.', 'i52_assumption', '“Rest on the assumption” = dựa trên giả định.', { key: 'assumption', sit: 'Bạn chỉ ra giả định ngầm của một lập luận.' }),
        I('begsthe', 'That begs the question of who decides what counts as harmful.', 'Điều đó đặt ra câu hỏi ai quyết định cái gì là có hại.', 'i52_begsthe', '“Beg the question” (dùng thông dụng) = đặt ra câu hỏi.', { key: 'begs the question' }),
        I('reframe', 'Perhaps we should reframe the question: not whether to use it, but how.', 'Có lẽ ta nên đặt lại câu hỏi: không phải có dùng hay không mà là dùng thế nào.', 'i52_reframe', '“Reframe” = đặt lại khung.', { key: 'reframe', sit: 'Bạn muốn đặt lại câu hỏi thảo luận.' }),
        I('falsedichotomy', 'I think that’s a false dichotomy.', 'Tôi nghĩ đó là sự lưỡng phân giả.', 'i52_falsedichotomy', '“False dichotomy” = chỉ có hai lựa chọn giả.', { key: 'dichotomy' }),
        I('thatholdsonly', 'That holds only if we ignore the long-term costs.', 'Điều đó chỉ đúng nếu ta bỏ qua chi phí dài hạn.', 'i52_thatholdsonly', '“Hold” = đứng vững. “Only if” = chỉ khi.', { key: 'holds only' }),
        I('iwouldpushback', 'I’d push back on that, if I may.', 'Cho phép mình phản bác điều đó.', 'i52_iwouldpushback', '“Push back” = phản bác nhẹ nhàng.', { key: 'push back', sit: 'Bạn phản bác lịch sự.' })
      ],
      [
        D([
          ['Tom', 'Either we ban social media for children, or we accept the damage.', 'Hoặc ta cấm mạng xã hội với trẻ em, hoặc ta chấp nhận tổn hại.'],
          ['Lan', 'I’d push back on that, if I may. I think that’s a false dichotomy.', 'Cho phép mình phản bác. Mình nghĩ đó là lưỡng phân giả.'],
          ['Tom', 'Why?', 'Vì sao?'],
          ['Lan', 'That argument rests on the assumption that a ban is the only protection. Perhaps we should reframe the question: not whether to ban it, but how to make it safer.', 'Lập luận đó dựa trên giả định cấm là cách bảo vệ duy nhất. Có lẽ nên đặt lại câu hỏi: không phải có cấm hay không, mà làm sao cho an toàn hơn.'],
          ['Sara', 'But who decides what counts as safe?', 'Nhưng ai quyết định thế nào là an toàn?'],
          ['Lan', 'That begs the question of who decides what counts as harmful, and it holds only if we ignore the long-term costs.', 'Điều đó đặt ra câu hỏi ai quyết định cái gì có hại, và nó chỉ đúng nếu ta bỏ qua chi phí dài hạn.']
        ], G('Lan muốn đặt lại câu hỏi như thế nào?', 'Làm sao cho mạng xã hội an toàn hơn', ['Có nên bỏ hết công nghệ', 'Ai trả tiền'], 'Lan nói “how to make it safer”.')),
        PH(['assumption', 'begsthe', 'reframe', 'falsedichotomy', 'thatholdsonly', 'iwouldpushback']),
        Q('“Either we ban it, or we accept the damage” là kiểu lập luận gì?', 'Lưỡng phân giả', ['Dữ kiện có nguồn', 'Quan điểm có bằng chứng'], 'Chỉ nêu hai lựa chọn trong khi còn nhiều khả năng khác.'),
        F('That argument ___ on the assumption that everyone has equal access.', 'rests', ['rest', 'resting'], '“Rest on the assumption”.'),
        M([['lưỡng phân giả', 'false dichotomy'], ['đặt lại khung câu hỏi', 'reframe'], ['phản bác nhẹ nhàng', 'push back'], ['giả định ngầm', 'underlying assumption']], 'Nối thuật ngữ phản biện với nghĩa.'),
        Q('Nghe và chọn Lan phản bác điều gì.', 'Chỉ có hai lựa chọn', ['Dữ liệu sai', 'Cách đặt tên'], 'Lan nói “false dichotomy”.', { listen: 'I’d push back on that, if I may. I think that’s a false dichotomy.' }),
        O('Sắp xếp: “Có lẽ ta nên đặt lại câu hỏi.”', 'Perhaps we should reframe the question.'),
        P('Viết 4 câu phản biện một lập luận “hoặc… hoặc…”: xin phép phản bác, chỉ ra giả định, gọi tên lỗi lập luận và đặt lại câu hỏi.', [[/\b(i['’]?d push back|if i may|i would push back|i see it differently)\b/i, 'Phản bác lịch sự: I’d push back on that, if I may.'], [/\b(rests on|assumes|assumption)\b/i, 'Chỉ ra giả định.'], [/\b(false dichotomy|oversimplif|other options|third option)\b/i, 'Gọi tên: false dichotomy.'], [/\b(reframe|rather than|not whether.*but)\b/i, 'Đặt lại câu hỏi: not whether…, but how.']], 'I’d push back on that, if I may. Your argument rests on the assumption that there are only two options. I think that’s a false dichotomy. Perhaps we should reframe the question: not whether to act, but how.', 'Phản biện tinh tế.', { minSentences: 4, uses: ['iwouldpushback', 'reframe'] })
      ]),

    L('5.2.5', 'Tổng hợp thảo luận và kết thúc', 'Tôi có thể tóm tắt nhiều quan điểm và khép lại thảo luận một cách trung lập.', 'c52a',
      'Cuối buổi, Lan tổng hợp các quan điểm, nêu điểm đồng thuận và bất đồng, rồi kết thúc mà không áp đặt ý riêng.',
      [
        I('tosumup2', 'Let me try to draw the threads together.', 'Để mình thử gom các ý lại.', 'i52_tosumup2', '“Draw the threads together” = tổng hợp.', { key: 'threads', sit: 'Bạn mở đầu phần tổng hợp thảo luận.' }),
        I('common', 'There seems to be broad agreement that transparency matters.', 'Có vẻ có sự đồng thuận rộng rãi rằng sự minh bạch quan trọng.', 'i52_common', '“Broad agreement” = đồng thuận rộng.', { key: 'broad agreement' }),
        I('whereweDiffer', 'Where we differ is on who should be responsible.', 'Chỗ chúng ta khác nhau là ai nên chịu trách nhiệm.', 'i52_whereweDiffer', 'Nêu điểm bất đồng.', { key: 'differ', sit: 'Bạn nêu điểm bất đồng chính.' }),
        I('severalpeople', 'Several people raised concerns about enforcement.', 'Nhiều người nêu lo ngại về việc thực thi.', 'i52_severalpeople', 'Tóm tắt quan điểm nhiều người.', { key: 'Several' }),
        I('leaveopen', 'I’d like to leave that question open for further discussion.', 'Mình muốn để ngỏ câu hỏi đó để thảo luận thêm.', 'i52_leaveopen', '“Leave open” = để ngỏ.', { key: 'leave that question open', sit: 'Bạn để ngỏ một câu hỏi chưa có đáp án.' }),
        I('thanks', 'Thank you all for such a thoughtful and respectful discussion.', 'Cảm ơn mọi người vì cuộc thảo luận sâu sắc và tôn trọng.', 'i52_thanks', 'Kết thúc lịch sự.', { key: 'thoughtful' })
      ],
      [
        D([
          ['Lan', 'Let me try to draw the threads together. There seems to be broad agreement that transparency matters.', 'Để mình gom các ý. Có vẻ có đồng thuận rộng rãi rằng minh bạch quan trọng.'],
          ['Lan', 'Several people raised concerns about enforcement.', 'Nhiều người nêu lo ngại về thực thi.'],
          ['Lan', 'Where we differ is on who should be responsible: companies, governments or users.', 'Chỗ ta khác nhau là ai nên chịu trách nhiệm: công ty, chính phủ hay người dùng.'],
          ['Tom', 'So who’s right?', 'Vậy ai đúng?'],
          ['Lan', 'I’d like to leave that question open for further discussion.', 'Mình muốn để ngỏ câu hỏi đó để thảo luận thêm.'],
          ['Lan', 'Thank you all for such a thoughtful and respectful discussion.', 'Cảm ơn mọi người vì cuộc thảo luận sâu sắc và tôn trọng.']
        ], G('Điểm đồng thuận của nhóm là gì?', 'Minh bạch quan trọng', ['Cần cấm hoàn toàn', 'Không cần quy định'], 'Lan nói “broad agreement that transparency matters”.')),
        PH(['tosumup2', 'common', 'whereweDiffer', 'severalpeople', 'leaveopen', 'thanks']),
        OD('Sắp xếp thành phần tổng hợp thảo luận.', [['Lan', 'Let me try to draw the threads together.'], ['Lan', 'There seems to be broad agreement that transparency matters.'], ['Lan', 'Where we differ is on who should be responsible.'], ['Lan', 'Thank you all for a thoughtful discussion.']], 'Mở đầu → đồng thuận → bất đồng → cảm ơn.'),
        Q('Người điều phối nên làm gì khi hỏi “ai đúng?”', 'Để ngỏ và không áp đặt ý riêng', ['Tuyên bố mình đúng', 'Bỏ về'], 'Điều phối trung lập.'),
        F('Where we ___ is on who should be responsible.', 'differ', ['different', 'differently'], '“Where we differ is…”'),
        Q('Nghe và chọn điều Lan để ngỏ.', 'Ai đúng', ['Ai trả tiền', 'Ai tổ chức'], 'Lan để ngỏ câu hỏi “So who’s right?”', { listen: 'I’d like to leave that question open for further discussion.' }),
        O('Sắp xếp: “Có vẻ có sự đồng thuận rộng rãi rằng sự minh bạch quan trọng.”', 'There seems to be broad agreement that transparency matters.'),
        P('Viết 5 câu kết thúc một buổi thảo luận bạn điều phối: mở đầu tổng hợp, điểm đồng thuận, điểm bất đồng, câu hỏi để ngỏ và lời cảm ơn.', [[/\b(draw the threads|summari[sz]e|sum up|let me (try to )?(recap|summari[sz]e))\b/i, 'Mở đầu tổng hợp.'], [/\b(broad agreement|we (all )?agree|common ground|consensus)\b/i, 'Đồng thuận.'], [/\b(where we differ|disagree|differ on|divided)\b/i, 'Bất đồng.'], [/\b(leave .* open|open question|further discussion|remains open)\b/i, 'Để ngỏ.'], [/\b(thank you|thanks)\b/i, 'Cảm ơn.']], 'Let me try to draw the threads together. There seems to be broad agreement on the goals. Where we differ is on the methods. I’d like to leave that open for further discussion. Thank you all for a respectful discussion.', 'Tổng hợp – đồng thuận – bất đồng – để ngỏ – cảm ơn.', { minSentences: 5, uses: ['tosumup2', 'thanks'] })
      ])
  ],
  task: T({
    title: 'Điều phối một cuộc thảo luận trừu tượng',
    goal: 'Mở chủ đề, đặt câu hỏi mở, xử lý một luận điểm đơn giản hóa và tổng hợp các quan điểm.',
    scene: 'c52b',
    profile: ['Chủ đề: công nghệ và quyền riêng tư', 'Quan điểm của bạn: riêng tư là quyền cơ bản nhưng có sự đánh đổi', 'Điểm đồng thuận: minh bạch quan trọng', 'Điểm bất đồng: ai chịu trách nhiệm', 'Vai trò: người điều phối trung lập'],
    setup: 'Bạn điều phối buổi thảo luận. Hãy chọn câu phù hợp nhất theo thẻ.',
    turns: [
      { npc: 'Could you open the discussion for us?', vi: 'Ban tổ chức mời bạn mở đầu.', opts: [ok('Welcome, everyone. Tonight’s topic is privacy versus convenience, and there is an inherent trade-off between the two.', 'Mở chủ đề và nêu đánh đổi.'), mid('Hello. Privacy.', 'Quá ngắn.'), bad('I’ll just give my own opinion for an hour.', 'Điều phối không nên độc thoại.')] },
      { npc: 'Tom: Convenience is all that matters, honestly.', vi: 'Tom đưa quan điểm cực đoan.', opts: [ok('That’s an interesting claim. Could you elaborate on that, and what do you make of the risks?', 'Mời nói rõ và hỏi thêm.'), bad('That’s wrong. Next.', 'Gạt đi, không điều phối.'), mid('OK.', 'Không đào sâu.')] },
      { npc: 'Tom: Either we give up our data, or we give up the apps.', vi: 'Tom đưa một lưỡng phân.', opts: [ok('I’d push back on that, if I may. That sounds like a false dichotomy; perhaps we should reframe the question as how to use them more safely.', 'Phản biện tinh tế.'), mid('That’s a bit extreme.', 'Phản bác nhưng không giải thích.'), bad('Yes, you’re completely right.', 'Không điều phối.')] },
      { npc: 'Sara: Who decides what counts as safe, though?', vi: 'Sara đặt vấn đề.', opts: [ok('That’s a fair point, and it’s where opinions seem to differ. Does anyone see it differently?', 'Công nhận và mời ý khác.'), mid('I don’t know.', 'Không mở rộng thảo luận.'), bad('Nobody should ask that.', 'Đóng thảo luận.')] },
      { npc: 'It’s nearly time. Could you wrap up?', vi: 'Ban tổ chức nhắc kết thúc.', opts: [ok('Let me draw the threads together. There seems to be broad agreement that transparency matters; where we differ is on who should be responsible. I’d like to leave that open. Thank you all.', 'Tổng hợp trung lập, để ngỏ và cảm ơn.'), mid('OK, goodbye.', 'Thiếu tổng hợp.'), bad('I think we all agree I was right.', 'Áp đặt ý riêng.')] }
    ],
    produce: P('Viết lời kết 5–6 câu cho buổi thảo luận: tổng hợp, một điểm đồng thuận, một điểm bất đồng, một câu hỏi để ngỏ và lời cảm ơn.',
      [[/\b(draw the threads|sum up|summari[sz]e|recap)\b/i, 'Mở đầu tổng hợp.'], [/\b(broad agreement|agree|common ground)\b/i, 'Điểm đồng thuận.'], [/\b(where we differ|differ|disagree|divided)\b/i, 'Điểm bất đồng.'], [/\b(leave .* open|further discussion|remains open)\b/i, 'Để ngỏ.'], [/\b(thank you|thanks)\b/i, 'Cảm ơn.']],
      'Let me draw the threads together. There seems to be broad agreement that transparency matters. Where we differ is on who should be responsible. I’d like to leave that question open for further discussion. Thank you all for a thoughtful discussion.', 'Tổng hợp → đồng thuận → bất đồng → để ngỏ → cảm ơn.', { minSentences: 5 }),
    can: ['Tôi nói được về các khái niệm trừu tượng.', 'Tôi đặt được câu hỏi mở để đào sâu thảo luận.', 'Tôi nêu quan điểm nhiều chiều và giới hạn khẳng định.', 'Tôi phản biện tinh tế và chỉ ra giả định ngầm.', 'Tôi tổng hợp và kết thúc thảo luận trung lập.']
  })
};

CONTENT['5.3'] = {
  story: 'Lan cần báo tin chậm tiến độ ba lần trong một ngày: cho bạn thân, cho đồng nghiệp và cho hội đồng giám đốc. Cùng một thông điệp nhưng từ ngữ, giọng điệu và độ trang trọng phải khác nhau.',
  lessons: [
    L('5.3.1', 'Collocation tự nhiên', 'Tôi có thể dùng các cụm từ đi cùng nhau một cách tự nhiên.', 'c53a',
      'Collocation là những từ “quen đi cùng nhau”: người bản ngữ nói “make a decision” chứ không nói “do a decision”. Nói đúng collocation làm câu nghe tự nhiên.',
      [
        I('makeadecision', 'We need to make a decision by the end of the week.', 'Chúng ta cần đưa ra quyết định trước cuối tuần.', 'i53_makeadecision', 'Make a decision (không phải do).', { key: 'make a decision', sit: 'Bạn nói cần ra quyết định trước cuối tuần.' }),
        I('raiseconcern', 'Several staff have raised concerns about the deadline.', 'Nhiều nhân viên đã nêu quan ngại về hạn chót.', 'i53_raiseconcern', 'Raise concerns.', { key: 'raised concerns' }),
        I('heavyrain', 'We’re under heavy pressure to deliver.', 'Chúng tôi đang chịu áp lực nặng nề phải giao hàng.', 'i53_heavyrain', 'Heavy pressure / heavy rain (không phải strong).', { key: 'heavy pressure' }),
        I('meetdeadline', 'We’re confident that we can meet the deadline.', 'Chúng tôi tin có thể kịp hạn.', 'i53_meetdeadline', 'Meet a deadline.', { key: 'meet the deadline', sit: 'Bạn nói tự tin kịp hạn.' }),
        I('takeintoaccount', 'We’ll take your feedback into account.', 'Chúng tôi sẽ cân nhắc phản hồi của bạn.', 'i53_takeintoaccount', 'Take into account.', { key: 'into account' }),
        I('drawconclusion', 'It’s too early to draw any firm conclusions.', 'Còn quá sớm để rút ra kết luận chắc chắn.', 'i53_drawconclusion', 'Draw a conclusion; firm conclusions.', { key: 'firm conclusions', sit: 'Bạn nói quá sớm để kết luận chắc chắn.' })
      ],
      [
        D([
          ['Manager', 'Where are we on the project?', 'Dự án đang ở đâu?'],
          ['Lan', 'We’re under heavy pressure to deliver. Several staff have raised concerns about the deadline.', 'Chúng tôi chịu áp lực nặng. Nhiều nhân viên nêu quan ngại về hạn chót.'],
          ['Manager', 'Can we meet it?', 'Ta có kịp không?'],
          ['Lan', 'We’re confident that we can meet the deadline, but we need to make a decision by the end of the week.', 'Chúng tôi tin kịp hạn, nhưng cần quyết định trước cuối tuần.'],
          ['Manager', 'And the client’s feedback?', 'Còn phản hồi của khách?'],
          ['Lan', 'We’ll take it into account. It’s too early to draw any firm conclusions.', 'Chúng tôi sẽ cân nhắc. Còn quá sớm để kết luận chắc chắn.']
        ], G('Khi nào cần ra quyết định?', 'Trước cuối tuần', ['Trước cuối tháng', 'Ngay hôm nay'], 'Lan nói “by the end of the week”.')),
        PH(['makeadecision', 'raiseconcern', 'heavyrain', 'meetdeadline', 'takeintoaccount', 'drawconclusion']),
        M([['đưa ra quyết định', 'make a decision'], ['nêu quan ngại', 'raise concerns'], ['kịp hạn', 'meet a deadline'], ['rút ra kết luận', 'draw a conclusion']], 'Nối collocation với nghĩa.'),
        Q('Chọn collocation đúng.', 'make a decision', ['do a decision', 'take a decision hard'], 'Make a decision.'),
        Q('Chọn collocation đúng.', 'heavy pressure', ['strong pressure', 'big pressure bag'], 'Heavy pressure là collocation tự nhiên.'),
        F('We’ll take your feedback into ___.', 'account', ['count', 'accounting'], '“Take into account”.'),
        Q('Nghe và chọn điều Lan tự tin.', 'Kịp hạn', ['Mất khách', 'Hết ngân sách'], 'Lan nói “meet the deadline”.', { listen: 'We’re confident that we can meet the deadline.' }),
        O('Sắp xếp: “Còn quá sớm để rút ra kết luận chắc chắn.”', 'It’s too early to draw any firm conclusions.'),
        P('Viết 4 câu về một dự án (có thể tưởng tượng), dùng ít nhất bốn collocation: make a decision, raise concerns, meet a deadline, take into account, draw conclusions, heavy pressure.', [[/\bmake (a|the) decision\b|\bmade (a|the) decision\b/i, 'Dùng make a decision.'], [/\braise[ds]? (some |any )?concerns?\b/i, 'Dùng raise concerns.'], [/\bmeet (a|the) deadline\b/i, 'Dùng meet the deadline.'], [/\binto account\b|\bdraw (any )?(firm )?conclusions?\b|\bheavy pressure\b/i, 'Dùng take into account / draw conclusions / heavy pressure.']], 'We need to make a decision soon. Some staff raised concerns. We can meet the deadline if we take their feedback into account. It’s too early to draw conclusions.', 'Collocation làm câu tự nhiên.', { minSentences: 4, uses: ['makeadecision', 'meetdeadline'] })
      ]),

    L('5.3.2', 'Cùng một ý, ba mức trang trọng', 'Tôi có thể diễn đạt cùng một thông điệp cho bạn bè, đồng nghiệp và người nghe trang trọng.', 'c53b',
      'Lan báo tin chậm tiến độ ba lần. Từ ngữ khác, nhưng ý vẫn là: “Dự án sẽ trễ một tuần.”',
      [
        I('friend', 'Heads-up, we’re running a week behind.', 'Báo trước nhé, bọn mình đang chậm một tuần.', 'i53_friend', 'Thân mật cho bạn bè.', { key: 'running a week behind', sit: 'Bạn báo bạn thân là dự án chậm một tuần.' }),
        I('colleague', 'Just to let you know, we’ve fallen a week behind schedule.', 'Để bạn biết, chúng ta đã chậm tiến độ một tuần.', 'i53_colleague', 'Trung tính cho đồng nghiệp.', { key: 'fallen a week behind', sit: 'Bạn báo đồng nghiệp bằng giọng trung tính.' }),
        I('formal2', 'I regret to inform you that the project is now one week behind schedule.', 'Tôi rất tiếc phải thông báo dự án hiện chậm tiến độ một tuần.', 'i53_formal2', 'Trang trọng cho ban giám đốc.', { key: 'regret to inform', sit: 'Bạn báo ban giám đốc bằng giọng trang trọng.' }),
        I('whyfriend', 'It’s a bit of a mess, to be honest.', 'Thật lòng thì khá lộn xộn.', 'i53_whyfriend', 'Thân mật, nói thẳng.', { key: 'bit of a mess' }),
        I('whycolleague', 'There have been some unforeseen complications.', 'Đã có một số phức tạp ngoài dự kiến.', 'i53_whycolleague', 'Trung tính, chuyên nghiệp.', { key: 'unforeseen' }),
        I('whyformal', 'This is attributable to delays in the supply of materials.', 'Điều này là do chậm trễ trong việc cung cấp vật liệu.', 'i53_whyformal', 'Trang trọng: attributable to.', { key: 'attributable' })
      ],
      [
        D([
          ['Lan', 'To a friend: Heads-up, we’re running a week behind. It’s a bit of a mess, to be honest.', 'Với bạn: Báo trước nhé, bọn mình chậm một tuần. Thật lòng thì khá lộn xộn.'],
          ['Lan', 'To a colleague: Just to let you know, we’ve fallen a week behind schedule. There have been some unforeseen complications.', 'Với đồng nghiệp: Để bạn biết, ta chậm tiến độ một tuần. Đã có phức tạp ngoài dự kiến.'],
          ['Lan', 'To the board: I regret to inform you that the project is now one week behind schedule.', 'Với ban giám đốc: Tôi rất tiếc phải thông báo dự án chậm tiến độ một tuần.'],
          ['Lan', 'This is attributable to delays in the supply of materials.', 'Điều này là do chậm trễ cung cấp vật liệu.']
        ], G('Câu nào dành cho ban giám đốc?', 'I regret to inform you that…', ['Heads-up, we’re running behind.', 'Just to let you know…'], '“Regret to inform you” là trang trọng.')),
        PH(['friend', 'colleague', 'formal2', 'whyfriend', 'whycolleague', 'whyformal']),
        M([['bạn bè', 'Heads-up, we’re running a week behind.'], ['đồng nghiệp', 'Just to let you know, we’ve fallen behind.'], ['ban giám đốc', 'I regret to inform you…'], ['nguyên nhân trang trọng', 'attributable to']], 'Nối đối tượng với câu phù hợp.'),
        Q('Bạn báo tin xấu cho hội đồng giám đốc. Câu nào phù hợp?', 'I regret to inform you that the project is behind schedule.', ['Heads-up, we’re totally behind lol.', 'It’s a mess, honestly.'], 'Giám đốc cần giọng trang trọng.'),
        Q('Bạn nhắn bạn thân. Câu nào tự nhiên nhất?', 'Heads-up, we’re running a week behind.', ['I regret to inform you of a delay.', 'The project is attributable to delays.'], 'Bạn thân dùng giọng thân mật.'),
        F('This is ___ to delays in the supply of materials. (trang trọng)', 'attributable', ['attributed on', 'blaming'], '“Attributable to” = do, có thể quy cho.'),
        Q('Nghe và chọn đây là giọng nào.', 'Trang trọng', ['Thân mật', 'Mỉa mai'], '“I regret to inform you” là trang trọng.', { listen: 'I regret to inform you that the project is now one week behind schedule.' }),
        O('Sắp xếp: “Để bạn biết, chúng ta đã chậm tiến độ một tuần.”', 'Just to let you know, we’ve fallen a week behind schedule.'),
        P('Viết 3 câu báo cùng một tin xấu (xe bị hỏng nên đến trễ 30 phút) cho: bạn thân, đồng nghiệp và sếp (trang trọng).', [[/\b(heads-up|hey|sorry|running late|bit late)\b/i, 'Thân mật: Heads-up, I’m running late.'], [/\b(just to let you know|a quick note|i wanted to let you know|i['’]?ll be)\b/i, 'Trung tính: Just to let you know…'], [/\b(i regret to inform|i apologi[sz]e|please accept my apologies|i would like to inform)\b/i, 'Trang trọng: I regret to inform you…']], 'Heads-up, I’m running late. Just to let you know, I’ll be thirty minutes late. I regret to inform you that I will arrive thirty minutes late.', 'Cùng một ý, ba giọng.', { minSentences: 3, uses: ['friend', 'formal2'] })
      ]),

    L('5.3.3', 'Từ đồng nghĩa khác sắc thái', 'Tôi có thể chọn từ đồng nghĩa đúng sắc thái trong từng ngữ cảnh.', 'c53a',
      'Nhiều từ gần nghĩa nhưng sắc thái khác. “Slim” khen, “skinny” chê; “determined” khen, “stubborn” chê. Chọn sai từ có thể làm người nghe hiểu sai ý bạn.',
      [
        I('determined', 'She’s determined, which is why she never gives up.', 'Cô ấy kiên quyết, nên không bao giờ bỏ cuộc.', 'i53_determined', 'Determined = kiên quyết (tích cực).', { key: 'determined', sit: 'Bạn khen một người kiên quyết.' }),
        I('stubborn', 'He’s so stubborn that he won’t listen to anyone.', 'Anh ấy bướng đến mức không nghe ai.', 'i53_stubborn', 'Stubborn = bướng (tiêu cực).', { key: 'stubborn' }),
        I('frugal', 'My grandmother is frugal; she hates wasting anything.', 'Bà mình tiết kiệm; bà ghét lãng phí.', 'i53_frugal', 'Frugal = tiết kiệm (tích cực).', { key: 'frugal', sit: 'Bạn nói người thân tiết kiệm theo nghĩa tích cực.' }),
        I('mean', 'Don’t be so mean; you could at least offer a tip.', 'Đừng keo kiệt thế; ít nhất cũng nên boa chút.', 'i53_mean', 'Mean/stingy = keo kiệt (tiêu cực).', { key: 'mean' }),
        I('assertive', 'She’s assertive, not aggressive: she states her view clearly.', 'Cô ấy quyết đoán, không hung hăng: cô nói rõ quan điểm.', 'i53_assertive', 'Assertive vs aggressive.', { key: 'assertive', sit: 'Bạn phân biệt quyết đoán với hung hăng.' }),
        I('inexpensive', 'The hotel is inexpensive, but it’s not cheap in quality.', 'Khách sạn giá phải chăng, nhưng chất lượng không rẻ tiền.', 'i53_inexpensive', 'Inexpensive (trung tính) vs cheap (có thể chê).', { key: 'inexpensive' })
      ],
      [
        D([
          ['Anna', 'What’s your new manager like?', 'Sếp mới của bạn thế nào?'],
          ['Lan', 'She’s assertive, not aggressive. She states her view clearly.', 'Bà ấy quyết đoán, không hung hăng. Bà nói rõ quan điểm.'],
          ['Anna', 'And your brother?', 'Còn anh bạn?'],
          ['Lan', 'He’s so stubborn that he won’t listen to anyone. My sister, on the other hand, is determined; she never gives up.', 'Anh ấy bướng đến mức không nghe ai. Còn chị mình kiên quyết; chị không bỏ cuộc.'],
          ['Anna', 'Is your grandmother the same?', 'Bà bạn thì sao?'],
          ['Lan', 'Not at all. She’s frugal; she hates wasting anything.', 'Không hề. Bà tiết kiệm; bà ghét lãng phí.']
        ], G('Lan miêu tả anh trai thế nào?', 'Bướng, không nghe ai', ['Kiên quyết, không bỏ cuộc', 'Tiết kiệm'], 'Lan nói “stubborn… won’t listen to anyone”.')),
        PH(['determined', 'stubborn', 'frugal', 'mean', 'assertive', 'inexpensive']),
        M([['kiên quyết (tích cực)', 'determined'], ['bướng (tiêu cực)', 'stubborn'], ['tiết kiệm (tích cực)', 'frugal'], ['keo kiệt (tiêu cực)', 'mean']], 'Nối từ với sắc thái.'),
        Q('Bạn khen một đồng nghiệp tiết kiệm và cẩn thận. Từ nào hợp?', 'frugal', ['mean', 'stingy'], 'Frugal mang nghĩa tích cực.'),
        Q('Bạn nói một người “nói rõ quan điểm mà không làm người khác khó chịu”. Từ nào hợp?', 'assertive', ['aggressive', 'bossy'], 'Assertive tích cực hơn aggressive.'),
        F('The hotel is ___, but not cheap in quality. (giá phải chăng)', 'inexpensive', ['expensive', 'costly'], '“Inexpensive” trung tính.'),
        Q('Nghe và chọn sắc thái của câu.', 'Tiêu cực', ['Tích cực', 'Trung tính'], '“So stubborn that he won’t listen” là tiêu cực.', { listen: 'He’s so stubborn that he won’t listen to anyone.' }),
        O('Sắp xếp: “Cô ấy quyết đoán, không hung hăng.”', 'She’s assertive, not aggressive.'),
        P('Viết 4 câu miêu tả hai người bạn biết bằng từ đồng nghĩa khác sắc thái: một từ tích cực và một từ tiêu cực cho cùng một đặc điểm (ví dụ determined / stubborn).', [[/\b(determined|frugal|assertive|confident|slim|thrifty)\b/i, 'Dùng một từ tích cực.'], [/\b(stubborn|mean|stingy|aggressive|arrogant|skinny)\b/i, 'Dùng một từ tiêu cực.'], [/\b(is|are|was|were)\b/i, 'Viết thành câu đầy đủ.'], [/\b(but|whereas|on the other hand|while)\b/i, 'Dùng từ đối lập: whereas / but.']], 'My sister is determined. My brother is stubborn. My aunt is frugal, whereas my uncle is stingy.', 'Sắc thái khác nhau dù gần nghĩa.', { minSentences: 3, uses: ['determined', 'stubborn'] })
      ]),

    L('5.3.4', 'Nhấn mạnh và nói giảm', 'Tôi có thể tăng hoặc giảm mức độ của một nhận xét một cách tự nhiên.', 'c53b',
      'Lan học cách “tăng âm lượng” và “giảm âm lượng” của câu: nhấn mạnh khi cần thuyết phục, nói giảm khi cần khéo léo.',
      [
        I('absolutely', 'It’s absolutely essential that we act now.', 'Việc chúng ta hành động ngay là hoàn toàn thiết yếu.', 'i53_absolutely', 'Absolutely + tính từ tuyệt đối.', { key: 'absolutely', sit: 'Bạn nhấn mạnh mức độ thiết yếu.' }),
        I('byfar', 'This is by far the most important issue.', 'Đây là vấn đề quan trọng nhất cho tới nay.', 'i53_byfar', '“By far” + so sánh nhất.', { key: 'by far' }),
        I('atthe', 'I’m afraid I’m not entirely convinced.', 'E là mình chưa hoàn toàn bị thuyết phục.', 'i53_atthe', 'Nói giảm: not entirely.', { key: 'not entirely convinced', sit: 'Bạn nói giảm nhẹ nhàng sự không đồng ý.' }),
        I('abitofa', 'It’s slightly more complicated than that.', 'Nó hơi phức tạp hơn thế.', 'i53_abitofa', '“Slightly” giảm mức độ.', { key: 'slightly' }),
        I('whatmakes', 'What worries me most is the lack of planning.', 'Điều làm mình lo nhất là thiếu kế hoạch.', 'i53_whatmakes', 'Câu chẻ để nhấn mạnh.', { key: 'What worries me', sit: 'Bạn dùng câu chẻ để nhấn mạnh.' }),
        I('couldbebetter', 'It could be a little clearer, perhaps.', 'Có lẽ có thể rõ ràng hơn một chút.', 'i53_couldbebetter', 'Phê bình mềm.', { key: 'a little clearer' })
      ],
      [
        D([
          ['Boss', 'What’s your view on the proposal?', 'Bạn thấy đề xuất thế nào?'],
          ['Lan', 'It could be a little clearer, perhaps. I’m afraid I’m not entirely convinced by the schedule.', 'Có lẽ có thể rõ ràng hơn chút. E là mình chưa hoàn toàn bị thuyết phục về lịch trình.'],
          ['Boss', 'What’s the biggest risk?', 'Rủi ro lớn nhất là gì?'],
          ['Lan', 'What worries me most is the lack of planning. This is by far the most important issue.', 'Điều làm mình lo nhất là thiếu kế hoạch. Đây là vấn đề quan trọng nhất cho tới nay.'],
          ['Boss', 'Is it serious?', 'Có nghiêm trọng không?'],
          ['Lan', 'It’s absolutely essential that we act now, although it’s slightly more complicated than it looks.', 'Việc hành động ngay là hoàn toàn thiết yếu, dù hơi phức tạp hơn vẻ ngoài.']
        ], G('Điều khiến Lan lo nhất là gì?', 'Thiếu kế hoạch', ['Giá cả', 'Nhân sự'], 'Lan nói “What worries me most is the lack of planning”.')),
        PH(['absolutely', 'byfar', 'atthe', 'abitofa', 'whatmakes', 'couldbebetter']),
        M([['nhấn mạnh mạnh', 'absolutely essential'], ['nhất cho tới nay', 'by far the most important'], ['nói giảm', 'not entirely convinced'], ['phê bình mềm', 'a little clearer, perhaps']], 'Nối cách nhấn mạnh hoặc nói giảm với ví dụ.'),
        Q('Bạn không đồng ý nhưng muốn nói nhẹ. Câu nào hợp?', 'I’m afraid I’m not entirely convinced.', [['That’s completely wrong.', 'Quá mạnh.'], ['No.', 'Cụt.']], 'Nói giảm bằng not entirely.'),
        F('This is ___ the most important issue. (cho tới nay)', 'by far', ['more far', 'much far'], '“By far” + so sánh nhất.'),
        Q('Nghe và chọn: câu này nhấn mạnh hay nói giảm?', 'Nhấn mạnh', ['Nói giảm', 'Trung lập'], '“Absolutely essential” là nhấn mạnh mạnh.', { listen: 'It’s absolutely essential that we act now.' }),
        O('Sắp xếp: “Điều làm mình lo nhất là thiếu kế hoạch.”', 'What worries me most is the lack of planning.'),
        P('Viết 4 câu: hai câu nhấn mạnh (absolutely, by far, What… is) và hai câu nói giảm (not entirely, slightly, a little, perhaps) về một đề xuất.', [[/\b(absolutely|by far|extremely|utterly|completely)\b/i, 'Nhấn mạnh: absolutely / by far.'], [/\bwhat(\s+\w+){1,3}\s+(is|was)\b/i, 'Câu chẻ: What worries me most is…'], [/\b(not entirely|slightly|a (little|bit)|perhaps|somewhat|i['’]?m afraid)\b/i, 'Nói giảm: not entirely / slightly.'], [/\b(could be|might|would be)\b/i, 'Dùng could/might để mềm.']], 'It’s absolutely essential that we plan. What worries me most is the cost. I’m not entirely convinced by the timing. It could be a little clearer.', 'Chỉnh âm lượng của câu.', { minSentences: 4, uses: ['absolutely', 'atthe'] })
      ]),

    L('5.3.5', 'Chọn văn phong cho người nghe', 'Tôi có thể chọn từ ngữ và cấu trúc phù hợp với người nghe và mục đích.', 'c53a',
      'Cùng một nội dung nhưng khán giả khác nhau: hội đồng quản trị, khách hàng, nhóm bạn. Lan phải chọn từ phù hợp, tránh biệt ngữ khi không cần.',
      [
        I('jargon', 'I’ll avoid jargon so that everyone can follow.', 'Mình sẽ tránh biệt ngữ để mọi người theo kịp.', 'i53_jargon', '“Jargon” = biệt ngữ.', { key: 'jargon', sit: 'Bạn nói sẽ tránh biệt ngữ.' }),
        I('audience', 'Given the audience, I’ll keep it concise and practical.', 'Với đối tượng nghe, mình sẽ nói ngắn gọn và thực tế.', 'i53_audience', '“Given” = xét đến.', { key: 'audience' }),
        I('rephrase', 'Let me put that another way.', 'Để mình nói theo cách khác.', 'i53_rephrase', 'Diễn đạt lại khi người nghe chưa hiểu.', { key: 'another way', sit: 'Bạn diễn đạt lại cho dễ hiểu.' }),
        I('technical', 'The technical term is “latency”, but it simply means delay.', 'Thuật ngữ là “latency” nhưng nó đơn giản có nghĩa là độ trễ.', 'i53_technical', 'Giải nghĩa thuật ngữ.', { key: 'simply means' }),
        I('tone', 'I’ll adopt a more formal tone for the written report.', 'Mình sẽ dùng giọng trang trọng hơn cho báo cáo viết.', 'i53_tone', '“Adopt a tone” = chọn giọng.', { key: 'adopt a more formal tone', sit: 'Bạn nói sẽ chọn giọng trang trọng cho báo cáo.' }),
        I('register', 'In an informal chat, you’d just say “it’s down”.', 'Trong trò chuyện thân mật, bạn chỉ nói “it’s down”.', 'i53_register', 'Register thân mật.', { key: 'informal' })
      ],
      [
        D([
          ['Anna', 'You’re presenting to the board and to the engineers. How will you handle that?', 'Bạn trình bày cho cả ban giám đốc lẫn kỹ sư. Bạn xử lý sao?'],
          ['Lan', 'Given the audience, I’ll keep it concise and practical. I’ll avoid jargon so that everyone can follow.', 'Xét đối tượng nghe, mình sẽ ngắn gọn, thực tế và tránh biệt ngữ để ai cũng theo kịp.'],
          ['Anna', 'What if someone doesn’t understand?', 'Nếu ai đó không hiểu thì sao?'],
          ['Lan', 'Let me put that another way. The technical term is “latency”, but it simply means delay.', 'Để mình nói cách khác. Thuật ngữ là “latency” nhưng đơn giản nghĩa là độ trễ.'],
          ['Anna', 'And the written report?', 'Còn báo cáo viết?'],
          ['Lan', 'I’ll adopt a more formal tone for the written report. In an informal chat, you’d just say “it’s down”.', 'Mình sẽ dùng giọng trang trọng hơn cho báo cáo viết. Trong trò chuyện thân mật, bạn chỉ nói “it’s down”.']
        ], G('Lan sẽ làm gì với biệt ngữ?', 'Tránh biệt ngữ hoặc giải nghĩa đơn giản', ['Dùng nhiều hơn', 'Bỏ qua'], 'Lan nói “avoid jargon” và giải nghĩa “latency”.')),
        PH(['jargon', 'audience', 'rephrase', 'technical', 'tone', 'register']),
        M([['biệt ngữ', 'jargon'], ['xét đến đối tượng', 'given the audience'], ['nói cách khác', 'put that another way'], ['chọn giọng', 'adopt a tone']], 'Nối cụm văn phong với nghĩa.'),
        Q('Người nghe không biết thuật ngữ. Bạn nên làm gì?', 'Giải nghĩa bằng lời đơn giản', ['Nói nhanh hơn', 'Bỏ qua câu hỏi'], 'Diễn đạt lại bằng ngôn ngữ dễ hiểu.'),
        F('Let me put that ___ way.', 'another', ['other', 'different'], '“Put it another way”.'),
        Q('Nghe và chọn “latency” nghĩa đơn giản là gì.', 'Độ trễ', ['Tốc độ', 'Chi phí'], 'Lan nói “it simply means delay”.', { listen: 'The technical term is latency, but it simply means delay.' }),
        O('Sắp xếp: “Mình sẽ tránh biệt ngữ để mọi người theo kịp.”', 'I’ll avoid jargon so that everyone can follow.'),
        P('Viết 4 câu: nêu đối tượng nghe, cam kết tránh biệt ngữ, giải nghĩa một thuật ngữ và nói về giọng văn của báo cáo viết.', [[/\b(given the audience|for this audience|since (they|you) are|the audience)\b/i, 'Nêu đối tượng: Given the audience…'], [/\b(avoid jargon|plain (english|language)|no jargon|keep it simple)\b/i, 'Tránh biệt ngữ.'], [/\b(simply means|in other words|put (it|that) another way|which means)\b/i, 'Giải nghĩa: it simply means…'], [/\b(formal tone|more formal|informal tone|register)\b/i, 'Giọng văn: a more formal tone.']], 'Given the audience, I’ll keep it practical. I’ll avoid jargon. The term “churn” simply means customers leaving. I’ll use a more formal tone in the report.', 'Văn phong theo người nghe.', { minSentences: 4, uses: ['audience', 'jargon'] })
      ])
  ],
  task: T({
    title: 'Báo cùng một tin cho ba người nghe khác nhau',
    goal: 'Diễn đạt cùng một thông điệp cho bạn thân, đồng nghiệp và ban giám đốc với từ ngữ, giọng điệu phù hợp.',
    scene: 'c53b',
    profile: ['Thông điệp: dự án chậm một tuần', 'Nguyên nhân: chậm cung cấp vật liệu', 'Bạn thân: Mai', 'Đồng nghiệp: Tom', 'Người nghe trang trọng: ban giám đốc'],
    setup: 'Hãy chọn câu phù hợp với từng người nghe theo thẻ.',
    turns: [
      { npc: 'Mai (your close friend): So, how’s work?', vi: 'Mai hỏi thăm bạn thân.', opts: [ok('Heads-up, we’re running a week behind. It’s a bit of a mess, to be honest.', 'Thân mật, nói thẳng.'), mid('We are running behind.', 'Đúng nhưng quá nhạt cho bạn thân.'), bad('I regret to inform you that the project is delayed.', 'Quá trang trọng cho bạn thân.')] },
      { npc: 'Tom (colleague): Do we know why the project slipped?', vi: 'Tom hỏi lý do.', opts: [ok('Just to let you know, there have been some unforeseen complications with the supply of materials.', 'Trung tính, chuyên nghiệp.'), mid('It’s a bit of a mess.', 'Hơi thân mật cho đồng nghiệp.'), bad('It’s Tom’s fault, obviously.', 'Đổ lỗi và không đúng thẻ.')] },
      { npc: 'Board member: Could you give us a formal update?', vi: 'Ban giám đốc yêu cầu cập nhật trang trọng.', opts: [ok('I regret to inform you that the project is now one week behind schedule. This is attributable to delays in the supply of materials.', 'Trang trọng đúng.'), bad('Heads-up, it’s a mess lol.', 'Quá thân mật.'), mid('We are behind.', 'Quá ngắn cho nghe trang trọng.')] },
      { npc: 'Board member: Is it serious?', vi: 'Hội đồng hỏi mức độ.', opts: [ok('It’s serious but manageable; what worries us most is the lack of buffer time, and we’re confident we can meet the new deadline.', 'Nhấn mạnh có kiểm soát, đúng collocation.'), mid('Not too bad.', 'Quá chung.'), bad('It’s absolutely hopeless.', 'Nhấn mạnh quá mức, không đúng thẻ.')] },
      { npc: 'Board member: The term “buffer time” isn’t clear to me.', vi: 'Giám đốc không rõ thuật ngữ.', opts: [ok('Let me put that another way: buffer time is simply extra time built in to absorb delays.', 'Diễn đạt lại đơn giản.'), mid('It’s a project management term.', 'Chưa giải nghĩa.'), bad('You should read about it.', 'Thiếu tôn trọng.')] }
    ],
    produce: P('Viết 3 tin nhắn ngắn (mỗi tin 1–2 câu) báo cùng một việc “dự án chậm một tuần” cho: bạn thân, đồng nghiệp và ban giám đốc.',
      [[/\b(heads-up|hey|bit of a mess|running (a week )?behind)\b/i, 'Thân mật cho bạn thân.'], [/\b(just to let you know|fallen (a week )?behind|unforeseen)\b/i, 'Trung tính cho đồng nghiệp.'], [/\b(i regret to inform|attributable|please accept)\b/i, 'Trang trọng cho ban giám đốc.']],
      'Heads-up, we’re running a week behind. Just to let you know, we’ve fallen a week behind schedule. I regret to inform you that the project is now one week behind schedule.', 'Cùng ý, ba mức trang trọng.', { minSentences: 3 }),
    can: ['Tôi dùng được collocation tự nhiên.', 'Tôi diễn đạt cùng một ý ở ba mức trang trọng.', 'Tôi chọn từ đồng nghĩa đúng sắc thái.', 'Tôi biết nhấn mạnh và nói giảm.', 'Tôi chọn văn phong phù hợp với người nghe.']
  })
};
