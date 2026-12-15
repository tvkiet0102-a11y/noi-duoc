/* B1: 3.1 Kinh nghiệm và câu chuyện cá nhân · 3.2 Kế hoạch và dự đoán · 3.3 Ý kiến và lý do */
CONTENT['3.1'] = {
  story: 'Lan nộp đơn vào một chương trình tình nguyện quốc tế. Người phỏng vấn muốn nghe về kinh nghiệm của cô: cô đã làm gì, bao lâu rồi và điều đó ý nghĩa thế nào với cô.',
  lessons: [
    L('3.1.1', 'Bạn đã bao giờ…?', 'Tôi có thể hỏi và nói về những trải nghiệm từng có.', 'c31a',
      'Trong buổi phỏng vấn, Kim hỏi Lan về những trải nghiệm trước đây. Chú ý “have you ever…?” không nói rõ thời điểm.',
      [
        I('haveyouever', 'Have you ever volunteered abroad?', 'Bạn đã từng làm tình nguyện ở nước ngoài chưa?', 'i31_haveyouever', '“Have you ever + V3?” hỏi về trải nghiệm trong đời, không nói thời điểm.', { key: 'ever', sit: 'Bạn muốn hỏi ai đó đã từng làm tình nguyện ở nước ngoài chưa.' }),
        I('yesihave', 'Yes, I have. I’ve volunteered twice.', 'Có, tôi từng. Tôi đã làm tình nguyện hai lần.', 'i31_yesihave', 'Trả lời ngắn: Yes, I have. / No, I haven’t. Sau đó thêm số lần.', { key: 'volunteered' }),
        I('neverbefore', 'I’ve never worked with children before.', 'Trước đây tôi chưa từng làm việc với trẻ em.', 'i31_neverbefore', '“Never” đã mang nghĩa phủ định; không thêm haven’t.', { key: 'never', sit: 'Bạn chưa từng làm việc với trẻ em.' }),
        I('beento', 'I’ve been to three countries in Asia.', 'Tôi đã từng đến ba nước ở châu Á.', 'i31_beento', '“Have been to” = đã từng đến (và đã trở về). Khác “have gone to”.', { key: 'been to' }),
        I('howmanytimes', 'How many times have you done this?', 'Bạn đã làm việc này bao nhiêu lần rồi?', 'i31_howmanytimes', '“How many times” hỏi số lần trong đời.', { key: 'times' }),
        I('firsttime', 'It’s the first time I’ve applied for something like this.', 'Đây là lần đầu tôi nộp đơn cho việc như thế này.', 'i31_firsttime', '“It’s the first time + have + V3”.', { key: 'first time', sit: 'Bạn nói đây là lần đầu bạn nộp đơn cho chương trình như vậy.' })
      ],
      [
        D([
          ['Kim', 'So, Lan, have you ever volunteered abroad?', 'Vậy Lan, bạn đã từng làm tình nguyện ở nước ngoài chưa?'],
          ['Lan', 'Yes, I have. I’ve volunteered twice, in Laos and in Cambodia.', 'Rồi. Mình đã làm hai lần, ở Lào và Campuchia.'],
          ['Kim', 'Have you ever worked with children?', 'Bạn đã từng làm việc với trẻ em chưa?'],
          ['Lan', 'Actually, I’ve never worked with children before. It’s the first time I’ve applied for a program like this.', 'Thật ra mình chưa từng làm việc với trẻ em. Đây là lần đầu mình nộp đơn chương trình như vậy.'],
          ['Kim', 'That’s honest. How many times have you taught English?', 'Thẳng thắn đấy. Bạn đã dạy tiếng Anh bao nhiêu lần?'],
          ['Lan', 'A few times, to adults. I’ve really enjoyed it.', 'Vài lần, cho người lớn. Mình rất thích.']
        ], G('Lan đã làm tình nguyện mấy lần?', 'Hai lần', ['Một lần', 'Ba lần'], 'Lan nói “I’ve volunteered twice”.')),
        PH(['haveyouever', 'yesihave', 'neverbefore', 'beento', 'howmanytimes', 'firsttime']),
        Q('Bạn muốn hỏi một trải nghiệm trong đời. Câu nào đúng?', 'Have you ever been to Japan?', [['Did you ever be to Japan?', 'Hỏi trải nghiệm không có thời điểm cụ thể → have you ever + V3.'], ['Have you ever went to Japan?', 'Dạng đúng của go ở đây là been/gone, không phải went.']], 'Have you ever + V3?'),
        F('I’ve ___ worked with children before. (chưa từng)', 'never', ['ever', 'not never'], '“Never” đã mang nghĩa phủ định.'),
        M([['go', 'gone / been'], ['do', 'done'], ['see', 'seen'], ['write', 'written']], 'Nối động từ với dạng V3.'),
        Q('Nghe và chọn: lần này có gì đặc biệt với Lan?', 'Lần đầu nộp đơn chương trình như vậy', ['Lần cuối', 'Lần thứ hai'], 'Lan nói “It’s the first time I’ve applied…”.', { listen: 'It’s the first time I’ve applied for a program like this.' }),
        O('Sắp xếp: “Bạn đã từng làm tình nguyện ở nước ngoài chưa?”', 'Have you ever volunteered abroad?'),
        P('Viết 3 câu về trải nghiệm của bạn: một việc bạn đã từng làm, một việc bạn chưa từng làm và một câu hỏi “Have you ever…?” cho người khác.', [[/\bi['’]?ve\s+\w+(ed|en|ne|wn|ht|ut|t)\b|\bi have\s+\w+/i, 'Nói việc đã làm: I’ve visited…'], [/\bi['’]?ve never\b|\bi have never\b/i, 'Nói việc chưa từng: I’ve never…'], [/\bhave you ever\b.*\?/i, 'Hỏi: Have you ever…?']], 'I’ve visited Da Nang twice. I’ve never flown in a plane. Have you ever been abroad?', 'Dùng V3 sau have; never cho việc chưa từng.', { minSentences: 3, uses: ['yesihave', 'neverbefore'] })
      ]),

    L('3.1.2', 'Hiện tại hoàn thành hay quá khứ đơn?', 'Tôi có thể chọn đúng giữa trải nghiệm chung và việc đã xảy ra vào thời điểm cụ thể.', 'c31b',
      'Lan kể một trải nghiệm: nói chung thì dùng hiện tại hoàn thành, nhưng khi kể chi tiết (khi nào, ở đâu) cô chuyển sang quá khứ đơn.',
      [
        I('havebeento', 'I’ve been to Hue. I went there in 2019.', 'Mình đã từng đến Huế. Mình đến đó năm 2019.', 'i31_havebeento', 'Trải nghiệm chung → hiện tại hoàn thành. Có mốc cụ thể (in 2019) → quá khứ đơn.', { key: 'went', sit: 'Bạn nói đã từng đến Huế, năm 2019.' }),
        I('whendidyou', 'When did you go?', 'Bạn đã đi khi nào?', 'i31_whendidyou', 'Hỏi thời điểm cụ thể → luôn dùng quá khứ đơn (did), không dùng have.', { key: 'When did' }),
        I('lastsummer', 'I visited my aunt last summer.', 'Mùa hè năm ngoái mình đã thăm dì.', 'i31_lastsummer', 'Có “last summer” → quá khứ đơn.', { key: 'last summer' }),
        I('ivemet', 'I’ve met a lot of interesting people there.', 'Mình đã gặp nhiều người thú vị ở đó.', 'i31_ivemet', 'Nhấn vào trải nghiệm và kết quả, không nói thời điểm.', { key: 'met' }),
        I('weenjoyed', 'We stayed in a small guesthouse and ate street food every day.', 'Chúng mình ở nhà nghỉ nhỏ và ngày nào cũng ăn đồ ăn đường phố.', 'i31_weenjoyed', 'Kể chi tiết sự kiện đã xảy ra → quá khứ đơn.', { key: 'stayed' }),
        I('ithasbeen', 'It’s one of the best trips I’ve ever had.', 'Đó là một trong những chuyến đi tuyệt nhất mình từng có.', 'i31_ithasbeen', '“The best … I’ve ever had” là cấu trúc rất quen thuộc.', { key: 'ever had', sit: 'Bạn muốn nói đây là chuyến đi tuyệt nhất bạn từng có.' })
      ],
      [
        D([
          ['Kim', 'Have you travelled in Vietnam much?', 'Bạn đã đi nhiều nơi ở Việt Nam chưa?'],
          ['Lan', 'Yes. I’ve been to Hue. I went there in 2019.', 'Rồi. Mình đã từng đến Huế. Mình đi năm 2019.'],
          ['Kim', 'What did you do there?', 'Bạn đã làm gì ở đó?'],
          ['Lan', 'We stayed in a small guesthouse and ate street food every day.', 'Chúng mình ở nhà nghỉ nhỏ và ngày nào cũng ăn đồ ăn đường phố.'],
          ['Kim', 'Sounds great.', 'Nghe tuyệt đấy.'],
          ['Lan', 'It was. I’ve met a lot of interesting people. It’s one of the best trips I’ve ever had.', 'Đúng vậy. Mình đã gặp nhiều người thú vị. Đó là một trong những chuyến đi tuyệt nhất mình từng có.']
        ], G('Lan đến Huế vào năm nào?', '2019', ['2018', '2020'], 'Lan nói “I went there in 2019”.')),
        PH(['havebeento', 'whendidyou', 'lastsummer', 'ivemet', 'weenjoyed', 'ithasbeen']),
        Q('Câu nào đúng?', 'I went to Hue in 2019.', [['I have been to Hue in 2019.', 'Có mốc cụ thể (in 2019) → quá khứ đơn.'], ['I have gone to Hue in 2019.', 'Cùng lỗi: mốc cụ thể không đi với hiện tại hoàn thành.']], 'Mốc thời gian cụ thể → quá khứ đơn.'),
        Q('Chọn câu hỏi đúng để hỏi thời điểm.', 'When did you go there?', [['When have you gone there?', 'Hỏi thời điểm cụ thể → quá khứ đơn.'], ['When do you went there?', 'Sai cấu trúc.']], 'When + did + V nguyên mẫu.'),
        F('I ___ to Hue last summer. (go)', 'went', [], 'Có “last summer” → quá khứ đơn.'),
        F('I ___ a lot of interesting people there. (meet — chung chung)', 'have met', ['met', 'was meet'], 'Không có thời điểm cụ thể, nhấn vào trải nghiệm.', { }),
        Q('Nghe và chọn: Lan thấy chuyến đi thế nào?', 'Một trong những chuyến đi tuyệt nhất', ['Hơi chán', 'Quá đắt'], 'Lan nói “one of the best trips I’ve ever had”.', { listen: 'It’s one of the best trips I’ve ever had.' }),
        O('Sắp xếp: “Đó là một trong những chuyến đi tuyệt nhất mình từng có.”', 'It’s one of the best trips I’ve ever had.'),
        P('Viết 3 câu: một trải nghiệm chung (have + V3), một câu có mốc thời gian cụ thể (quá khứ đơn) và một câu hỏi “When did you…?”.', [[/\bi['’]?ve\s+\w+|\bi have\s+\w+/i, 'Trải nghiệm chung: I’ve been to…'], [/\b(in (19|20)\d\d|last (year|summer|week|month)|ago)\b/i, 'Có mốc thời gian: in 2019 / last summer.'], [/\bwhen did you\b.*\?/i, 'Hỏi: When did you go?']], 'I’ve been to Hue. I went there in 2019. When did you go?', 'Chung → cụ thể → hỏi.', { minSentences: 3, uses: ['havebeento', 'whendidyou'] })
      ]),

    L('3.1.3', 'Bao lâu rồi? For và since', 'Tôi có thể nói một việc kéo dài bao lâu hoặc từ khi nào.', 'c31a',
      'Kim hỏi Lan về kinh nghiệm làm việc. Lan dùng “for” và “since” để nói thời gian cô đã làm việc.',
      [
        I('howlonghave', 'How long have you worked there?', 'Bạn làm việc ở đó bao lâu rồi?', 'i31_howlonghave', 'Hỏi thời gian kéo dài tới hiện tại: How long have you + V3?', { key: 'How long', sit: 'Bạn muốn hỏi ai đó làm việc ở đó bao lâu rồi.' }),
        I('forthreeyears', 'I’ve worked there for three years.', 'Mình đã làm ở đó ba năm.', 'i31_forthreeyears', '“For” + khoảng thời gian: for three years, for two weeks.', { key: 'for', sit: 'Bạn đã làm việc ở đó ba năm.' }),
        I('sincejune', 'I’ve lived in this city since 2020.', 'Mình sống ở thành phố này từ năm 2020.', 'i31_sincejune', '“Since” + mốc thời gian: since 2020, since June, since I was a child.', { key: 'since' }),
        I('knownhim', 'I’ve known my manager since I started.', 'Mình quen quản lý từ khi mình bắt đầu.', 'i31_knownhim', '“Since + quá khứ đơn” nói từ khi một việc bắt đầu.', { key: 'known' }),
        I('stillwork', 'I still work there, and I’m learning new things all the time.', 'Mình vẫn làm ở đó và học nhiều điều mới liên tục.', 'i31_stillwork', '“Still” = vẫn, nhấn mạnh việc chưa kết thúc.', { key: 'still' }),
        I('notseen', 'I haven’t seen her for a long time.', 'Lâu rồi mình chưa gặp cô ấy.', 'i31_notseen', '“Haven’t + V3 + for a long time” = đã lâu không…', { key: 'haven’t' })
      ],
      [
        D([
          ['Kim', 'How long have you worked at the bank?', 'Bạn làm ở ngân hàng bao lâu rồi?'],
          ['Lan', 'For three years. I’ve worked there since 2022.', 'Ba năm rồi. Mình làm ở đó từ năm 2022.'],
          ['Kim', 'And how long have you lived in this city?', 'Và bạn sống ở thành phố này bao lâu rồi?'],
          ['Lan', 'Since 2020. I’ve known my manager since I started, and I still enjoy working there.', 'Từ năm 2020. Mình quen quản lý từ khi bắt đầu, và mình vẫn thích làm ở đó.'],
          ['Kim', 'Do you still see your old classmates?', 'Bạn có còn gặp bạn học cũ không?'],
          ['Lan', 'Not really. I haven’t seen most of them for a long time.', 'Không hẳn. Lâu rồi mình không gặp phần lớn họ.']
        ], G('Lan sống ở thành phố này từ năm nào?', '2020', ['2022', '2019'], 'Lan nói “Since 2020”.')),
        PH(['howlonghave', 'forthreeyears', 'sincejune', 'knownhim', 'stillwork', 'notseen']),
        F('I’ve worked there ___ three years.', 'for', ['since', 'in'], 'Khoảng thời gian → for.'),
        F('I’ve lived here ___ 2020.', 'since', ['for', 'from'], 'Mốc thời gian → since.'),
        M([['for three years', 'khoảng thời gian'], ['since 2020', 'mốc thời gian'], ['for two weeks', 'khoảng thời gian'], ['since Monday', 'mốc thời gian']], 'Phân loại: for hay since?'),
        Q('Chọn câu hỏi đúng.', 'How long have you lived here?', [['How long do you live here?', 'Việc kéo dài tới hiện tại → have lived.'], ['How long did you have live here?', 'Sai cấu trúc.']], 'How long have you + V3?'),
        Q('Nghe và chọn: Lan làm ở ngân hàng bao lâu?', 'Ba năm', ['Ba tháng', 'Mười ba năm'], 'Lan nói “For three years”.', { listen: 'For three years. I’ve worked there since 2022.' }),
        O('Sắp xếp: “Mình sống ở thành phố này từ năm 2020.”', 'I’ve lived in this city since 2020.'),
        P('Viết 3 câu về bạn: sống ở đâu bao lâu, làm/học bao lâu và quen ai từ khi nào. Dùng for và since.', [[/\bfor\s+(a|an|one|two|three|four|five|six|seven|eight|nine|ten|\d+)\b/i, 'Dùng for + khoảng thời gian.'], [/\bsince\s+(\d{4}|monday|tuesday|june|january|i|last|then|my)\b/i, 'Dùng since + mốc thời gian.'], [/\bi['’]?ve\s+(lived|worked|studied|known|been)\b/i, 'Dùng I’ve lived/worked/known…']], 'I’ve lived in Hanoi for five years. I’ve worked here since 2023. I’ve known her since I was a child.', 'For + khoảng, since + mốc.', { minSentences: 3, uses: ['forthreeyears', 'sincejune'] })
      ]),

    L('3.1.4', 'Already, yet và just', 'Tôi có thể nói việc đã làm xong, chưa làm hoặc vừa mới xảy ra.', 'c31b',
      'Lan chuẩn bị hồ sơ xin chương trình. Cô kiểm tra với Mai xem việc nào đã xong, việc nào chưa.',
      [
        I('alreadysent', 'I’ve already sent my CV.', 'Mình đã gửi CV rồi.', 'i31_alreadysent', '“Already” đứng giữa have và V3. Nhấn việc đã xong sớm hơn dự kiến.', { key: 'already', sit: 'Bạn đã gửi CV rồi.' }),
        I('notyet', 'I haven’t written the cover letter yet.', 'Mình chưa viết thư xin việc.', 'i31_notyet', '“Yet” đứng cuối câu phủ định và câu hỏi.', { key: 'yet', sit: 'Bạn chưa viết thư xin việc.' }),
        I('haveyou', 'Have you booked the interview yet?', 'Bạn đã đặt lịch phỏng vấn chưa?', 'i31_haveyou', 'Hỏi việc đã làm chưa: Have you … yet?', { key: 'Have you' }),
        I('justreceived', 'I’ve just received an email from them.', 'Mình vừa nhận một email từ họ.', 'i31_justreceived', '“Just” = vừa mới. Đứng giữa have và V3.', { key: 'just' }),
        I('stillhaveto', 'I still have to prepare for the interview.', 'Mình vẫn phải chuẩn bị cho buổi phỏng vấn.', 'i31_stillhaveto', '“Still have to” = vẫn phải làm.', { key: 'still' }),
        I('almostfinished', 'I’ve almost finished.', 'Mình gần xong rồi.', 'i31_almostfinished', '“Almost” = gần như.', { key: 'almost' })
      ],
      [
        D([
          ['Mai', 'Have you sent your application yet?', 'Bạn gửi hồ sơ chưa?'],
          ['Lan', 'I’ve already sent my CV, but I haven’t written the cover letter yet.', 'Mình gửi CV rồi nhưng chưa viết thư xin việc.'],
          ['Mai', 'Have you booked the interview yet?', 'Bạn đặt lịch phỏng vấn chưa?'],
          ['Lan', 'Not yet. Actually, I’ve just received an email from them.', 'Chưa. Thật ra mình vừa nhận một email từ họ.'],
          ['Mai', 'What does it say?', 'Nó viết gì?'],
          ['Lan', 'The interview is on Friday. I still have to prepare for it.', 'Buổi phỏng vấn vào thứ Sáu. Mình vẫn phải chuẩn bị.']
        ], G('Lan đã làm xong việc nào?', 'Gửi CV', ['Viết thư xin việc', 'Đặt lịch phỏng vấn'], 'Lan nói “I’ve already sent my CV”.')),
        PH(['alreadysent', 'notyet', 'haveyou', 'justreceived', 'stillhaveto', 'almostfinished']),
        F('I haven’t written the cover letter ___.', 'yet', ['already', 'just'], '“Yet” dùng cuối câu phủ định.'),
        F('I’ve ___ sent my CV. (đã gửi rồi)', 'already', ['yet', 'still'], '“Already” = đã … rồi.'),
        Q('Bạn vừa nhận một email. Câu nào đúng?', 'I’ve just received an email.', [['I just have received an email.', 'Trật tự đúng là have + just + V3.'], ['I’ve received just an email.', 'Vị trí của just sai.']], 'Have + just + V3.'),
        Q('Nghe và chọn việc Lan chưa làm.', 'Viết thư xin việc', ['Gửi CV', 'Nhận email'], 'Lan nói “I haven’t written the cover letter yet”.', { listen: 'I’ve already sent my CV, but I haven’t written the cover letter yet.' }),
        O('Sắp xếp: “Bạn đặt lịch phỏng vấn chưa?”', 'Have you booked the interview yet?'),
        P('Viết 3 câu về một việc bạn đang chuẩn bị: một việc đã xong (already), một việc chưa xong (yet) và một việc vừa mới xảy ra (just).', [[/\b(already)\b/i, 'Dùng already.'], [/\b(yet)\b/i, 'Dùng yet.'], [/\b(just)\b/i, 'Dùng just.']], 'I’ve already booked the tickets. I haven’t packed yet. I’ve just checked the weather.', 'Already (xong sớm), yet (chưa), just (vừa).', { minSentences: 3, uses: ['alreadysent', 'notyet'] })
      ]),

    L('3.1.5', 'Kể một trải nghiệm có ý nghĩa', 'Tôi có thể kể một trải nghiệm, nêu thời điểm và điều tôi rút ra.', 'c31a',
      'Cuối buổi phỏng vấn, Kim mời Lan kể một trải nghiệm ý nghĩa nhất. Lan kể một chuyến làm tình nguyện và điều cô học được.',
      [
        I('onememorable', 'One of the most memorable experiences I’ve had was teaching in Laos.', 'Một trong những trải nghiệm đáng nhớ nhất của mình là dạy học ở Lào.', 'i31_onememorable', 'Cấu trúc mở đầu: One of the most … experiences I’ve had was…', { key: 'memorable', sit: 'Bạn mở đầu kể một trải nghiệm đáng nhớ.' }),
        I('whathappened', 'It happened three years ago, when I was twenty-three.', 'Chuyện xảy ra ba năm trước, khi mình hai mươi ba tuổi.', 'i31_whathappened', 'Thời điểm cụ thể → quá khứ đơn. “Ago” = cách đây.', { key: 'ago' }),
        I('challenging', 'It was challenging because I didn’t speak the local language.', 'Nó đầy thử thách vì mình không nói được tiếng địa phương.', 'i31_challenging', '“Challenging” = đầy thử thách.', { key: 'challenging' }),
        I('whatilearnt', 'What I learnt is that you can connect without many words.', 'Điều mình học được là có thể kết nối mà không cần nhiều lời.', 'i31_whatilearnt', '“What I learnt is that…” dẫn dắt bài học.', { key: 'learnt', sit: 'Bạn muốn nêu điều mình học được từ trải nghiệm.' }),
        I('worthit', 'It was worth it.', 'Điều đó đáng giá.', 'i31_worthit', '“Worth it” = đáng bỏ công sức/tiền bạc.', { key: 'worth' }),
        I('changedme', 'It has changed the way I think about teaching.', 'Nó đã thay đổi cách mình nghĩ về việc dạy học.', 'i31_changedme', 'Hiện tại hoàn thành nhấn ảnh hưởng còn đến bây giờ.', { key: 'changed' })
      ],
      [
        D([
          ['Kim', 'Could you tell me about an experience that was important to you?', 'Bạn kể về một trải nghiệm quan trọng với bạn được không?'],
          ['Lan', 'One of the most memorable experiences I’ve had was teaching in Laos.', 'Một trong những trải nghiệm đáng nhớ nhất của mình là dạy học ở Lào.'],
          ['Lan', 'It happened three years ago. It was challenging because I didn’t speak the local language.', 'Chuyện xảy ra ba năm trước. Nó đầy thử thách vì mình không nói được tiếng địa phương.'],
          ['Kim', 'How did you manage?', 'Bạn xoay xở thế nào?'],
          ['Lan', 'I used pictures and games. What I learnt is that you can connect without many words.', 'Mình dùng tranh và trò chơi. Điều mình học được là có thể kết nối mà không cần nhiều lời.'],
          ['Lan', 'It was worth it. It has changed the way I think about teaching.', 'Điều đó đáng giá. Nó đã thay đổi cách mình nghĩ về việc dạy học.']
        ], G('Vì sao trải nghiệm đó khó?', 'Lan không nói được tiếng địa phương', ['Lan quá bận', 'Không có học sinh'], 'Lan nói “I didn’t speak the local language”.')),
        PH(['onememorable', 'whathappened', 'challenging', 'whatilearnt', 'worthit', 'changedme']),
        OD('Sắp xếp thành đoạn kể trải nghiệm có cấu trúc.', [['Lan', 'One of the most memorable experiences I’ve had was teaching in Laos.'], ['Lan', 'It happened three years ago.'], ['Lan', 'What I learnt is that you can connect without many words.'], ['Lan', 'It was worth it.']], 'Mở đầu → thời điểm → bài học → đánh giá.'),
        Q('Câu nào nêu bài học rút ra?', 'What I learnt is that you can connect without many words.', ['It happened three years ago.', 'I used pictures and games.'], '“What I learnt is that…” dẫn vào bài học.'),
        F('It happened three years ___.', 'ago', ['before', 'since'], '“Ago” = cách đây.'),
        Q('Nghe và chọn điều Lan dùng để giao tiếp.', 'Tranh và trò chơi', ['Từ điển', 'Người phiên dịch'], 'Lan nói “I used pictures and games”.', { listen: 'I used pictures and games. What I learnt is that you can connect without many words.' }),
        O('Sắp xếp: “Điều đó đáng giá.”', 'It was worth it.'),
        P('Viết 4 câu kể một trải nghiệm có ý nghĩa với bạn (có thể tưởng tượng): mở đầu, thời điểm, khó khăn và điều học được.', [[/\b(one of the|the most|an? \w+ experience|i['’]?ve (ever )?had)\b/i, 'Mở đầu: One of the most memorable experiences I’ve had was…'], [/\b(ago|last (year|summer)|in (19|20)\d\d|when i was)\b/i, 'Thời điểm: three years ago / when I was…'], [/\b(what i learnt|i learnt|i learned|what i learned|it taught me)\b/i, 'Bài học: What I learnt is that…']], 'One of the most memorable experiences I’ve had was a trip to Hue. It happened three years ago. It was difficult because I got lost. What I learnt is that people are friendly.', 'Mở đầu → thời điểm → khó khăn → bài học.', { minSentences: 4, uses: ['onememorable', 'whatilearnt'] })
      ])
  ],
  task: T({
    title: 'Kể một trải nghiệm, nêu thời điểm và ý nghĩa',
    goal: 'Trả lời các câu hỏi phỏng vấn về kinh nghiệm và kể một trải nghiệm có ý nghĩa.',
    scene: 'c31b',
    profile: ['Từng làm tình nguyện 2 lần (Lào, Campuchia)', 'Đi Lào 3 năm trước, dạy tiếng Anh', 'Làm ở ngân hàng 3 năm', 'Chưa làm việc với trẻ em', 'Bài học: kết nối không cần nhiều lời'],
    setup: 'Kim đang phỏng vấn bạn cho chương trình tình nguyện. Hãy dùng thẻ thông tin để trả lời.',
    turns: [
      { npc: 'Have you ever volunteered abroad?', vi: 'Kim hỏi bạn đã từng làm tình nguyện ở nước ngoài chưa.', opts: [ok('Yes, I have. I’ve volunteered twice, in Laos and Cambodia.', 'Đúng và có số lần.'), mid('Yes. Two.', 'Hiểu được nhưng nên nói trọn câu.'), bad('No, I’ve never volunteered abroad.', 'Thẻ ghi bạn đã làm hai lần.')] },
      { npc: 'When did you go to Laos?', vi: 'Kim hỏi thời điểm.', opts: [ok('I went there three years ago and taught English.', 'Quá khứ đơn cho thời điểm cụ thể.'), bad('I have gone there three years ago.', '“Three years ago” đi với quá khứ đơn, không dùng have gone.'), mid('Three years.', 'Thiếu “ago” và động từ.')] },
      { npc: 'How long have you worked at the bank?', vi: 'Kim hỏi thời gian làm việc.', opts: [ok('I’ve worked there for three years.', 'Dùng for + khoảng thời gian.'), bad('I’ve worked there since three years.', '“Since” đi với mốc thời gian.'), mid('Three years work.', 'Hiểu được nhưng không đúng cấu trúc.')] },
      { npc: 'Have you ever worked with children?', vi: 'Kim hỏi tiếp.', opts: [ok('No, I haven’t, but I’ve taught adults, and I’m really keen to learn.', 'Thành thật và nêu điểm mạnh.'), mid('No.', 'Đúng nhưng cụt; nên giải thích thêm.'), bad('Yes, I have worked with children for ten years.', 'Thẻ ghi bạn chưa từng làm việc với trẻ em.')] },
      { npc: 'What did you learn from that experience in Laos?', vi: 'Kim hỏi điều bạn học được.', opts: [ok('What I learnt is that you can connect with people without many words.', 'Nêu bài học đúng thẻ.'), mid('I learnt many thing.', 'Hơi chung chung và sai số nhiều: many things.'), bad('I learnt that Laos is expensive.', 'Không khớp thẻ.')] }
    ],
    produce: P('Viết 4–5 câu kể một trải nghiệm có ý nghĩa với bạn: mở đầu, thời điểm cụ thể, thời gian kéo dài và điều học được.',
      [[/\b(one of the|i['’]?ve (ever )?(been|done|had|visited|worked|taught))\b/i, 'Mở đầu bằng hiện tại hoàn thành hoặc One of the most…'], [/\b(ago|last (year|summer)|in (19|20)\d\d|when i was)\b/i, 'Thêm thời điểm cụ thể bằng quá khứ đơn.'], [/\b(for\s+\w+\s+(years?|months?|weeks?)|since\s+\w+)\b/i, 'Thêm for/since nếu việc còn kéo dài.'], [/\b(what i learnt|what i learned|i learnt|i learned|it taught|worth it)\b/i, 'Nêu điều học được.']],
      'I’ve volunteered twice. I taught English in Laos three years ago. I’ve worked at a bank for three years. What I learnt is that people can connect without many words.', 'Chung → cụ thể → kéo dài → bài học.', { minSentences: 4 }),
    can: ['Tôi hỏi và nói được về trải nghiệm bằng have you ever / I’ve never.', 'Tôi chọn đúng giữa hiện tại hoàn thành và quá khứ đơn.', 'Tôi dùng được for và since.', 'Tôi dùng được already, yet và just.', 'Tôi kể được trải nghiệm có ý nghĩa với thời điểm và bài học.']
  })
};

CONTENT['3.2'] = {
  story: 'Câu lạc bộ lên kế hoạch tổ chức một ngày hội cộng đồng ngoài trời. Lan phụ trách lập kế hoạch, dự đoán rủi ro (như thời tiết) và chuẩn bị phương án dự phòng.',
  lessons: [
    L('3.2.1', 'Will và going to', 'Tôi có thể phân biệt quyết định tại chỗ và kế hoạch đã có.', 'c32a',
      'Trong buổi họp, Anna hỏi mọi người ai làm gì. Chú ý cách dùng “will” khi vừa quyết định, “going to” khi đã có kế hoạch.',
      [
        I('imgoing', 'I’m going to organise the food stalls. I’ve already talked to some vendors.', 'Mình sẽ lo các gian hàng ăn uống. Mình đã nói chuyện với vài người bán rồi.', 'i32_imgoing', '“Going to” = kế hoạch đã có từ trước.', { key: 'going to', sit: 'Bạn đã có kế hoạch lo gian hàng ăn uống.' }),
        I('illdo', 'Oh, I’ll help with the music. Nobody’s doing it yet.', 'À, mình sẽ phụ trách âm nhạc. Chưa ai làm cả.', 'i32_illdo', '“Will” = quyết định ngay lúc nói.', { key: 'I’ll', sit: 'Bạn vừa quyết định nhận phụ trách âm nhạc.' }),
        I('willprobably', 'I think it will be a great day.', 'Mình nghĩ đó sẽ là một ngày tuyệt vời.', 'i32_willprobably', '“Will” cũng dùng cho dự đoán dựa trên quan điểm.', { key: 'will' }),
        I('goingtorain', 'Look at those clouds. It’s going to rain.', 'Nhìn những đám mây kia. Trời sắp mưa.', 'i32_goingtorain', '“Going to” cho dự đoán dựa trên dấu hiệu nhìn thấy.', { key: 'clouds' }),
        I('promise', 'Don’t worry, I’ll call everyone tonight.', 'Đừng lo, tối nay mình sẽ gọi cho mọi người.', 'i32_promise', '“Will” cũng dùng cho lời hứa, đề nghị.', { key: 'worry' }),
        I('wontforget', 'I won’t forget the tickets.', 'Mình sẽ không quên vé đâu.', 'i32_wontforget', '“Won’t” = will not.', { key: 'won’t' })
      ],
      [
        D([
          ['Anna', 'OK, who’s doing what for Saturday?', 'Được rồi, ai làm gì cho thứ Bảy nhỉ?'],
          ['Lan', 'I’m going to organise the food stalls. I’ve already talked to some vendors.', 'Mình sẽ lo các gian hàng ăn uống. Mình đã nói chuyện với vài người bán rồi.'],
          ['Anna', 'Great. Does anyone want to do the music?', 'Tuyệt. Có ai muốn phụ trách âm nhạc không?'],
          ['Tom', 'Oh, I’ll do it. I have a speaker at home.', 'À, mình sẽ làm. Mình có loa ở nhà.'],
          ['Anna', 'Perfect. Look at those clouds, though. I think it’s going to rain.', 'Hoàn hảo. Nhưng nhìn những đám mây kia. Mình nghĩ trời sắp mưa.'],
          ['Lan', 'Don’t worry, I’ll call everyone tonight and check the forecast.', 'Đừng lo, tối nay mình sẽ gọi cho mọi người và xem dự báo.']
        ], G('Ai phụ trách âm nhạc?', 'Tom', ['Lan', 'Anna'], 'Tom nói “I’ll do it”.')),
        PH(['imgoing', 'illdo', 'willprobably', 'goingtorain', 'promise', 'wontforget']),
        Q('Bạn vừa quyết định ngay lúc nói sẽ giúp phần âm nhạc. Câu nào hợp?', 'I’ll help with the music.', [['I’m going to help with the music.', 'Dùng được, nhưng “going to” gợi ý đã có kế hoạch từ trước.'], ['I help with the music.', 'Không diễn đạt quyết định tương lai.']], 'Quyết định tại chỗ → will.'),
        Q('Bạn đã mua vé từ tuần trước và sẽ đi. Câu nào hợp?', 'I’m going to see the show on Saturday. I’ve already bought tickets.', ['I’ll see the show on Saturday, I just decided.', 'I see the show on Saturday.'], 'Kế hoạch đã có → going to.'),
        F('Look at those clouds. It’s ___ to rain.', 'going', ['will', 'goes'], 'Dự đoán dựa trên dấu hiệu nhìn thấy → going to.'),
        Q('Nghe và chọn việc Lan sẽ làm tối nay.', 'Gọi cho mọi người', ['Mua vé', 'Dựng sân khấu'], 'Lan nói “I’ll call everyone tonight”.', { listen: 'Don’t worry, I’ll call everyone tonight and check the forecast.' }),
        O('Sắp xếp: “Mình sẽ không quên vé đâu.”', 'I won’t forget the tickets.'),
        P('Viết 3 câu: một kế hoạch đã có (going to), một quyết định mới (will) và một dự đoán dựa trên điều bạn thấy.', [[/\bi['’]?m going to\s+\w+/i, 'Kế hoạch: I’m going to…'], [/\bi['’]?ll\s+\w+|\bi will\s+\w+/i, 'Quyết định: I’ll…'], [/\b(it['’]?s going to|it will|it['’]?ll|look)\b/i, 'Dự đoán: It’s going to rain.']], 'I’m going to cook for the party. Oh, I’ll bring drinks too. Look at the sky, it’s going to rain.', 'Kế hoạch trước = going to; quyết định lúc nói = will.', { minSentences: 3, uses: ['imgoing', 'illdo'] })
      ]),

    L('3.2.2', 'Lên lịch và sắp xếp', 'Tôi có thể nói lịch đã sắp xếp và chốt chi tiết kế hoạch.', 'c32b',
      'Lan gọi cho các nhà cung cấp để xác nhận thời gian cho ngày hội. Cô dùng hiện tại tiếp diễn cho các việc đã sắp xếp.',
      [
        I('meetingat', 'I’m meeting the vendors at nine on Thursday.', 'Mình gặp các nhà cung cấp lúc chín giờ thứ Năm.', 'i32_meetingat', 'Hiện tại tiếp diễn + mốc thời gian = việc đã sắp xếp.', { key: 'meeting', sit: 'Bạn đã hẹn gặp nhà cung cấp lúc 9 giờ thứ Năm.' }),
        I('theband', 'The band is arriving at two o’clock.', 'Ban nhạc sẽ đến lúc hai giờ.', 'i32_theband', 'Lịch của người khác cũng dùng hiện tại tiếp diễn khi đã chốt.', { key: 'arriving' }),
        I('whatabout', 'What time are the stalls opening?', 'Mấy giờ các gian hàng mở cửa?', 'i32_whatabout', 'Hỏi lịch đã sắp xếp: What time are … ing?', { key: 'opening' }),
        I('doublecheck', 'Let me double-check the schedule.', 'Để mình kiểm tra lại lịch.', 'i32_doublecheck', '“Double-check” = kiểm tra lại cho chắc.', { key: 'double-check', sit: 'Bạn muốn kiểm tra lại lịch trước khi xác nhận.' }),
        I('theplan', 'The plan is to start at ten and finish by six.', 'Kế hoạch là bắt đầu lúc mười giờ và kết thúc trước sáu giờ.', 'i32_theplan', '“The plan is to + V” nêu kế hoạch.', { key: 'plan' }),
        I('wehaveto', 'We have to set up before nine.', 'Chúng ta phải dựng xong trước chín giờ.', 'i32_wehaveto', '“Set up” = dựng, chuẩn bị.', { key: 'set up', sit: 'Bạn nói cần dựng xong trước 9 giờ.' })
      ],
      [
        D([
          ['Anna', 'Lan, can you go through the schedule for Saturday?', 'Lan, bạn nói lại lịch thứ Bảy được không?'],
          ['Lan', 'Sure. The plan is to start at ten and finish by six. We have to set up before nine.', 'Được. Kế hoạch là bắt đầu lúc mười giờ và kết thúc trước sáu giờ. Chúng ta phải dựng xong trước chín giờ.'],
          ['Anna', 'What time is the band arriving?', 'Mấy giờ ban nhạc đến?'],
          ['Lan', 'They’re arriving at two o’clock. And I’m meeting the vendors at nine on Thursday.', 'Họ đến lúc hai giờ. Và mình gặp các nhà cung cấp lúc chín giờ thứ Năm.'],
          ['Anna', 'What time are the stalls opening?', 'Mấy giờ các gian hàng mở?'],
          ['Lan', 'Let me double-check. Yes, at ten thirty.', 'Để mình kiểm tra lại. Đúng, lúc mười giờ rưỡi.']
        ], G('Các gian hàng mở lúc mấy giờ?', '10:30', ['10:00', '9:00'], 'Lan kiểm tra và nói “at ten thirty”.')),
        PH(['meetingat', 'theband', 'whatabout', 'doublecheck', 'theplan', 'wehaveto']),
        F('I’m ___ the vendors at nine on Thursday. (meet)', 'meeting', [], 'Hiện tại tiếp diễn cho việc đã sắp xếp.'),
        F('The band is ___ at two o’clock. (arrive)', 'arriving', [], 'Hiện tại tiếp diễn.'),
        Q('Nghe và chọn giờ ban nhạc đến.', '2 giờ', ['12 giờ', '4 giờ'], 'Lan nói “They’re arriving at two o’clock”.', { listen: 'They’re arriving at two o’clock.' }),
        OD('Sắp xếp thành cuộc xác nhận lịch.', [['Anna', 'What time is the band arriving?'], ['Lan', 'Let me double-check the schedule.'], ['Lan', 'They’re arriving at two o’clock.'], ['Anna', 'Perfect.']], 'Hỏi → kiểm tra → trả lời.'),
        O('Sắp xếp: “Chúng ta phải dựng xong trước chín giờ.”', 'We have to set up before nine.'),
        P('Viết 3 câu nói lịch tuần này của bạn: hai việc đã sắp xếp (hiện tại tiếp diễn) và một việc cần xác nhận lại.', [[/\bi['’]?m\s+\w+ing\b/i, 'Việc đã sắp xếp: I’m meeting… on Thursday.'], [/\b(on|at)\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)/i, 'Có thời gian: on Thursday / at nine.'], [/\b(double-check|confirm|check)\b/i, 'Cần xác nhận: Let me double-check.']], 'I’m meeting my manager on Thursday. I’m seeing the dentist at nine on Friday. Let me double-check the time.', 'Việc đã sắp xếp dùng hiện tại tiếp diễn.', { minSentences: 3, uses: ['meetingat', 'doublecheck'] })
      ]),

    L('3.2.3', 'Dự đoán và mức độ chắc chắn', 'Tôi có thể nói điều gì chắc chắn, có thể xảy ra hoặc khó xảy ra.', 'c32a',
      'Anna hỏi về số người sẽ đến ngày hội. Lan dự đoán với mức chắc chắn khác nhau: chắc chắn, có thể, khó.',
      [
        I('definitely', 'It will definitely be busy on Saturday.', 'Thứ Bảy chắc chắn sẽ đông.', 'i32_definitely', '“Definitely” = chắc chắn. Đứng sau will, trước động từ.', { key: 'definitely', sit: 'Bạn chắc chắn thứ Bảy sẽ đông.' }),
        I('probably', 'We’ll probably get about two hundred people.', 'Chúng ta có lẽ sẽ có khoảng hai trăm người.', 'i32_probably', '“Probably” = có lẽ (khá chắc).', { key: 'probably' }),
        I('might', 'It might rain in the afternoon.', 'Chiều có thể mưa.', 'i32_might', '“Might” = có thể (không chắc).', { key: 'might', sit: 'Bạn nói chiều có thể mưa nhưng không chắc.' }),
        I('maybe', 'Maybe more people will come if the weather is good.', 'Có thể sẽ có nhiều người hơn nếu thời tiết đẹp.', 'i32_maybe', '“Maybe” đứng đầu câu. “May be” (hai từ) khác nghĩa.', { key: 'Maybe' }),
        I('unlikely', 'It’s unlikely that we’ll run out of food.', 'Khó có chuyện chúng ta hết đồ ăn.', 'i32_unlikely', '“Unlikely” = khó xảy ra. “Likely” = có khả năng.', { key: 'unlikely' }),
        I('iexpect', 'I expect we’ll finish on time.', 'Mình kỳ vọng chúng ta sẽ xong đúng giờ.', 'i32_iexpect', '“Expect” = kỳ vọng, dự đoán.', { key: 'expect' })
      ],
      [
        D([
          ['Anna', 'How many people do you think will come?', 'Bạn nghĩ sẽ có bao nhiêu người đến?'],
          ['Lan', 'We’ll probably get about two hundred. It will definitely be busy around lunchtime.', 'Chúng ta có lẽ sẽ có khoảng hai trăm người. Giờ trưa chắc chắn sẽ đông.'],
          ['Anna', 'What about the weather?', 'Còn thời tiết thì sao?'],
          ['Lan', 'It might rain in the afternoon. If the weather is good, maybe more people will come.', 'Chiều có thể mưa. Nếu thời tiết đẹp, có thể sẽ có nhiều người hơn.'],
          ['Anna', 'Will we run out of food?', 'Chúng ta có hết đồ ăn không?'],
          ['Lan', 'It’s unlikely. I expect we’ll have enough.', 'Khó đấy. Mình kỳ vọng sẽ đủ.']
        ], G('Chiều hôm đó thời tiết thế nào theo Lan?', 'Có thể mưa', ['Chắc chắn nắng', 'Chắc chắn mưa'], 'Lan nói “It might rain in the afternoon”.')),
        PH(['definitely', 'probably', 'might', 'maybe', 'unlikely', 'iexpect']),
        M([['Chắc chắn', 'definitely'], ['Có lẽ', 'probably'], ['Có thể (không chắc)', 'might'], ['Khó xảy ra', 'unlikely']], 'Nối mức độ chắc chắn với từ.'),
        Q('Bạn không chắc trời có mưa. Câu nào hợp?', 'It might rain.', [['It will definitely rain.', 'Câu này nói chắc chắn.'], ['It doesn’t rain.', 'Không phải dự đoán.']], 'Might = không chắc.'),
        F('We’ll ___ get about two hundred people. (có lẽ)', 'probably', ['definitely', 'unlikely'], '“Probably” = có lẽ.'),
        Q('Nghe và chọn khả năng hết đồ ăn.', 'Khó xảy ra', ['Chắc chắn xảy ra', 'Chưa biết'], 'Lan nói “It’s unlikely.”', { listen: 'It’s unlikely. I expect we’ll have enough.' }),
        O('Sắp xếp: “Chiều có thể mưa.”', 'It might rain in the afternoon.'),
        P('Viết 3 câu dự đoán về một sự kiện sắp tới với ba mức chắc chắn khác nhau (chắc chắn, có thể, khó).', [[/\b(definitely|certainly|for sure|will be)\b/i, 'Chắc chắn: It will definitely be…'], [/\b(might|may|could|maybe|probably)\b/i, 'Có thể: It might…'], [/\b(unlikely|won['’]?t|probably not|isn['’]?t likely)\b/i, 'Khó: It’s unlikely that…']], 'It will definitely be busy. It might rain. It’s unlikely that we’ll run out of food.', 'Ba mức: chắc – có thể – khó.', { minSentences: 3, uses: ['definitely', 'might'] })
      ]),

    L('3.2.4', 'Nếu… thì… (điều kiện loại 1)', 'Tôi có thể nói điều gì sẽ xảy ra nếu một điều kiện thật xảy ra.', 'c32b',
      'Anna và Lan thảo luận tình huống: nếu trời mưa thì sao? Họ dùng câu điều kiện để chuẩn bị.',
      [
        I('ifitrains', 'If it rains, we’ll move everything inside.', 'Nếu trời mưa, chúng ta sẽ chuyển mọi thứ vào trong nhà.', 'i32_ifitrains', 'If + hiện tại đơn, will + V. Không dùng will trong mệnh đề if.', { key: 'If', sit: 'Bạn nói nếu mưa sẽ chuyển vào trong nhà.' }),
        I('ifwehave', 'If we have enough volunteers, we’ll open an extra stall.', 'Nếu có đủ tình nguyện viên, chúng ta sẽ mở thêm một gian hàng.', 'i32_ifwehave', 'Điều kiện có thể xảy ra trong tương lai.', { key: 'volunteers' }),
        I('unless', 'We won’t start unless everyone is ready.', 'Chúng ta sẽ không bắt đầu trừ khi mọi người sẵn sàng.', 'i32_unless', '“Unless” = nếu … không. Sau unless dùng hiện tại đơn.', { key: 'unless', sit: 'Bạn nói sẽ không bắt đầu trừ khi mọi người sẵn sàng.' }),
        I('whatif', 'What if the band cancels?', 'Nếu ban nhạc hủy thì sao?', 'i32_whatif', '“What if…?” = nếu … thì sao? Dùng khi tính phương án.', { key: 'What if' }),
        I('asksoon', 'As soon as we know, we’ll tell everyone.', 'Ngay khi biết, chúng ta sẽ báo mọi người.', 'i32_asksoon', 'Sau as soon as/when cũng dùng hiện tại đơn cho tương lai.', { key: 'As soon as' }),
        I('ifnot', 'If not, we’ll use a speaker.', 'Nếu không, chúng ta sẽ dùng loa.', 'i32_ifnot', '“If not” = nếu không thì.', { key: 'If not' })
      ],
      [
        D([
          ['Anna', 'What if it rains on Saturday?', 'Nếu thứ Bảy mưa thì sao?'],
          ['Lan', 'If it rains, we’ll move everything inside the hall.', 'Nếu mưa, chúng ta sẽ chuyển mọi thứ vào hội trường.'],
          ['Anna', 'And what if the band cancels?', 'Còn nếu ban nhạc hủy?'],
          ['Lan', 'We’ll call another band. If not, we’ll use a speaker.', 'Chúng ta sẽ gọi ban khác. Nếu không, chúng ta dùng loa.'],
          ['Anna', 'When will we tell people about changes?', 'Khi nào chúng ta báo mọi người về thay đổi?'],
          ['Lan', 'As soon as we know, we’ll send a message. We won’t start unless everyone is ready.', 'Ngay khi biết, chúng ta sẽ nhắn. Chúng ta sẽ không bắt đầu trừ khi mọi người sẵn sàng.']
        ], G('Nếu mưa, họ sẽ làm gì?', 'Chuyển vào hội trường', ['Hủy ngày hội', 'Dùng ô'], 'Lan nói “we’ll move everything inside the hall”.')),
        PH(['ifitrains', 'ifwehave', 'unless', 'whatif', 'asksoon', 'ifnot']),
        Q('Chọn câu đúng.', 'If it rains, we’ll move inside.', [['If it will rain, we’ll move inside.', 'Không dùng will trong mệnh đề if.'], ['If it rains, we moved inside.', 'Sau if + hiện tại đơn dùng will + V.']], 'If + hiện tại đơn, will + V.'),
        F('We won’t start ___ everyone is ready.', 'unless', ['if', 'because'], '“Unless” = nếu … không.'),
        F('As soon as we ___, we’ll tell everyone. (know)', 'know', ['will know', 'knew'], 'Sau as soon as dùng hiện tại đơn.'),
        Q('Nghe và chọn: nếu ban nhạc hủy thì làm gì đầu tiên?', 'Gọi ban nhạc khác', ['Hủy ngày hội', 'Hoàn tiền'], 'Lan nói “We’ll call another band”.', { listen: 'We’ll call another band. If not, we’ll use a speaker.' }),
        O('Sắp xếp: “Nếu ban nhạc hủy thì sao?”', 'What if the band cancels?'),
        P('Viết 3 câu điều kiện cho kế hoạch của bạn: một câu với if, một câu với unless và một câu hỏi What if.', [[/\bif\s+\w+.*,\s*(we|i|they)['’]?ll\b|\bif\s+\w+.*\bwill\b/i, 'Dùng If + hiện tại đơn, … will…'], [/\bunless\b/i, 'Dùng unless.'], [/\bwhat if\b.*\?/i, 'Hỏi: What if …?']], 'If it rains, we’ll stay at home. We won’t go unless the weather is good. What if the train is late?', 'If + hiện tại đơn, will + V.', { minSentences: 3, uses: ['ifitrains', 'unless'] })
      ]),

    L('3.2.5', 'Phương án dự phòng', 'Tôi có thể đưa phương án dự phòng và giải thích vì sao cần.', 'c32a',
      'Anna muốn chắc rằng kế hoạch có lối thoát nếu có sự cố. Lan trình bày phương án A, phương án B và cách quyết định.',
      [
        I('plana', 'Plan A is to hold the event outside, but we have a backup.', 'Phương án A là tổ chức ngoài trời, nhưng chúng ta có phương án dự phòng.', 'i32_plana', '“Backup / plan B / contingency plan” = phương án dự phòng.', { key: 'backup', sit: 'Bạn nói phương án A là ngoài trời nhưng có dự phòng.' }),
        I('incase', 'We’ll bring umbrellas in case it rains.', 'Chúng ta sẽ mang ô phòng khi trời mưa.', 'i32_incase', '“In case + hiện tại đơn” = phòng khi.', { key: 'in case', sit: 'Bạn nói sẽ mang ô phòng khi mưa.' }),
        I('otherwise', 'We should decide by noon. Otherwise, we’ll lose the booking.', 'Chúng ta nên quyết định trước trưa. Nếu không, sẽ mất chỗ đặt.', 'i32_otherwise', '“Otherwise” = nếu không thì.', { key: 'Otherwise' }),
        I('riskis', 'The main risk is that too many people come at once.', 'Rủi ro chính là quá nhiều người đến cùng lúc.', 'i32_riskis', '“The main risk is that…” = rủi ro chính.', { key: 'risk' }),
        I('wecanreduce', 'We can reduce the risk by opening more entrances.', 'Chúng ta có thể giảm rủi ro bằng cách mở thêm cửa vào.', 'i32_wecanreduce', '“By + V-ing” = bằng cách.', { key: 'reduce' }),
        I('whowill', 'Who will be responsible for the backup plan?', 'Ai sẽ chịu trách nhiệm phương án dự phòng?', 'i32_whowill', 'Chốt người phụ trách là phần quan trọng của kế hoạch.', { key: 'responsible' })
      ],
      [
        D([
          ['Anna', 'Lan, do we have a plan B?', 'Lan, chúng ta có phương án B không?'],
          ['Lan', 'Yes. Plan A is to hold the event outside, but we have a backup: the hall.', 'Có. Phương án A là tổ chức ngoài trời, nhưng chúng ta có dự phòng: hội trường.'],
          ['Anna', 'When do we decide?', 'Khi nào chúng ta quyết định?'],
          ['Lan', 'By noon on Friday. Otherwise, we’ll lose the hall booking.', 'Trước trưa thứ Sáu. Nếu không, chúng ta sẽ mất chỗ đặt hội trường.'],
          ['Anna', 'What’s the main risk?', 'Rủi ro chính là gì?'],
          ['Lan', 'Too many people at once. We can reduce the risk by opening more entrances. Tom will be responsible for it.', 'Quá nhiều người cùng lúc. Chúng ta giảm rủi ro bằng cách mở thêm cửa vào. Tom sẽ chịu trách nhiệm việc đó.']
        ], G('Phương án dự phòng là gì?', 'Dùng hội trường', ['Hoãn sang tuần sau', 'Hủy sự kiện'], 'Lan nói “we have a backup: the hall”.')),
        PH(['plana', 'incase', 'otherwise', 'riskis', 'wecanreduce', 'whowill']),
        Q('Bạn mang ô phòng khi trời mưa. Câu nào đúng?', 'We’ll bring umbrellas in case it rains.', [['We’ll bring umbrellas in case it will rain.', 'Sau in case dùng hiện tại đơn.'], ['We’ll bring umbrellas if case it rains.', 'Cụm cố định là “in case”.']], 'In case + hiện tại đơn.'),
        F('We should decide by noon. ___, we’ll lose the booking.', 'Otherwise', ['However', 'Because'], '“Otherwise” = nếu không thì.'),
        Q('Nghe và chọn rủi ro chính.', 'Quá nhiều người cùng lúc', ['Hết đồ ăn', 'Ban nhạc đến muộn'], 'Lan nói “Too many people at once”.', { listen: 'Too many people at once. We can reduce the risk by opening more entrances.' }),
        OD('Sắp xếp thành đoạn trình bày phương án dự phòng.', [['Lan', 'Plan A is to hold the event outside.'], ['Lan', 'If it rains, we’ll move inside the hall.'], ['Lan', 'We should decide by noon on Friday.'], ['Lan', 'Otherwise, we’ll lose the booking.']], 'Phương án A → phương án B → hạn quyết định → hệ quả.'),
        O('Sắp xếp: “Ai sẽ chịu trách nhiệm phương án dự phòng?”', 'Who will be responsible for the backup plan?'),
        P('Viết 4 câu trình bày kế hoạch cho một sự kiện của bạn: phương án A, phương án dự phòng, rủi ro chính và hạn quyết định.', [[/\bplan a\b|\bthe plan is\b/i, 'Phương án A: Plan A is to…'], [/\b(backup|plan b|if (it|the)|in case)\b/i, 'Dự phòng: If it rains… / We have a backup…'], [/\b(risk|problem|worry)\b/i, 'Rủi ro: The main risk is that…'], [/\b(by (noon|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d)|otherwise)\b/i, 'Hạn quyết định: by Friday. Otherwise…']], 'Plan A is to have a picnic in the park. If it rains, we’ll go to a cafe. The main risk is the weather. We should decide by Friday. Otherwise, we’ll lose the booking.', 'A → B → rủi ro → hạn.', { minSentences: 4, uses: ['plana', 'riskis'] })
      ])
  ],
  task: T({
    title: 'Lập kế hoạch, thảo luận rủi ro và đưa phương án dự phòng',
    goal: 'Trình bày kế hoạch một sự kiện, thảo luận rủi ro và chốt phương án dự phòng.',
    scene: 'c32b',
    profile: ['Sự kiện: ngày hội cộng đồng, thứ Bảy 10:00–18:00', 'Phương án A: ngoài trời', 'Phương án B: trong hội trường nếu mưa', 'Rủi ro: mưa, quá đông, ban nhạc hủy', 'Quyết định trước: trưa thứ Sáu'],
    setup: 'Bạn họp với Anna để chốt kế hoạch. Hãy dùng thẻ thông tin để trả lời.',
    turns: [
      { npc: 'So, what’s the plan for Saturday?', vi: 'Anna hỏi kế hoạch.', opts: [ok('The plan is to hold the event outside from ten to six.', 'Nêu kế hoạch rõ ràng, đúng thẻ.'), mid('Outside, ten to six.', 'Hiểu được nhưng thiếu cấu trúc.'), bad('The plan is to hold it inside the hall.', 'Thẻ ghi phương án A là ngoài trời.')] },
      { npc: 'What if it rains?', vi: 'Anna hỏi nếu mưa.', opts: [ok('If it rains, we’ll move everything inside the hall.', 'Câu điều kiện đúng với thẻ.'), bad('If it will rain, we cancel.', 'Không dùng will trong mệnh đề if, và thẻ có phương án B.'), mid('Rain, hall.', 'Hiểu được nhưng thiếu động từ.')] },
      { npc: 'What’s the main risk?', vi: 'Anna hỏi rủi ro chính.', opts: [ok('The main risk is that too many people come at once, so we’ll open more entrances.', 'Nêu rủi ro và cách giảm.'), mid('Too many people.', 'Đúng nhưng chưa nêu cách xử lý.'), bad('There is no risk.', 'Thẻ ghi nhiều rủi ro.')] },
      { npc: 'When do we need to decide?', vi: 'Anna hỏi hạn quyết định.', opts: [ok('We should decide by noon on Friday. Otherwise, we’ll lose the hall booking.', 'Nêu hạn và hệ quả.'), bad('We decide on Sunday.', 'Thẻ ghi trưa thứ Sáu.'), mid('Friday.', 'Đúng nhưng ngắn.')] },
      { npc: 'And if the band cancels?', vi: 'Anna hỏi tình huống cuối.', opts: [ok('We’ll call another band. If not, we’ll use a speaker.', 'Có hai bước dự phòng.'), mid('Speaker.', 'Đúng ý nhưng chưa trọn câu.'), bad('The band won’t cancel.', 'Không trả lời câu hỏi “what if”.')] }
    ],
    produce: P('Viết 4–5 câu nêu kế hoạch cho một sự kiện của bạn: phương án A, điều kiện, phương án dự phòng, rủi ro chính và hạn quyết định.',
      [[/\b(the plan is|plan a|i['’]?m going to|we['’]?re going to)\b/i, 'Nêu kế hoạch: The plan is to…'], [/\bif\s+\w+.*(,|\bthen\b)\s*(we|i)['’]?ll\b/i, 'Câu điều kiện: If it rains, we’ll…'], [/\b(risk|backup|plan b|in case|otherwise)\b/i, 'Nêu rủi ro hoặc dự phòng.'], [/\b(by (noon|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|decide)\b/i, 'Nêu hạn quyết định.']],
      'The plan is to hold the event outside. If it rains, we’ll move inside the hall. The main risk is that too many people come at once. We should decide by Friday. Otherwise, we’ll lose the booking.', 'A → điều kiện → rủi ro → hạn.', { minSentences: 4 }),
    can: ['Tôi phân biệt được will và going to.', 'Tôi nói được lịch đã sắp xếp bằng hiện tại tiếp diễn.', 'Tôi dự đoán được với các mức chắc chắn khác nhau.', 'Tôi dùng được câu điều kiện loại 1 và unless.', 'Tôi trình bày được phương án dự phòng và rủi ro.']
  })
};

CONTENT['3.3'] = {
  story: 'Câu lạc bộ thảo luận một đề xuất: có nên chuyển tất cả buổi học sang trực tuyến không? Mỗi người có ý kiến khác nhau và Lan muốn nêu ý kiến, lắng nghe và phản hồi lịch sự.',
  lessons: [
    L('3.3.1', 'Nêu ý kiến của bạn', 'Tôi có thể nêu ý kiến một cách rõ ràng và lịch sự.', 'c33a',
      'Anna đặt câu hỏi cho cả nhóm. Mỗi người mở đầu ý kiến theo cách riêng; chú ý cách mở đầu nhẹ nhàng hay mạnh mẽ.',
      [
        I('ithink', 'I think online classes are more flexible.', 'Tôi nghĩ lớp trực tuyến linh hoạt hơn.', 'i33_ithink', '“I think” là cách nêu ý kiến phổ biến, trung tính.', { key: 'I think', sit: 'Bạn nêu ý kiến rằng lớp trực tuyến linh hoạt hơn.' }),
        I('inmyview', 'In my view, face-to-face learning is more effective.', 'Theo quan điểm của tôi, học trực tiếp hiệu quả hơn.', 'i33_inmyview', '“In my view / In my opinion” trang trọng hơn một chút.', { key: 'view' }),
        I('personally', 'Personally, I prefer a mix of both.', 'Cá nhân tôi thích kết hợp cả hai.', 'i33_personally', '“Personally” nhấn ý kiến cá nhân.', { key: 'Personally', sit: 'Bạn nói cá nhân bạn thích kết hợp cả hai.' }),
        I('asfar', 'As far as I’m concerned, it depends on the subject.', 'Theo mình thì tùy môn học.', 'i33_asfar', '“As far as I’m concerned” = theo như tôi thấy.', { key: 'concerned' }),
        I('whatdoyouthink', 'What do you think about this idea?', 'Bạn nghĩ gì về ý tưởng này?', 'i33_whatdoyouthink', 'Hỏi ý kiến người khác.', { key: 'think', sit: 'Bạn muốn hỏi ý kiến một người về ý tưởng.' }),
        I('imnotsure', 'I’m not sure, but I tend to think it could work.', 'Mình không chắc, nhưng mình có xu hướng nghĩ là có thể được.', 'i33_imnotsure', '“I tend to think” và “I’m not sure” làm ý kiến mềm hơn.', { key: 'tend' })
      ],
      [
        D([
          ['Anna', 'So, should we move all our classes online? What do you think?', 'Vậy chúng ta có nên chuyển tất cả lớp sang trực tuyến không? Mọi người nghĩ sao?'],
          ['Tom', 'I think online classes are more flexible. People can join from home.', 'Mình nghĩ lớp trực tuyến linh hoạt hơn. Mọi người có thể tham gia từ nhà.'],
          ['Lan', 'In my view, face-to-face learning is more effective for speaking.', 'Theo quan điểm của mình, học trực tiếp hiệu quả hơn cho việc nói.'],
          ['Sara', 'As far as I’m concerned, it depends on the subject.', 'Theo mình thì tùy môn học.'],
          ['Anna', 'Lan, what would you prefer?', 'Lan, bạn thích cách nào hơn?'],
          ['Lan', 'Personally, I prefer a mix of both.', 'Cá nhân mình thích kết hợp cả hai.']
        ], G('Lan cuối cùng thích cách nào?', 'Kết hợp cả hai', ['Chỉ trực tuyến', 'Chỉ trực tiếp'], 'Lan nói “Personally, I prefer a mix of both.”')),
        PH(['ithink', 'inmyview', 'personally', 'asfar', 'whatdoyouthink', 'imnotsure']),
        Q('Bạn muốn nêu ý kiến trang trọng hơn. Chọn câu phù hợp.', 'In my view, face-to-face learning is more effective.', ['Face-to-face is better, OK?', 'I say face-to-face!'], '“In my view” là cách mở ý kiến lịch sự và trang trọng.'),
        M([['Tôi nghĩ…', 'I think…'], ['Theo quan điểm của tôi…', 'In my view…'], ['Cá nhân tôi…', 'Personally…'], ['Tùy…', 'It depends…']], 'Nối cách mở ý kiến với nghĩa.'),
        Q('Nghe và chọn điều Tom thích ở lớp trực tuyến.', 'Linh hoạt, tham gia từ nhà', ['Rẻ hơn', 'Có nhiều bạn'], 'Tom nói “more flexible… from home”.', { listen: 'I think online classes are more flexible. People can join from home.' }),
        F('___ my view, face-to-face learning is more effective.', 'In', ['On', 'At'], 'Cụm cố định: in my view.'),
        O('Sắp xếp: “Bạn nghĩ gì về ý tưởng này?”', 'What do you think about this idea?'),
        P('Viết 3 câu nêu ý kiến của bạn về học trực tuyến hoặc làm việc từ xa: một câu với “I think”, một với “In my view/Personally” và một câu hỏi ý kiến người khác.', [[/\bi (really )?think\b/i, 'Dùng I think…'], [/\b(in my view|in my opinion|personally|as far as i['’]?m concerned)\b/i, 'Dùng In my view / Personally…'], [/\bwhat do you think\b.*\?|\bdo you agree\b.*\?/i, 'Hỏi ý kiến: What do you think?']], 'I think working from home is more flexible. Personally, I prefer going to the office. What do you think?', 'Nêu ý kiến + hỏi lại để mở rộng thảo luận.', { minSentences: 3, uses: ['ithink', 'personally'] })
      ]),

    L('3.3.2', 'Đồng ý và không đồng ý lịch sự', 'Tôi có thể đồng ý, không đồng ý và đồng ý một phần một cách tôn trọng.', 'c33b',
      'Tom và Lan có ý kiến khác nhau. Họ vẫn giữ giọng thân thiện: đồng ý một phần rồi mới nêu điểm khác.',
      [
        I('iagree', 'I totally agree with you.', 'Mình hoàn toàn đồng ý với bạn.', 'i33_iagree', '“Totally/completely agree” = hoàn toàn đồng ý.', { key: 'agree', sit: 'Bạn hoàn toàn đồng ý với ý kiến vừa nghe.' }),
        I('goodpoint', 'That’s a good point, but I see it differently.', 'Đó là một ý hay, nhưng mình nhìn khác.', 'i33_goodpoint', 'Công nhận trước rồi mới nêu khác biệt.', { key: 'good point', sit: 'Bạn muốn công nhận ý hay nhưng nêu quan điểm khác.' }),
        I('dontquite', 'I don’t quite agree. I think it depends.', 'Mình không hoàn toàn đồng ý. Mình nghĩ còn tùy.', 'i33_dontquite', '“Don’t quite agree” nhẹ hơn “I disagree”.', { key: 'quite' }),
        I('partlyagree', 'I partly agree, but there’s one thing I’m not sure about.', 'Mình đồng ý một phần, nhưng có một điều mình chưa chắc.', 'i33_partlyagree', '“Partly agree” = đồng ý một phần.', { key: 'partly' }),
        I('seeyourpoint', 'I see your point. However, many people don’t have fast internet.', 'Mình hiểu ý bạn. Tuy nhiên nhiều người không có internet nhanh.', 'i33_seeyourpoint', '“I see your point” = tôi hiểu ý bạn.', { key: 'point' }),
        I('letmesay', 'Sorry to interrupt, but can I add something?', 'Xin lỗi vì ngắt lời, nhưng mình thêm một điều được không?', 'i33_letmesay', 'Cách xin lượt nói lịch sự.', { key: 'interrupt', sit: 'Bạn muốn xin thêm một ý khi người khác đang nói.' })
      ],
      [
        D([
          ['Tom', 'I think online classes save a lot of time. No travelling at all.', 'Mình nghĩ lớp trực tuyến tiết kiệm nhiều thời gian. Không phải đi lại.'],
          ['Lan', 'That’s a good point, but I see it differently. For speaking, you need to practise face-to-face.', 'Đó là ý hay, nhưng mình nhìn khác. Với kỹ năng nói, cần luyện trực tiếp.'],
          ['Tom', 'I partly agree, but video calls are almost the same.', 'Mình đồng ý một phần, nhưng gọi video gần như giống nhau.'],
          ['Lan', 'I see your point. However, many people don’t have fast internet.', 'Mình hiểu ý bạn. Tuy nhiên nhiều người không có internet nhanh.'],
          ['Sara', 'Sorry to interrupt, but can I add something? I totally agree with Lan on that.', 'Xin lỗi vì ngắt lời, mình thêm một điều được không? Mình hoàn toàn đồng ý với Lan về điều đó.'],
          ['Tom', 'OK, fair enough.', 'Được, hợp lý.']
        ], G('Lan lo ngại điều gì về lớp trực tuyến?', 'Không phải ai cũng có internet nhanh', ['Lớp quá đông', 'Học phí cao'], 'Lan nói “many people don’t have fast internet”.')),
        PH(['iagree', 'goodpoint', 'dontquite', 'partlyagree', 'seeyourpoint', 'letmesay']),
        Q('Bạn muốn không đồng ý nhẹ nhàng. Chọn câu hợp nhất.', 'That’s a good point, but I see it differently.', [['You’re wrong.', 'Thẳng và dễ gây căng thẳng.'], ['No. I disagree.', 'Cộc, thiếu sự công nhận ý kiến người kia.']], 'Công nhận trước, nêu khác biệt sau.'),
        M([['Hoàn toàn đồng ý', 'I totally agree.'], ['Đồng ý một phần', 'I partly agree.'], ['Không hoàn toàn đồng ý', 'I don’t quite agree.'], ['Mình hiểu ý bạn', 'I see your point.']], 'Nối cách phản hồi với nghĩa.'),
        Q('Nghe và chọn thái độ của Lan.', 'Công nhận ý hay nhưng nhìn khác', ['Hoàn toàn đồng ý', 'Hoàn toàn phản đối'], 'Lan nói “That’s a good point, but I see it differently.”', { listen: 'That’s a good point, but I see it differently.' }),
        F('I ___ agree, but there’s one thing I’m not sure about. (một phần)', 'partly', ['totally', 'never'], '“Partly agree” = đồng ý một phần.'),
        OD('Sắp xếp thành đoạn không đồng ý lịch sự.', [['Tom', 'Online classes save time.'], ['Lan', 'That’s a good point, but I see it differently.'], ['Lan', 'For speaking, you need to practise face-to-face.'], ['Tom', 'I see your point.']], 'Nêu ý → công nhận → nêu khác biệt → được hiểu.'),
        O('Sắp xếp: “Xin lỗi vì ngắt lời, nhưng mình thêm một điều được không?”', 'Sorry to interrupt, but can I add something?'),
        P('Bạn nghe một người nói “Social media is bad for young people.” Viết 3 câu phản hồi: công nhận một phần, nêu ý khác và đưa ví dụ ngắn.', [[/\b(good point|i see your point|i partly agree|i agree|you['’]?re right)\b/i, 'Công nhận: That’s a good point / I partly agree.'], [/\b(but|however|on the other hand|i see it differently|i don['’]?t quite agree)\b/i, 'Nêu khác biệt: but / however…'], [/\b(for example|for instance|such as)\b/i, 'Đưa ví dụ: For example, …']], 'I partly agree, but it isn’t always bad. For example, young people can learn new skills online.', 'Công nhận → nêu ý khác → ví dụ.', { minSentences: 2, uses: ['goodpoint', 'partlyagree'] })
      ]),

    L('3.3.3', 'Nêu lý do: because, since, so', 'Tôi có thể giải thích lý do và kết quả rõ ràng.', 'c33a',
      'Anna hỏi Lan vì sao cô thích học trực tiếp. Lan giải thích lý do và kết quả, dùng nhiều từ nối khác nhau.',
      [
        I('becausereason', 'I prefer it because I can practise speaking with real people.', 'Mình thích nó vì mình có thể luyện nói với người thật.', 'i33_becausereason', '“Because” + mệnh đề: nêu lý do.', { key: 'because', sit: 'Bạn nêu lý do thích cách học này.' }),
        I('sincereason', 'Since I live alone, I don’t get many chances to speak English.', 'Vì sống một mình nên mình ít có cơ hội nói tiếng Anh.', 'i33_sincereason', '“Since” đầu câu cũng nghĩa là vì (lý do đã rõ).', { key: 'Since' }),
        I('sothat', 'I’m shy online, so I rarely speak up.', 'Mình ngại khi học trực tuyến nên ít khi phát biểu.', 'i33_sothat', '“So” nêu kết quả.', { key: 'so' }),
        I('thatswhy', 'That’s why I join the club every week.', 'Đó là lý do mình tham gia câu lạc bộ mỗi tuần.', 'i33_thatswhy', '“That’s why” + kết quả.', { key: 'That’s why', sit: 'Bạn nói đó là lý do bạn tham gia câu lạc bộ mỗi tuần.' }),
        I('becauseof', 'Because of the noise, I can’t focus at home.', 'Vì tiếng ồn nên mình không tập trung ở nhà được.', 'i33_becauseof', '“Because of” + danh từ (khác “because” + mệnh đề).', { key: 'Because of', sit: 'Bạn nói vì tiếng ồn nên không tập trung được.' }),
        I('dueto', 'Due to the heat, many people stayed home.', 'Do trời nóng, nhiều người ở nhà.', 'i33_dueto', '“Due to” trang trọng hơn, đi với danh từ.', { key: 'Due to' })
      ],
      [
        D([
          ['Anna', 'Why do you prefer face-to-face classes, Lan?', 'Vì sao bạn thích lớp trực tiếp, Lan?'],
          ['Lan', 'Because I can practise speaking with real people. Since I live alone, I don’t get many chances.', 'Vì mình có thể luyện nói với người thật. Vì mình sống một mình nên ít có cơ hội.'],
          ['Anna', 'What about online lessons?', 'Còn lớp trực tuyến?'],
          ['Lan', 'I’m shy online, so I rarely speak up. And because of the noise at home, I can’t focus.', 'Mình ngại khi học trực tuyến nên ít khi phát biểu. Và vì tiếng ồn ở nhà, mình không tập trung được.'],
          ['Anna', 'I see. That explains why you come every week.', 'Mình hiểu rồi. Điều đó giải thích vì sao bạn đến mỗi tuần.'],
          ['Lan', 'Exactly. That’s why I join the club every week.', 'Đúng vậy. Đó là lý do mình tham gia mỗi tuần.']
        ], G('Vì sao Lan khó tập trung ở nhà?', 'Do tiếng ồn', ['Do mạng chậm', 'Do bận việc'], 'Lan nói “because of the noise at home”.')),
        PH(['becausereason', 'sincereason', 'sothat', 'thatswhy', 'becauseof', 'dueto']),
        Q('Chọn câu đúng.', 'Because of the noise, I can’t focus.', [['Because the noise, I can’t focus.', '“Because” cần mệnh đề; với danh từ dùng “because of”.'], ['Because of the noise is loud, I can’t focus.', '“Because of” đi với danh từ, không đi với mệnh đề.']], 'Because + mệnh đề; because of + danh từ.'),
        F('I’m shy online, ___ I rarely speak up.', 'so', ['because', 'since'], '“So” nêu kết quả.'),
        M([['nêu lý do (mệnh đề)', 'because'], ['nêu lý do (danh từ)', 'because of'], ['nêu kết quả', 'so'], ['đó là lý do', 'that’s why']], 'Nối từ nối với chức năng.'),
        Q('Nghe và chọn: vì sao Lan khó nói trực tuyến?', 'Lan ngại', ['Mạng yếu', 'Không có micro'], 'Lan nói “I’m shy online”.', { listen: 'I’m shy online, so I rarely speak up.' }),
        O('Sắp xếp: “Đó là lý do mình tham gia câu lạc bộ mỗi tuần.”', 'That’s why I join the club every week.'),
        P('Viết 3 câu giải thích lý do bạn thích hoặc không thích một thói quen (ví dụ: dậy sớm, đi làm bằng xe buýt): dùng because, so và because of/that’s why.', [[/\bbecause\s+(i|it|you|we|they|he|she|the)\b/i, 'Dùng because + mệnh đề.'], [/\bso\s+(i|we|it|you|they)\b/i, 'Dùng so + kết quả.'], [/\b(because of|that['’]?s why|due to)\b/i, 'Dùng because of / that’s why.']], 'I like getting up early because it’s quiet. It’s quiet, so I can study. Because of that, I feel productive.', 'Lý do (because) → kết quả (so).', { minSentences: 3, uses: ['becausereason', 'thatswhy'] })
      ]),

    L('3.3.4', 'Tuy nhiên và ngược lại: từ nối tương phản', 'Tôi có thể so sánh hai mặt của một vấn đề bằng although, however, on the other hand.', 'c33b',
      'Sara tóm lại ưu và nhược điểm của lớp trực tuyến. Cô nối các ý trái ngược nhau cho mạch lạc.',
      [
        I('although', 'Although online classes are cheaper, they can be less personal.', 'Mặc dù lớp trực tuyến rẻ hơn, chúng có thể ít cá nhân hóa hơn.', 'i33_although', '“Although” + mệnh đề đầy đủ ở đầu câu.', { key: 'Although', sit: 'Bạn nói dù lớp trực tuyến rẻ hơn nhưng có thể ít cá nhân hơn.' }),
        I('however', 'However, many learners say they stay more motivated online.', 'Tuy nhiên, nhiều người học nói họ giữ được động lực hơn khi học online.', 'i33_however', '“However,” đứng đầu câu mới, có dấu phẩy sau nó.', { key: 'However' }),
        I('ontheother', 'On the one hand, it saves time. On the other hand, it can feel lonely.', 'Một mặt, nó tiết kiệm thời gian. Mặt khác, nó có thể gây cảm giác cô đơn.', 'i33_ontheother', 'Cặp “on the one hand … on the other hand”.', { key: 'On the other hand', sit: 'Bạn muốn nêu hai mặt của vấn đề.' }),
        I('whereas', 'Some people prefer groups, whereas others like studying alone.', 'Có người thích học nhóm, trong khi người khác thích học một mình.', 'i33_whereas', '“Whereas/while” = trong khi (đối chiếu).', { key: 'whereas' }),
        I('despite', 'Despite the cost, many people choose to study abroad.', 'Mặc dù chi phí, nhiều người vẫn chọn đi du học.', 'i33_despite', '“Despite” + danh từ/V-ing (không đi với mệnh đề).', { key: 'Despite' }),
        I('butstill', 'It isn’t perfect, but it still works for most people.', 'Nó không hoàn hảo nhưng vẫn hiệu quả với phần lớn mọi người.', 'i33_butstill', '“Still” nhấn mạnh sự tương phản.', { key: 'still' })
      ],
      [
        D([
          ['Sara', 'Let me summarise. Although online classes are cheaper, they can be less personal.', 'Để mình tóm tắt. Mặc dù lớp trực tuyến rẻ hơn, chúng có thể ít cá nhân hơn.'],
          ['Anna', 'Is that all?', 'Chỉ vậy thôi sao?'],
          ['Sara', 'No. On the one hand, it saves time. On the other hand, it can feel lonely.', 'Không. Một mặt, nó tiết kiệm thời gian. Mặt khác, nó có thể gây cảm giác cô đơn.'],
          ['Tom', 'However, many learners say they stay more motivated online.', 'Tuy nhiên, nhiều người học nói họ giữ động lực hơn khi học online.'],
          ['Sara', 'True. Some people prefer groups, whereas others like studying alone.', 'Đúng. Có người thích học nhóm, trong khi người khác thích học một mình.'],
          ['Anna', 'So it isn’t perfect, but it still works for most people.', 'Vậy là nó không hoàn hảo nhưng vẫn hiệu quả với phần lớn mọi người.']
        ], G('Ưu điểm nào của lớp trực tuyến được nhắc?', 'Rẻ hơn và tiết kiệm thời gian', ['Giáo viên giỏi hơn', 'Nhiều bạn hơn'], 'Sara nói “cheaper” và “it saves time”.')),
        PH(['although', 'however', 'ontheother', 'whereas', 'despite', 'butstill']),
        Q('Chọn câu đúng.', 'Despite the cost, many people choose to study abroad.', [['Despite the cost is high, many people choose to study abroad.', '“Despite” đi với danh từ, không đi với mệnh đề.'], ['Despite of the cost, many people choose to study abroad.', 'Không có “of” sau despite.']], 'Despite + danh từ.'),
        F('___ online classes are cheaper, they can be less personal.', 'Although', ['Despite', 'Because'], '“Although” + mệnh đề.'),
        M([['một mặt', 'on the one hand'], ['mặt khác', 'on the other hand'], ['trong khi (đối chiếu)', 'whereas'], ['tuy nhiên', 'however']], 'Nối từ nối với nghĩa.'),
        Q('Nghe và chọn: điều gì tiết kiệm thời gian?', 'Học trực tuyến', ['Học trực tiếp', 'Học nhóm'], 'Sara nói “it saves time” khi nói về lớp trực tuyến.', { listen: 'On the one hand, it saves time. On the other hand, it can feel lonely.' }),
        O('Sắp xếp: “Mặc dù chi phí, nhiều người vẫn chọn đi du học.”', 'Despite the cost, many people choose to study abroad.'),
        P('Viết 3 câu nêu hai mặt của một vấn đề (làm việc từ xa, mạng xã hội, mua sắm online…): dùng although, however và on the other hand (hoặc whereas).', [[/\balthough\b/i, 'Dùng although.'], [/\bhowever\b/i, 'Dùng however.'], [/\b(on the other hand|whereas|while|despite)\b/i, 'Dùng on the other hand / whereas.']], 'Although working from home is flexible, it can be lonely. However, many people feel more productive at home. On the other hand, some miss the office.', 'Although/However/On the other hand cho các ý đối lập.', { minSentences: 3, uses: ['although', 'however'] })
      ]),

    L('3.3.5', 'Ví dụ và bảo vệ ý kiến', 'Tôi có thể đưa ví dụ để bảo vệ ý kiến và trả lời khi bị phản biện.', 'c33a',
      'Anna đóng vai người phản biện. Lan bảo vệ ý kiến bằng ví dụ cụ thể và trả lời bình tĩnh khi bị hỏi khó.',
      [
        I('forexample', 'For example, last month I practised with Ben for an hour.', 'Chẳng hạn, tháng trước mình luyện với Ben một tiếng.', 'i33_forexample', '“For example” + ví dụ cụ thể làm lập luận thuyết phục hơn.', { key: 'For example', sit: 'Bạn muốn đưa một ví dụ cụ thể.' }),
        I('suchas', 'Activities such as role-plays really help.', 'Các hoạt động như đóng vai thật sự có ích.', 'i33_suchas', '“Such as” + ví dụ. Không dùng cuối câu một mình.', { key: 'such as' }),
        I('evidence', 'Research suggests that speaking practice improves confidence.', 'Nghiên cứu cho thấy luyện nói làm tăng sự tự tin.', 'i33_evidence', '“Research suggests” = nghiên cứu cho thấy.', { key: 'suggests' }),
        I('thatsnotalways', 'That’s not always true, though.', 'Nhưng điều đó không phải lúc nào cũng đúng.', 'i33_thatsnotalways', '“Though” cuối câu làm ý phản biện nhẹ nhàng.', { key: 'though' }),
        I('whatmakesyou', 'What makes you say that?', 'Điều gì khiến bạn nói vậy?', 'i33_whatmakesyou', 'Hỏi lý do/bằng chứng một cách thân thiện.', { key: 'What makes you', sit: 'Bạn muốn hỏi lý do một người đưa ra ý kiến.' }),
        I('goodquestion', 'That’s a fair question. I don’t have exact figures, but my experience is…', 'Đó là câu hỏi hợp lý. Mình không có số liệu chính xác, nhưng kinh nghiệm của mình là…', 'i33_goodquestion', 'Thừa nhận giới hạn rồi quay lại điều bạn biết.', { key: 'fair question', sit: 'Bạn bị hỏi số liệu và bạn không có số chính xác.' })
      ],
      [
        D([
          ['Anna', 'You said face-to-face classes are better. What makes you say that?', 'Bạn nói lớp trực tiếp tốt hơn. Điều gì khiến bạn nói vậy?'],
          ['Lan', 'Well, speaking needs practice with real people. For example, last month I practised with Ben for an hour and I felt more confident.', 'Vì nói cần luyện với người thật. Chẳng hạn, tháng trước mình luyện với Ben một tiếng và thấy tự tin hơn.'],
          ['Anna', 'But that’s only your experience. Do you have any evidence?', 'Nhưng đó chỉ là kinh nghiệm của bạn. Bạn có bằng chứng nào không?'],
          ['Lan', 'That’s a fair question. I don’t have exact figures, but research suggests that speaking practice improves confidence.', 'Câu hỏi hợp lý. Mình không có số liệu chính xác, nhưng nghiên cứu cho thấy luyện nói làm tăng sự tự tin.'],
          ['Anna', 'Activities such as video calls can do that too.', 'Các hoạt động như gọi video cũng làm được điều đó.'],
          ['Lan', 'That’s not always true, though. It depends on the group.', 'Nhưng điều đó không phải lúc nào cũng đúng. Còn tùy nhóm.']
        ], G('Lan trả lời thế nào khi không có số liệu chính xác?', 'Thừa nhận rồi nêu kinh nghiệm và nghiên cứu', ['Bịa số liệu', 'Từ chối trả lời'], 'Lan nói “That’s a fair question. I don’t have exact figures, but…”.')),
        PH(['forexample', 'suchas', 'evidence', 'thatsnotalways', 'whatmakesyou', 'goodquestion']),
        Q('Bạn không có số liệu chính xác khi bị hỏi. Cách trả lời tốt nhất?', 'That’s a fair question. I don’t have exact figures, but my experience is…', [['I know everything about this.', 'Không trung thực và dễ bị bắt lỗi.'], ['I don’t know.', 'Cụt; nên nói điều bạn biết.']], 'Thừa nhận giới hạn và nêu điều bạn biết.'),
        F('Activities ___ as role-plays really help.', 'such', ['like as', 'for'], '“Such as” + ví dụ.'),
        Q('Nghe và chọn ví dụ Lan đưa ra.', 'Luyện với Ben một tiếng', ['Xem phim', 'Đọc sách'], 'Lan nói “I practised with Ben for an hour”.', { listen: 'For example, last month I practised with Ben for an hour and I felt more confident.' }),
        OD('Sắp xếp thành đoạn bảo vệ ý kiến.', [['Anna', 'What makes you say that?'], ['Lan', 'Speaking needs practice with real people.'], ['Lan', 'For example, I practised with Ben for an hour.'], ['Anna', 'I see.']], 'Hỏi lý do → trả lời → ví dụ.'),
        O('Sắp xếp: “Nhưng điều đó không phải lúc nào cũng đúng.”', 'That’s not always true, though.'),
        P('Viết 4 câu bảo vệ một ý kiến của bạn: nêu ý kiến, lý do, ví dụ và phản hồi nhẹ nhàng một phản biện.', [[/\b(i think|in my (view|opinion)|personally)\b/i, 'Nêu ý kiến: I think… / In my view…'], [/\bbecause\b|\bso\b/i, 'Nêu lý do: because…'], [/\b(for example|for instance|such as)\b/i, 'Đưa ví dụ: For example…'], [/\b(though|however|that['’]?s a (good|fair) point|that['’]?s not always)\b/i, 'Phản hồi phản biện: That’s a good point, but…']], 'I think working from home is better because I save time. For example, I don’t spend an hour travelling. That’s a good point about loneliness, but I meet friends after work.', 'Ý kiến → lý do → ví dụ → phản hồi.', { minSentences: 3, uses: ['forexample', 'goodquestion'] })
      ])
  ],
  task: T({
    title: 'Thảo luận một chủ đề và bảo vệ ý kiến bằng ví dụ',
    goal: 'Nêu ý kiến, đồng ý/không đồng ý lịch sự và bảo vệ ý kiến bằng lý do và ví dụ.',
    scene: 'c33b',
    profile: ['Chủ đề: học trực tiếp hay trực tuyến', 'Ý kiến của bạn: trực tiếp tốt hơn cho kỹ năng nói', 'Lý do: luyện với người thật, tự tin hơn', 'Ví dụ: tháng trước luyện với Ben một tiếng', 'Thừa nhận: trực tuyến linh hoạt hơn'],
    setup: 'Tom đang thảo luận với bạn và có ý kiến khác. Hãy dùng thẻ thông tin để trả lời.',
    turns: [
      { npc: 'What do you think about moving all classes online?', vi: 'Tom hỏi ý kiến của bạn.', opts: [ok('In my view, face-to-face classes are better for speaking.', 'Nêu ý kiến rõ ràng, đúng thẻ.'), mid('Online no good.', 'Hiểu được nhưng quá cộc.'), bad('I think online classes are always better.', 'Thẻ ghi bạn thấy trực tiếp tốt hơn cho kỹ năng nói.')] },
      { npc: 'Really? Why do you say that?', vi: 'Tom hỏi lý do.', opts: [ok('Because speaking needs practice with real people, and I feel more confident.', 'Nêu lý do đúng thẻ.'), mid('Because good.', 'Chưa cụ thể.'), bad('Because it’s cheaper.', 'Thẻ không nói lý do rẻ hơn.')] },
      { npc: 'Can you give me an example?', vi: 'Tom xin ví dụ.', opts: [ok('For example, last month I practised with Ben for an hour, and it really helped.', 'Ví dụ cụ thể, đúng thẻ.'), mid('Ben.', 'Nên nói trọn câu.'), bad('For example, I never speak English.', 'Mâu thuẫn với thẻ.')] },
      { npc: 'But online classes are more flexible.', vi: 'Tom nêu ý ngược lại.', opts: [ok('That’s a good point. Online classes are more flexible, but I still think speaking needs face-to-face practice.', 'Công nhận và vẫn giữ ý kiến.'), mid('No.', 'Quá cộc.'), bad('You’re wrong.', 'Gay gắt, dễ làm cuộc thảo luận căng thẳng.')] },
      { npc: 'OK. Maybe a mix of both is best?', vi: 'Tom đề xuất kết hợp.', opts: [ok('I agree. A mix of both could work, as long as we keep some speaking sessions in person.', 'Đồng ý có điều kiện.'), mid('OK.', 'Ổn nhưng chưa nêu điều kiện.'), bad('Never.', 'Quá cứng nhắc.')] }
    ],
    produce: P('Viết 4–5 câu bảo vệ một ý kiến của bạn về một chủ đề quen thuộc: nêu ý kiến, lý do, ví dụ, thừa nhận điểm ngược lại.',
      [[/\b(i think|in my (view|opinion)|personally)\b/i, 'Nêu ý kiến: I think… / In my view…'], [/\bbecause\b|\bso\b|\bsince\b/i, 'Nêu lý do: because…'], [/\b(for example|for instance|such as)\b/i, 'Đưa ví dụ: For example…'], [/\b(although|however|on the other hand|that['’]?s a good point|i agree that)\b/i, 'Thừa nhận điểm ngược lại: Although… / However…']],
      'In my view, face-to-face classes are better for speaking because you practise with real people. For example, last month I practised with Ben for an hour. Although online classes are more flexible, I still prefer meeting in person.', 'Ý kiến → lý do → ví dụ → nhượng bộ.', { minSentences: 3 }),
    can: ['Tôi nêu được ý kiến rõ ràng và lịch sự.', 'Tôi đồng ý, không đồng ý và đồng ý một phần tôn trọng.', 'Tôi giải thích được lý do và kết quả.', 'Tôi nêu được hai mặt của vấn đề.', 'Tôi bảo vệ được ý kiến bằng ví dụ và trả lời phản biện.']
  })
};
