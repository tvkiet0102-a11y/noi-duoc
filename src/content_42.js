/* B2: 4.4 Kể chuyện và sắc thái · 4.5 Tình huống giả định và quyết định · 4.6 Viết và trình bày chuyên nghiệp */
CONTENT['4.4'] = {
  story: 'Trong buổi giao lưu cuối năm, mỗi người kể một câu chuyện có điểm nhấn. Lan muốn kể tự nhiên như người bản ngữ: đúng thì, có cảm xúc, có vài cụm động từ và thành ngữ quen thuộc.',
  lessons: [
    L('4.4.1', 'Kể giai thoại có điểm nhấn', 'Tôi có thể kể một câu chuyện có bối cảnh, diễn biến và bước ngoặt bằng các thì kể chuyện.', 'c44a',
      'Tom kể về lần anh suýt lỡ chuyến bay. Chú ý cách anh trộn quá khứ đơn, quá khứ tiếp diễn và quá khứ hoàn thành để chuyện có chiều sâu.',
      [
        I('hadalready', 'By the time I got to the airport, the check-in had already closed.', 'Lúc tôi đến sân bay thì quầy làm thủ tục đã đóng.', 'i44_hadalready', 'Quá khứ hoàn thành (had closed) cho việc xảy ra trước một mốc quá khứ.', { key: 'had already', sit: 'Bạn kể: lúc đến sân bay thì quầy đã đóng.' }),
        I('wasrunning', 'I was running through the terminal when I realised I’d left my passport at home.', 'Tôi đang chạy qua nhà ga thì nhận ra mình để quên hộ chiếu ở nhà.', 'i44_wasrunning', 'Việc đang diễn ra + việc xen vào + việc xảy ra trước đó.', { key: 'realised' }),
        I('turnedout', 'As it turned out, the flight had been delayed.', 'Hóa ra chuyến bay đã bị hoãn.', 'i44_turnedout', '“As it turned out” = hóa ra.', { key: 'turned out', sit: 'Bạn kể điểm bất ngờ: hóa ra chuyến bay bị hoãn.' }),
        I('theirony', 'The funny thing was that I’d been worrying for nothing.', 'Điều buồn cười là mình đã lo lắng vô ích.', 'i44_theirony', '“Had been + V-ing” = đã đang… (nhấn quá trình).', { key: 'for nothing' }),
        I('longstory', 'To cut a long story short, I made it with ten minutes to spare.', 'Nói ngắn gọn, mình kịp với mười phút dư.', 'i44_longstory', '“To cut a long story short” = nói ngắn gọn.', { key: 'cut a long story short' }),
        I('lookingback', 'Looking back, it was one of the most stressful mornings of my life.', 'Nhìn lại, đó là một trong những buổi sáng căng thẳng nhất đời mình.', 'i44_lookingback', '“Looking back” = nhìn lại.', { key: 'Looking back' })
      ],
      [
        D([
          ['Tom', 'Let me tell you about the morning I almost missed my flight.', 'Để mình kể về buổi sáng mình suýt lỡ chuyến bay.'],
          ['Tom', 'By the time I got to the airport, the check-in had already closed.', 'Lúc mình đến sân bay thì quầy làm thủ tục đã đóng.'],
          ['Lan', 'Oh no! What did you do?', 'Ôi không! Bạn làm gì?'],
          ['Tom', 'I was running through the terminal when I realised I’d left my passport at home.', 'Mình đang chạy qua nhà ga thì nhận ra mình để quên hộ chiếu ở nhà.'],
          ['Lan', 'What? So how did you get on the plane?', 'Gì cơ? Vậy sao bạn lên được máy bay?'],
          ['Tom', 'As it turned out, the flight had been delayed. A friend brought my passport, and I made it with ten minutes to spare.', 'Hóa ra chuyến bay đã bị hoãn. Một người bạn mang hộ chiếu tới và mình kịp với mười phút dư.']
        ], G('Vì sao Tom lên được máy bay?', 'Chuyến bay bị hoãn và bạn mang hộ chiếu tới', ['Tom mua vé khác', 'Hãng bay chờ Tom'], 'Tom nói “the flight had been delayed. A friend brought my passport”.')),
        PH(['hadalready', 'wasrunning', 'turnedout', 'theirony', 'longstory', 'lookingback']),
        Q('Việc nào xảy ra trước trong câu: “By the time I got there, the check-in had closed.”?', 'Quầy làm thủ tục đóng', ['Tom đến sân bay', 'Cả hai cùng lúc'], 'Quá khứ hoàn thành (had closed) xảy ra trước mốc “got there”.'),
        F('By the time I got there, the check-in had ___ closed.', 'already', ['yet', 'still'], '“Had already + V3”.'),
        M([['việc xảy ra trước', 'past perfect (had + V3)'], ['việc đang diễn ra', 'past continuous (was + V-ing)'], ['việc xen vào', 'past simple'], ['hóa ra', 'as it turned out']], 'Nối công cụ kể chuyện với chức năng.'),
        Q('Nghe và chọn: Tom kịp chuyến bay thế nào?', 'Kịp với mười phút dư', ['Bị lỡ', 'Kịp sát giờ'], 'Tom nói “with ten minutes to spare”.', { listen: 'I made it with ten minutes to spare.' }),
        O('Sắp xếp: “Hóa ra chuyến bay đã bị hoãn.”', 'As it turned out, the flight had been delayed.'),
        P('Viết 4 câu kể một lần bạn suýt lỡ việc gì đó (có thể tưởng tượng), dùng ít nhất một câu quá khứ hoàn thành và “as it turned out”.', [[/\bhad\s+(already\s+)?\w+(ed|en|ne|wn|ht|ut|t)\b|\bhad been\b/i, 'Dùng quá khứ hoàn thành: had closed / had left.'], [/\bas it turned out\b|\bit turned out\b/i, 'Dùng as it turned out.'], [/\b(was|were)\s+\w+ing\b/i, 'Thêm quá khứ tiếp diễn: I was running…'], [/\b(by the time|when|while)\b/i, 'Dùng by the time / when / while.']], 'By the time I got to the station, the train had left. I was walking home when I met a friend. As it turned out, he had a car. To cut a long story short, I got home safely.', 'Kể bằng nhiều thì: đơn – tiếp diễn – hoàn thành.', { minSentences: 4, uses: ['hadalready', 'turnedout'] })
      ]),

    L('4.4.2', 'Truyền đạt cảm xúc', 'Tôi có thể diễn tả cảm xúc đa dạng hơn “happy/sad”.', 'c44b',
      'Sara kể về lần cô nhận tin trúng tuyển. Cô dùng nhiều từ cảm xúc phong phú, kể cả cảm xúc lẫn lộn.',
      [
        I('overthemoon', 'I was over the moon when I got the news.', 'Mình vui sướng tột độ khi nhận tin.', 'i44_overthemoon', '“Over the moon” = vui sướng.', { key: 'over the moon', sit: 'Bạn nói mình vui sướng khi nhận tin.' }),
        I('mortified', 'I was absolutely mortified when I realised everyone had seen it.', 'Mình xấu hổ vô cùng khi nhận ra mọi người đã thấy.', 'i44_mortified', '“Mortified” = xấu hổ cực độ.', { key: 'mortified' }),
        I('mixed', 'I had mixed feelings: excited, but also a bit anxious.', 'Mình có cảm xúc lẫn lộn: háo hức nhưng cũng hơi lo.', 'i44_mixed', '“Mixed feelings” = cảm xúc lẫn lộn.', { key: 'mixed feelings', sit: 'Bạn vừa háo hức vừa lo.' }),
        I('gutted', 'I was gutted when we lost the match.', 'Mình rất thất vọng khi thua trận.', 'i44_gutted', '“Gutted” (Anh, thân mật) = rất thất vọng.', { key: 'gutted' }),
        I('relieved', 'It was such a relief to finally get it over with.', 'Thật nhẹ nhõm khi cuối cùng cũng xong việc đó.', 'i44_relieved', '“Such a relief” = nhẹ nhõm.', { key: 'relief', sit: 'Bạn thấy nhẹ nhõm vì xong việc.' }),
        I('shocked', 'I was taken aback by how kind everyone was.', 'Mình ngạc nhiên trước sự tử tế của mọi người.', 'i44_shocked', '“Taken aback” = bất ngờ.', { key: 'taken aback' })
      ],
      [
        D([
          ['Lan', 'Sara, how did you feel when you got the news?', 'Sara, bạn cảm thấy thế nào khi nhận tin?'],
          ['Sara', 'I was over the moon! But I also had mixed feelings: excited, but a bit anxious about moving.', 'Mình vui sướng! Nhưng cũng cảm xúc lẫn lộn: háo hức nhưng hơi lo chuyện chuyển chỗ ở.'],
          ['Lan', 'That’s understandable.', 'Dễ hiểu thôi.'],
          ['Sara', 'The week before, I’d been gutted after a failed interview, so the news was such a relief.', 'Tuần trước đó mình đã rất thất vọng vì một buổi phỏng vấn trượt, nên tin này thật nhẹ nhõm.'],
          ['Lan', 'And how did your family react?', 'Còn gia đình bạn phản ứng thế nào?'],
          ['Sara', 'I was taken aback by how proud they were. My dad even cried.', 'Mình bất ngờ vì họ tự hào đến thế. Bố mình còn khóc.']
        ], G('Sara cảm thấy gì khi nhận tin?', 'Vui sướng nhưng hơi lo', ['Buồn và thất vọng', 'Tức giận'], 'Sara nói “over the moon… mixed feelings”.')),
        PH(['overthemoon', 'mortified', 'mixed', 'gutted', 'relieved', 'shocked']),
        M([['vui sướng', 'over the moon'], ['xấu hổ cực độ', 'mortified'], ['rất thất vọng', 'gutted'], ['bất ngờ', 'taken aback']], 'Nối từ cảm xúc với nghĩa.'),
        Q('Bạn vừa vui vừa lo. Câu nào hợp?', 'I had mixed feelings: excited, but also a bit anxious.', [['I was happy.', 'Chưa đủ chính xác.'], ['I had no feelings.', 'Không phù hợp.']], 'Mixed feelings = cảm xúc lẫn lộn.'),
        F('I was ___ aback by how proud they were. (bất ngờ)', 'taken', ['took', 'taking'], '“Be taken aback” = bất ngờ.'),
        Q('Nghe và chọn phản ứng của bố Sara.', 'Khóc', ['Cười', 'Im lặng'], 'Sara nói “My dad even cried”.', { listen: 'I was taken aback by how proud they were. My dad even cried.' }),
        O('Sắp xếp: “Thật nhẹ nhõm khi cuối cùng cũng xong việc đó.”', 'It was such a relief to finally get it over with.'),
        P('Viết 4 câu kể về một khoảnh khắc có cảm xúc rõ ràng (có thể tưởng tượng), dùng ít nhất ba từ cảm xúc phong phú.', [[/\b(over the moon|thrilled|delighted|mortified|gutted|relieved|anxious|taken aback|overwhelmed|embarrassed|devastated|ecstatic)\b/i, 'Dùng từ cảm xúc phong phú.'], [/\b(mixed feelings|a bit|slightly|partly)\b/i, 'Thêm sắc thái: mixed feelings / a bit…'], [/\b(when|after|once)\b/i, 'Nêu thời điểm: when I got the news.'], [/\b(relief|such a|it was)\b/i, 'Nêu cảm nhận cuối: It was such a relief.']], 'I was over the moon when I passed. I had mixed feelings, though: a bit anxious about the future. It was such a relief to finish. My friends were thrilled.', 'Dùng từ cảm xúc cụ thể thay vì chỉ happy/sad.', { minSentences: 4, uses: ['overthemoon', 'mixed'] })
      ]),

    L('4.4.3', 'Phrasal verbs trong ngữ cảnh', 'Tôi có thể hiểu và dùng các phrasal verb thông dụng khi kể chuyện.', 'c44a',
      'Ben kể về lần tìm việc: anh dùng nhiều phrasal verb tự nhiên. Học qua ngữ cảnh dễ nhớ hơn học thuộc danh sách.',
      [
        I('comeacross', 'I came across an ad for a job in a local café.', 'Mình tình cờ thấy một quảng cáo tuyển việc ở một quán cà phê.', 'i44_comeacross', '“Come across” = tình cờ gặp/thấy.', { key: 'came across', sit: 'Bạn tình cờ thấy một quảng cáo tuyển việc.' }),
        I('turnout', 'It turned out to be exactly what I was looking for.', 'Hóa ra đó đúng là thứ mình đang tìm.', 'i44_turnout', '“Turn out to be” = hóa ra là.', { key: 'turned out' }),
        I('endedup', 'I ended up working there for two years.', 'Rốt cuộc mình làm ở đó hai năm.', 'i44_endedup', '“End up + V-ing” = rốt cuộc.', { key: 'ended up', sit: 'Bạn nói rốt cuộc mình làm ở đó hai năm.' }),
        I('putoff', 'I kept putting off the interview because I was nervous.', 'Mình cứ trì hoãn buổi phỏng vấn vì lo lắng.', 'i44_putoff', '“Put off” = trì hoãn.', { key: 'putting off' }),
        I('giveup', 'I almost gave up, but my friend talked me into trying again.', 'Mình suýt bỏ cuộc, nhưng bạn thuyết phục mình thử lại.', 'i44_giveup', '“Give up” = bỏ cuộc. “Talk someone into” = thuyết phục.', { key: 'gave up', sit: 'Bạn suýt bỏ cuộc nhưng được bạn thuyết phục thử lại.' }),
        I('getalong', 'I got along well with everyone from the start.', 'Mình hòa hợp với mọi người ngay từ đầu.', 'i44_getalong', '“Get along with” = hòa hợp.', { key: 'got along' })
      ],
      [
        D([
          ['Ben', 'I’ll tell you how I got my first job. I came across an ad for a job in a local café.', 'Mình kể bạn nghe mình có việc đầu tiên thế nào. Mình tình cờ thấy quảng cáo tuyển việc ở một quán cà phê.'],
          ['Lan', 'And did you apply right away?', 'Và bạn nộp đơn ngay chứ?'],
          ['Ben', 'No, I kept putting it off because I was nervous. I almost gave up.', 'Không, mình cứ trì hoãn vì lo lắng. Mình suýt bỏ cuộc.'],
          ['Lan', 'What changed?', 'Cái gì thay đổi?'],
          ['Ben', 'My friend talked me into trying again. It turned out to be exactly what I was looking for.', 'Bạn mình thuyết phục thử lại. Hóa ra đó đúng là thứ mình đang tìm.'],
          ['Lan', 'And how was it?', 'Và thế nào?'],
          ['Ben', 'I got along well with everyone, and I ended up working there for two years.', 'Mình hòa hợp với mọi người và rốt cuộc làm ở đó hai năm.']
        ], G('Ben làm ở quán cà phê bao lâu?', 'Hai năm', ['Hai tháng', 'Hai tuần'], 'Ben nói “ended up working there for two years”.')),
        PH(['comeacross', 'turnout', 'endedup', 'putoff', 'giveup', 'getalong']),
        M([['tình cờ thấy', 'come across'], ['trì hoãn', 'put off'], ['rốt cuộc', 'end up'], ['hòa hợp', 'get along']], 'Nối phrasal verb với nghĩa.'),
        F('I kept ___ off the interview because I was nervous. (put)', 'putting', ['put', 'puts'], 'Keep + V-ing: keep putting off.'),
        Q('Bạn tình cờ thấy một bài viết thú vị. Câu nào hợp?', 'I came across an interesting article.', [['I came to an interesting article.', 'Cụm cố định là “come across”.'], ['I met an interesting article.', 'Không dùng “meet” với bài viết.']], 'Come across = tình cờ gặp/thấy.'),
        Q('Nghe và chọn: Ben đã trì hoãn việc gì?', 'Buổi phỏng vấn', ['Chuyến đi', 'Ngày làm'], 'Ben nói “I kept putting it off” khi nói về việc nộp đơn.', { listen: 'I kept putting it off because I was nervous.' }),
        O('Sắp xếp: “Mình hòa hợp với mọi người ngay từ đầu.”', 'I got along well with everyone from the start.'),
        P('Viết 4 câu kể về một lần bạn thử việc mới, dùng ít nhất ba phrasal verb: come across, put off, give up, end up, turn out, get along.', [[/\b(came across|come across|coming across)\b/i, 'Dùng come across.'], [/\b(put off|putting off|put it off)\b|\b(gave up|give up|giving up)\b/i, 'Dùng put off / give up.'], [/\b(ended up|end up|turned out|turn out)\b/i, 'Dùng end up / turn out.'], [/\b(got along|get along|get on)\b/i, 'Dùng get along.']], 'I came across a course online. I kept putting it off, but I didn’t give up. It turned out to be great. I got along well with my classmates.', 'Học phrasal verb qua câu chuyện của chính bạn.', { minSentences: 4, uses: ['comeacross', 'endedup'] })
      ]),

    L('4.4.4', 'Thành ngữ thông dụng', 'Tôi có thể hiểu và dùng một vài thành ngữ phổ biến mà không lạm dụng.', 'c44b',
      'Anna dùng một vài thành ngữ khi kể chuyện. Một thành ngữ đúng chỗ làm lời nói sinh động, nhưng quá nhiều sẽ nghe gượng.',
      [
        I('pieceofcake', 'The exam was a piece of cake.', 'Bài thi dễ như ăn bánh.', 'i44_pieceofcake', '“A piece of cake” = rất dễ.', { key: 'piece of cake', sit: 'Bạn nói bài thi rất dễ.' }),
        I('underweather', 'I’m a bit under the weather today.', 'Hôm nay mình hơi không khỏe.', 'i44_underweather', '“Under the weather” = không khỏe.', { key: 'under the weather' }),
        I('breaktheice', 'He told a joke to break the ice.', 'Anh ấy kể một câu đùa để phá vỡ không khí ngượng ngùng.', 'i44_breaktheice', '“Break the ice” = phá băng.', { key: 'break the ice', sit: 'Bạn muốn nói một câu đùa để làm không khí thoải mái.' }),
        I('onceinabluemoon', 'We only meet once in a blue moon.', 'Chúng mình hiếm khi gặp nhau.', 'i44_onceinabluemoon', '“Once in a blue moon” = rất hiếm.', { key: 'blue moon' }),
        I('hitthenail', 'You hit the nail on the head.', 'Bạn nói trúng phóc.', 'i44_hitthenail', '“Hit the nail on the head” = nói trúng vấn đề.', { key: 'hit the nail' }),
        I('cutcorners', 'We can’t afford to cut corners on safety.', 'Chúng ta không thể làm ẩu về an toàn.', 'i44_cutcorners', '“Cut corners” = làm tắt, làm ẩu.', { key: 'cut corners', sit: 'Bạn nói không thể làm ẩu về an toàn.' })
      ],
      [
        D([
          ['Anna', 'How was your exam?', 'Bài thi của bạn thế nào?'],
          ['Lan', 'A piece of cake, honestly. I’d prepared a lot.', 'Dễ như ăn bánh, thật đấy. Mình đã chuẩn bị nhiều.'],
          ['Anna', 'That’s great. I’m a bit under the weather today, so I’m taking it easy.', 'Hay quá. Hôm nay mình hơi không khỏe nên nghỉ ngơi.'],
          ['Lan', 'Sorry to hear that. We only meet once in a blue moon, and now you’re ill!', 'Tiếc quá. Chúng mình hiếm khi gặp mà giờ bạn lại ốm!'],
          ['Anna', 'I know! Anyway, at the party Tom told a joke to break the ice.', 'Mình biết! Nhưng ở bữa tiệc Tom kể câu đùa để phá băng.'],
          ['Lan', 'He’s good at that. You really hit the nail on the head.', 'Anh ấy giỏi việc đó. Bạn nói trúng phóc.']
        ], G('Vì sao Anna nghỉ ngơi hôm nay?', 'Cô ấy không khỏe', ['Cô ấy bận', 'Cô ấy thi'], 'Anna nói “I’m a bit under the weather”.')),
        PH(['pieceofcake', 'underweather', 'breaktheice', 'onceinabluemoon', 'hitthenail', 'cutcorners']),
        M([['rất dễ', 'a piece of cake'], ['không khỏe', 'under the weather'], ['rất hiếm', 'once in a blue moon'], ['nói trúng', 'hit the nail on the head']], 'Nối thành ngữ với nghĩa.'),
        Q('Thành ngữ nào nói “làm ẩu”?', 'cut corners', ['break the ice', 'a piece of cake'], '“Cut corners” = làm tắt, làm ẩu.'),
        F('He told a joke to ___ the ice.', 'break', ['crack', 'cut'], '“Break the ice” = phá băng.'),
        Q('Nghe và chọn: Lan nói bài thi thế nào?', 'Rất dễ', ['Rất khó', 'Bình thường'], 'Lan nói “A piece of cake”.', { listen: 'A piece of cake, honestly. I’d prepared a lot.' }),
        O('Sắp xếp: “Chúng ta không thể làm ẩu về an toàn.”', 'We can’t afford to cut corners on safety.'),
        P('Viết 3 câu dùng thành ngữ (đúng chỗ) để nói về một tình huống của bạn, ví dụ bài thi, sức khỏe, buổi gặp mặt.', [[/\b(piece of cake|under the weather|break the ice|blue moon|hit the nail|cut corners|in the same boat|call it a day|on the same page)\b/i, 'Dùng một thành ngữ.'], [/\b(it was|i['’]?m|we|he|she)\b/i, 'Đặt thành ngữ trong câu đầy đủ.'], [/\b(because|so|but|and)\b/i, 'Thêm lý do/nối để câu tự nhiên.']], 'The test was a piece of cake because I had practised. I’m a bit under the weather today, so I’ll rest. We only meet once in a blue moon.', 'Một thành ngữ đúng chỗ hơn nhiều thành ngữ gượng gạo.', { minSentences: 3, uses: ['pieceofcake', 'underweather'] })
      ]),

    L('4.4.5', 'Sắc thái và giọng điệu', 'Tôi có thể nhận ra và điều chỉnh giọng điệu trang trọng, thân mật, nói giảm và mỉa mai.', 'c44a',
      'Cùng một ý nhưng có nhiều cách nói. Lan học cách nhận ra giọng trang trọng, thân mật, nói giảm và mỉa mai trong hội thoại thật.',
      [
        I('formal', 'I would be grateful if you could confirm receipt.', 'Tôi sẽ rất biết ơn nếu bạn xác nhận đã nhận.', 'i44_formal', 'Trang trọng: would be grateful if…', { key: 'grateful', sit: 'Bạn viết trang trọng nhờ xác nhận.' }),
        I('casual', 'Just let me know you got it, OK?', 'Cho mình biết bạn nhận được nhé?', 'i44_casual', 'Thân mật: just let me know…', { key: 'just let me know' }),
        I('understatement', 'It wasn’t the best meeting I’ve ever had.', 'Đó không phải cuộc họp tốt nhất mình từng dự.', 'i44_understatement', 'Nói giảm: thực ra có thể rất tệ.', { key: 'wasn’t the best', sit: 'Bạn nói giảm rằng cuộc họp rất tệ.' }),
        I('sarcasm', 'Oh great, another meeting. Just what I needed.', 'Ồ tuyệt, lại một cuộc họp nữa. Đúng thứ mình cần.', 'i44_sarcasm', 'Mỉa mai: nói tích cực nhưng ý tiêu cực.', { key: 'Just what I needed' }),
        I('politely', 'With respect, I’m not sure that’s entirely accurate.', 'Xin phép, mình không chắc điều đó hoàn toàn chính xác.', 'i44_politely', '“With respect” mở đầu phản bác lịch sự.', { key: 'With respect' }),
        I('tone', 'It’s not what you said, it’s how you said it.', 'Không phải điều bạn nói mà là cách bạn nói.', 'i44_tone', 'Câu nói về giọng điệu.', { key: 'how you said it', sit: 'Bạn nói vấn đề nằm ở cách nói, không phải nội dung.' })
      ],
      [
        D([
          ['Anna', 'How was the meeting?', 'Cuộc họp thế nào?'],
          ['Lan', 'It wasn’t the best meeting I’ve ever had.', 'Đó không phải cuộc họp tốt nhất mình từng dự.'],
          ['Anna', 'That sounds like an understatement.', 'Nghe như nói giảm.'],
          ['Lan', 'It is. The boss said, “Oh great, another delay. Just what we needed.”', 'Đúng. Sếp nói: “Ồ tuyệt, lại trễ nữa. Đúng thứ chúng ta cần.”'],
          ['Anna', 'He was being sarcastic?', 'Anh ấy mỉa mai à?'],
          ['Lan', 'Yes. It’s not what he said, it’s how he said it.', 'Đúng. Không phải điều anh ấy nói mà là cách anh ấy nói.']
        ], G('Ông sếp thực sự nghĩ gì về việc trễ?', 'Rất không hài lòng', ['Rất hài lòng', 'Không quan tâm'], '“Oh great… Just what we needed” là mỉa mai.')),
        PH(['formal', 'casual', 'understatement', 'sarcasm', 'politely', 'tone']),
        Q('“Oh great, another delay. Just what we needed.” nghĩa thật là gì?', 'Không hài lòng', ['Rất vui', 'Không quan tâm'], 'Mỉa mai: nói khen nhưng ý chê.'),
        M([['trang trọng', 'I would be grateful if…'], ['thân mật', 'Just let me know, OK?'], ['nói giảm', 'It wasn’t the best…'], ['mỉa mai', 'Oh great, another meeting.']], 'Nối giọng điệu với ví dụ.'),
        Q('Bạn viết email cho khách hàng lần đầu. Chọn câu hợp nhất.', 'I would be grateful if you could confirm receipt.', ['Just let me know you got it, OK?', 'Tell me when you get it.'], 'Email trang trọng nên dùng would be grateful if.'),
        Q('Nghe và chọn thái độ của người nói.', 'Mỉa mai', ['Vui vẻ chân thành', 'Hờ hững'], 'Câu có “Oh great… Just what I needed” là mỉa mai.', { listen: 'Oh great, another meeting. Just what I needed.' }),
        O('Sắp xếp: “Không phải điều bạn nói mà là cách bạn nói.”', 'It’s not what you said, it’s how you said it.'),
        P('Viết 3 câu: cùng một yêu cầu (xác nhận đã nhận file) ở ba giọng điệu: trang trọng, thân mật và nói giảm một nhận xét về buổi họp.', [[/\b(would be grateful|i would appreciate|could you please|kindly)\b/i, 'Trang trọng: I would be grateful if…'], [/\b(just let me know|let me know|ok\?|thanks!)\b/i, 'Thân mật: Just let me know, OK?'], [/\b(wasn['’]?t (the )?best|not (exactly|the most)|could have been better|not great)\b/i, 'Nói giảm: It wasn’t the best…']], 'I would be grateful if you could confirm receipt. Just let me know you got it, OK? It wasn’t the best meeting I’ve had.', 'Cùng ý, khác giọng.', { minSentences: 3, uses: ['formal', 'casual'] })
      ])
  ],
  task: T({
    title: 'Kể chuyện có điểm nhấn và giải thích phản ứng',
    goal: 'Kể một câu chuyện có bối cảnh, bước ngoặt, cảm xúc và rút ra nhận xét.',
    scene: 'c44b',
    profile: ['Chuyện: lần suýt lỡ buổi phỏng vấn', 'Bối cảnh: tàu bị trễ, điện thoại hết pin', 'Bước ngoặt: gặp một người lạ cho mượn sạc', 'Kết quả: kịp phỏng vấn và được nhận', 'Cảm xúc: hoảng rồi nhẹ nhõm'],
    setup: 'Anna muốn nghe chuyện của bạn. Hãy chọn các câu kể tự nhiên nhất theo thẻ.',
    turns: [
      { npc: 'Do you have a good story to tell?', vi: 'Anna mời bạn kể.', opts: [ok('Actually, yes. Let me tell you about the morning I almost missed my job interview.', 'Mở đầu tự nhiên, hứa hẹn câu chuyện.'), mid('Yes. Interview.', 'Quá ngắn.'), bad('No, nothing ever happens to me.', 'Không phù hợp với thẻ.')] },
      { npc: 'Oh? What happened?', vi: 'Anna hỏi chuyện gì xảy ra.', opts: [ok('By the time I got to the station, my train had already been delayed, and my phone had run out of battery.', 'Dùng quá khứ hoàn thành đúng chỗ.'), mid('Train late. Phone dead.', 'Hiểu được nhưng thiếu thì kể chuyện.'), bad('The train will be delayed and my phone is dead.', 'Chuyện đã qua, cần quá khứ.')] },
      { npc: 'How did you feel?', vi: 'Anna hỏi cảm xúc.', opts: [ok('I panicked at first, but I was so relieved when a stranger lent me a charger.', 'Từ cảm xúc phong phú và đúng thẻ.'), mid('I was sad.', 'Chưa đúng cảm xúc hoảng/nhẹ nhõm.'), bad('I was over the moon the whole time.', 'Thẻ ghi bạn hoảng rồi mới nhẹ nhõm.')] },
      { npc: 'And did you make it?', vi: 'Anna hỏi kết quả.', opts: [ok('As it turned out, I got there with ten minutes to spare, and I ended up getting the job.', 'Kết cục bất ngờ, dùng as it turned out.'), mid('Yes, I made it.', 'Đúng nhưng thiếu điểm nhấn.'), bad('No, I missed it and gave up.', 'Thẻ ghi bạn kịp và được nhận.')] },
      { npc: 'Wow, that was a close call!', vi: 'Anna nhận xét.', opts: [ok('It really was. Looking back, it was one of the most stressful mornings of my life, but it all worked out.', 'Nhận xét nhìn lại, tự nhiên.'), mid('Yes.', 'Đúng nhưng ngắn.'), bad('It was a piece of cake.', 'Không khớp cảm xúc căng thẳng trong chuyện.')] }
    ],
    produce: P('Viết đoạn kể 5–6 câu về một lần bạn suýt gặp rắc rối: bối cảnh, chuyện xảy ra, cảm xúc, bước ngoặt và nhận xét nhìn lại.',
      [[/\bhad\s+(already\s+)?\w+(ed|en|ne|wn|ht|ut|t)\b|\bhad been\b/i, 'Dùng quá khứ hoàn thành.'], [/\b(was|were)\s+\w+ing\b/i, 'Dùng quá khứ tiếp diễn.'], [/\b(over the moon|relieved|anxious|panicked|mortified|thrilled|taken aback|gutted)\b/i, 'Dùng từ cảm xúc phong phú.'], [/\b(as it turned out|it turned out|ended up|came across)\b/i, 'Dùng as it turned out / end up…'], [/\b(looking back|in the end|to cut a long story short)\b/i, 'Kết bằng nhìn lại.']],
      'By the time I got to the station, my train had already left. I was waiting for the next one when I realised my phone had died. I was anxious at first. As it turned out, a stranger lent me a charger. I ended up arriving early. Looking back, it was a lucky day.', 'Bối cảnh → sự việc → cảm xúc → bước ngoặt → nhìn lại.', { minSentences: 5 }),
    can: ['Tôi kể được chuyện bằng quá khứ đơn, tiếp diễn và hoàn thành.', 'Tôi diễn tả được cảm xúc phong phú và cảm xúc lẫn lộn.', 'Tôi hiểu và dùng được phrasal verb thông dụng.', 'Tôi nhận biết và dùng được vài thành ngữ.', 'Tôi nhận ra được giọng điệu trang trọng, thân mật, mỉa mai.']
  })
};

CONTENT['4.5'] = {
  story: 'Nhóm của Lan đứng trước quyết định khó: chuyển văn phòng, giữ nguyên hay làm việc từ xa hoàn toàn. Họ phải đánh giá các phương án, dự đoán hệ quả và rút bài học từ quyết định trong quá khứ.',
  lessons: [
    L('4.5.1', 'Giả định hiện tại: If I were you…', 'Tôi có thể nói điều gì sẽ xảy ra trong một tình huống giả định và đưa lời khuyên.', 'c45a',
      'Tom hỏi Lan nên làm gì nếu được đề nghị một công việc ở nước ngoài. Lan dùng câu điều kiện loại 2 để nói về tình huống chưa có thật.',
      [
        I('ifIwereyou', 'If I were you, I’d take the job.', 'Nếu là bạn, mình sẽ nhận việc.', 'i45_ifIwereyou', 'If + quá khứ đơn (were), would + V. “If I were you” là cấu trúc khuyên.', { key: 'If I were you', sit: 'Bạn khuyên bạn mình nhận việc.' }),
        I('ifhadmore', 'If I had more time, I would learn another language.', 'Nếu có nhiều thời gian hơn, mình sẽ học thêm một ngôn ngữ.', 'i45_ifhadmore', 'Điều không có thật ở hiện tại.', { key: 'had more time' }),
        I('whatwouldyou', 'What would you do if you lost your job?', 'Bạn sẽ làm gì nếu mất việc?', 'i45_whatwouldyou', 'Câu hỏi giả định: What would you do if…?', { key: 'What would you do', sit: 'Bạn hỏi bạn mình sẽ làm gì nếu mất việc.' }),
        I('supposing', 'Suppose you got two offers, which would you choose?', 'Giả sử bạn nhận hai lời mời, bạn chọn cái nào?', 'i45_supposing', '“Suppose / Supposing” = giả sử.', { key: 'Suppose' }),
        I('iwouldntwork', 'I wouldn’t accept unless the salary were higher.', 'Mình sẽ không nhận trừ khi lương cao hơn.', 'i45_iwouldntwork', 'Unless + quá khứ đơn cho giả định.', { key: 'wouldn’t accept' }),
        I('wouldbeeasier', 'It would be easier if the office were closer.', 'Sẽ dễ hơn nếu văn phòng gần hơn.', 'i45_wouldbeeasier', '“Would be + tính từ” + if.', { key: 'would be easier', sit: 'Bạn nói nếu văn phòng gần hơn thì sẽ dễ hơn.' })
      ],
      [
        D([
          ['Tom', 'I’ve been offered a job abroad. What should I do?', 'Mình được mời làm việc ở nước ngoài. Mình nên làm gì?'],
          ['Lan', 'If I were you, I’d take the job. What would you do if you stayed here?', 'Nếu là bạn, mình sẽ nhận. Bạn sẽ làm gì nếu ở lại đây?'],
          ['Tom', 'I’d probably get bored. But I’d miss my family.', 'Chắc mình sẽ chán. Nhưng mình sẽ nhớ gia đình.'],
          ['Lan', 'Suppose you got two offers. Which would you choose?', 'Giả sử bạn nhận hai lời mời. Bạn chọn cái nào?'],
          ['Tom', 'I wouldn’t accept unless the salary were higher.', 'Mình sẽ không nhận trừ khi lương cao hơn.'],
          ['Lan', 'It would be easier if you knew the language.', 'Sẽ dễ hơn nếu bạn biết ngôn ngữ đó.']
        ], G('Lan khuyên Tom điều gì?', 'Nhận việc', ['Từ chối', 'Chờ thêm'], 'Lan nói “If I were you, I’d take the job.”')),
        PH(['ifIwereyou', 'ifhadmore', 'whatwouldyou', 'supposing', 'iwouldntwork', 'wouldbeeasier']),
        Q('Bạn muốn khuyên bạn mình. Câu nào đúng?', 'If I were you, I’d take the job.', [['If I am you, I take the job.', 'Giả định không có thật dùng “were” và “would”.'], ['If I was you, I will take the job.', 'Sau if + quá khứ đơn dùng would, không dùng will.']], 'If I were you, I’d…'),
        F('If I ___ more time, I would learn another language. (have)', 'had', ['have', 'would have'], 'If + quá khứ đơn.'),
        M([['If + quá khứ đơn', 'would + V'], ['If I were you', 'lời khuyên'], ['Suppose…', 'giả sử'], ['Unless', 'nếu … không']], 'Nối cấu trúc giả định với chức năng.'),
        Q('Nghe và chọn: Tom sẽ không nhận việc nếu…', 'Lương không cao hơn', ['Công việc quá xa', 'Không có bạn bè'], 'Tom nói “unless the salary were higher”.', { listen: 'I wouldn’t accept unless the salary were higher.' }),
        O('Sắp xếp: “Bạn sẽ làm gì nếu mất việc?”', 'What would you do if you lost your job?'),
        P('Viết 4 câu giả định: một câu khuyên (If I were you), một câu nói điều bạn sẽ làm nếu có nhiều tiền, một câu hỏi What would you do if… và một câu với unless.', [[/\bif i were you\b/i, 'Khuyên: If I were you, I’d…'], [/\bif i (had|won|was|were)\b.*\b(would|’d|'d)\b/i, 'Giả định: If I had more money, I would…'], [/\bwhat would you do if\b.*\?/i, 'Hỏi: What would you do if…?'], [/\bunless\b/i, 'Dùng unless.']], 'If I were you, I’d ask for advice. If I had more money, I would travel. What would you do if you won a prize? I wouldn’t go unless it were free.', 'If + quá khứ → would + V.', { minSentences: 4, uses: ['ifIwereyou', 'whatwouldyou'] })
      ]),

    L('4.5.2', 'Giả định quá khứ: If I had known…', 'Tôi có thể nói điều đã có thể xảy ra khác nếu quyết định khác đi.', 'c45b',
      'Nhóm nhìn lại một quyết định không thành công. Họ nói về điều lẽ ra đã khác nếu họ biết trước.',
      [
        I('ifIhadknown', 'If I’d known about the problem, I would have called you earlier.', 'Nếu mình biết về vấn đề này, mình đã gọi bạn sớm hơn.', 'i45_ifIhadknown', 'If + had + V3, would have + V3: điều không có thật trong quá khứ.', { key: 'known', sit: 'Bạn nói nếu biết trước thì đã gọi sớm hơn.' }),
        I('wouldnthave', 'We wouldn’t have lost the client if we’d responded faster.', 'Chúng ta đã không mất khách nếu phản hồi nhanh hơn.', 'i45_wouldnthave', 'Phủ định: wouldn’t have + V3.', { key: 'wouldn’t have' }),
        I('whatwould', 'What would you have done differently?', 'Bạn sẽ làm khác đi thế nào?', 'i45_whatwould', 'Câu hỏi giả định quá khứ.', { key: 'would you have' }),
        I('hadwe', 'If only we had listened to the feedback!', 'Giá mà chúng ta đã nghe phản hồi!', 'i45_hadwe', '“If only + had V3” = giá mà (tiếc nuối).', { key: 'If only', sit: 'Bạn tiếc nuối vì không nghe phản hồi.' }),
        I('wouldhave', 'It might have worked if we’d had more time.', 'Có thể đã thành công nếu chúng ta có thêm thời gian.', 'i45_wouldhave', 'Might have + V3 cho khả năng quá khứ.', { key: 'might have worked' }),
        I('asitwas', 'As it was, we had to make a quick decision.', 'Thực tế là chúng ta phải quyết định nhanh.', 'i45_asitwas', '“As it was” = thực tế như vậy.', { key: 'As it was' })
      ],
      [
        D([
          ['Anna', 'We lost the client. What went wrong?', 'Chúng ta mất khách hàng. Đã sai ở đâu?'],
          ['Lan', 'If I’d known about the problem, I would have called you earlier.', 'Nếu mình biết vấn đề, mình đã gọi bạn sớm hơn.'],
          ['Anna', 'We wouldn’t have lost them if we’d responded faster.', 'Chúng ta đã không mất họ nếu phản hồi nhanh hơn.'],
          ['Lan', 'If only we had listened to the feedback last month!', 'Giá mà chúng ta đã nghe phản hồi tháng trước!'],
          ['Anna', 'What would you have done differently?', 'Bạn sẽ làm khác đi thế nào?'],
          ['Lan', 'It might have worked if we’d had more time, but as it was, we had to decide quickly.', 'Có thể đã thành công nếu có thêm thời gian, nhưng thực tế phải quyết định nhanh.']
        ], G('Vì sao họ mất khách hàng?', 'Phản hồi chậm', ['Giá cao', 'Sản phẩm lỗi'], 'Anna nói “if we’d responded faster”.')),
        PH(['ifIhadknown', 'wouldnthave', 'whatwould', 'hadwe', 'wouldhave', 'asitwas']),
        Q('Bạn nói về điều không thể thay đổi trong quá khứ. Câu nào đúng?', 'If I’d known, I would have called earlier.', [['If I knew, I would call earlier.', 'Đây là giả định hiện tại.'], ['If I had known, I will call earlier.', 'Không dùng will.']], 'If + had V3, would have V3.'),
        F('We wouldn’t ___ lost them if we’d responded faster.', 'have', ['had', 'has'], 'Would have + V3.'),
        M([['giả định hiện tại', 'If + quá khứ đơn, would + V'], ['giả định quá khứ', 'If + had V3, would have V3'], ['tiếc nuối', 'If only…'], ['khả năng quá khứ', 'might have + V3']], 'Nối loại câu điều kiện với cấu trúc.'),
        Q('Nghe và chọn điều Lan tiếc.', 'Không nghe phản hồi', ['Không gọi khách', 'Không họp'], 'Lan nói “If only we had listened to the feedback”.', { listen: 'If only we had listened to the feedback last month!' }),
        O('Sắp xếp: “Bạn sẽ làm khác đi thế nào?”', 'What would you have done differently?'),
        P('Viết 4 câu nhìn lại một quyết định hoặc sự cố trong quá khứ: một câu If + had V3, một câu If only, một câu wouldn’t have và một câu might have.', [[/\bif (i|we|he|she|they)['’]?d\s+\w+|\bif (i|we|he|she|they) had\s+\w+/i, 'If + had V3: If I’d known…'], [/\bif only\b/i, 'Dùng If only…'], [/\bwouldn['’]?t have\s+\w+/i, 'Dùng wouldn’t have + V3.'], [/\b(might|could) have\s+\w+/i, 'Dùng might have + V3.']], 'If I’d known, I would have left earlier. If only I had checked the time! I wouldn’t have missed the bus. It might have been different with a map.', 'Điều đã không xảy ra: had V3 → would have V3.', { minSentences: 4, uses: ['ifIhadknown', 'hadwe'] })
      ]),

    L('4.5.3', 'Should have, could have, might have', 'Tôi có thể nhận xét và rút bài học từ điều đã xảy ra.', 'c45a',
      'Sau sự cố, nhóm họp rút kinh nghiệm. Lan dùng modal perfect để nói điều lẽ ra nên làm, có thể đã làm, hoặc có lẽ đã xảy ra.',
      [
        I('shouldhave', 'We should have tested the system before the launch.', 'Lẽ ra chúng ta nên kiểm thử hệ thống trước khi ra mắt.', 'i45_shouldhave', 'Should have + V3 = lẽ ra nên (nhưng đã không).', { key: 'should have', sit: 'Bạn nói lẽ ra nên kiểm thử trước khi ra mắt.' }),
        I('shouldnthave', 'We shouldn’t have rushed the release.', 'Lẽ ra chúng ta không nên vội phát hành.', 'i45_shouldnthave', 'Shouldn’t have + V3 = lẽ ra không nên.', { key: 'shouldn’t have' }),
        I('couldhave', 'We could have asked for more time.', 'Chúng ta lẽ ra có thể xin thêm thời gian.', 'i45_couldhave', 'Could have + V3 = đã có thể (nhưng không làm).', { key: 'could have' }),
        I('mighthave', 'The error might have been caused by a missing file.', 'Lỗi có thể do thiếu một file.', 'i45_mighthave', 'Might have been + V3 = có lẽ đã bị.', { key: 'might have', sit: 'Bạn suy đoán lỗi có thể do thiếu file.' }),
        I('musthave', 'Someone must have changed the settings.', 'Chắc hẳn ai đó đã thay đổi cài đặt.', 'i45_musthave', 'Must have + V3 = chắc hẳn đã (suy luận chắc chắn).', { key: 'must have' }),
        I('cant', 'It can’t have been an accident.', 'Chắc không thể là tai nạn.', 'i45_cant', 'Can’t have + V3 = chắc chắn không phải.', { key: 'can’t have' })
      ],
      [
        D([
          ['Anna', 'So, what did we learn from the failed launch?', 'Vậy chúng ta rút ra gì từ lần ra mắt thất bại?'],
          ['Lan', 'We should have tested the system before the launch. We shouldn’t have rushed the release.', 'Lẽ ra chúng ta nên kiểm thử hệ thống trước khi ra mắt. Chúng ta không nên vội phát hành.'],
          ['Anna', 'Could we have asked for more time?', 'Chúng ta có thể đã xin thêm thời gian không?'],
          ['Lan', 'Yes, we could have. The error might have been caused by a missing file.', 'Có, chúng ta đã có thể. Lỗi có thể do thiếu một file.'],
          ['Anna', 'Or someone changed the settings.', 'Hoặc ai đó đã đổi cài đặt.'],
          ['Lan', 'Someone must have. It can’t have been an accident.', 'Chắc là có. Không thể là tai nạn.']
        ], G('Lan nói lẽ ra nhóm nên làm gì?', 'Kiểm thử hệ thống trước khi ra mắt', ['Thuê thêm người', 'Ra mắt sớm hơn'], 'Lan nói “We should have tested the system before the launch”.')),
        PH(['shouldhave', 'shouldnthave', 'couldhave', 'mighthave', 'musthave', 'cant']),
        M([['lẽ ra nên', 'should have + V3'], ['đã có thể', 'could have + V3'], ['chắc hẳn đã', 'must have + V3'], ['chắc chắn không', 'can’t have + V3']], 'Nối modal perfect với nghĩa.'),
        Q('Bạn nói lẽ ra nên xin lỗi sớm hơn. Câu nào đúng?', 'I should have apologised earlier.', [['I should apologise earlier yesterday.', 'Việc đã qua cần should have + V3.'], ['I should had apologised earlier.', 'Sau should dùng have.']], 'Should have + V3.'),
        F('Someone ___ have changed the settings. (chắc hẳn)', 'must', ['should', 'can’t'], '“Must have + V3” = chắc hẳn đã.'),
        Q('Nghe và chọn điều Lan suy đoán.', 'Lỗi do thiếu file', ['Lỗi do hệ thống cũ', 'Lỗi do khách hàng'], 'Lan nói “caused by a missing file”.', { listen: 'The error might have been caused by a missing file.' }),
        O('Sắp xếp: “Lẽ ra chúng ta không nên vội phát hành.”', 'We shouldn’t have rushed the release.'),
        P('Viết 4 câu rút kinh nghiệm một tình huống: should have, shouldn’t have, could have và might/must have.', [[/\bshould have\s+\w+/i, 'Dùng should have + V3.'], [/\bshouldn['’]?t have\s+\w+/i, 'Dùng shouldn’t have + V3.'], [/\bcould have\s+\w+/i, 'Dùng could have + V3.'], [/\b(might|must|may) have\s+\w+/i, 'Dùng might/must have + V3.']], 'We should have prepared more. We shouldn’t have waited so long. We could have asked for help. The delay might have been caused by traffic.', 'Modal + have + V3 để nói về quá khứ.', { minSentences: 4, uses: ['shouldhave', 'couldhave'] })
      ]),

    L('4.5.4', 'Mong muốn, tiếc nuối và ưu tiên giả định', 'Tôi có thể nói điều tôi ước, điều tôi muốn hơn và điều đã đến lúc làm.', 'c45b',
      'Nhóm nói về điều họ ước đã khác đi, cách làm việc họ thích hơn và những việc đã đến lúc phải làm.',
      [
        I('iwish', 'I wish we had more time to prepare.', 'Mình ước chúng ta có nhiều thời gian hơn để chuẩn bị.', 'i45_iwish', 'I wish + quá khứ đơn = ước điều khác ở hiện tại.', { key: 'wish', sit: 'Bạn ước có nhiều thời gian chuẩn bị hơn.' }),
        I('iwishhad', 'I wish I had studied harder at school.', 'Mình ước hồi đi học mình đã học chăm hơn.', 'i45_iwishhad', 'I wish + had V3 = ước điều khác trong quá khứ.', { key: 'had studied' }),
        I('idrather', 'I’d rather work from home than commute every day.', 'Mình thích làm việc ở nhà hơn là đi lại mỗi ngày.', 'i45_idrather', '“Would rather + V + than + V”.', { key: 'rather', sit: 'Bạn thích làm việc ở nhà hơn.' }),
        I('itstime', 'It’s time we made a decision.', 'Đã đến lúc chúng ta đưa ra quyết định.', 'i45_itstime', '“It’s time + quá khứ đơn” = đã đến lúc.', { key: 'It’s time' }),
        I('imaginethat', 'Imagine we could start again. What would we change?', 'Hãy tưởng tượng chúng ta có thể bắt đầu lại. Chúng ta sẽ đổi gì?', 'i45_imaginethat', '“Imagine + giả định”.', { key: 'Imagine' }),
        I('asthough', 'He behaves as if he were the boss.', 'Anh ấy cư xử như thể anh ấy là sếp.', 'i45_asthough', '“As if + were” cho điều không có thật.', { key: 'as if' })
      ],
      [
        D([
          ['Tom', 'I wish we had more time to prepare.', 'Mình ước chúng ta có nhiều thời gian chuẩn bị hơn.'],
          ['Lan', 'I wish I had asked for help earlier. But it’s time we made a decision.', 'Mình ước đã xin giúp sớm hơn. Nhưng đã đến lúc chúng ta quyết định.'],
          ['Tom', 'I’d rather work from home than commute every day.', 'Mình thích làm ở nhà hơn là đi lại mỗi ngày.'],
          ['Lan', 'Imagine we could start again. What would we change?', 'Hãy tưởng tượng chúng ta có thể bắt đầu lại. Chúng ta sẽ đổi gì?'],
          ['Tom', 'I’d change the schedule.', 'Mình sẽ đổi lịch.'],
          ['Lan', 'He behaves as if he were the boss, but we all contribute.', 'Anh ấy cư xử như thể anh là sếp, nhưng ai cũng đóng góp.']
        ], G('Tom thích làm việc thế nào hơn?', 'Ở nhà', ['Ở văn phòng', 'Ở quán cà phê'], 'Tom nói “I’d rather work from home”.')),
        PH(['iwish', 'iwishhad', 'idrather', 'itstime', 'imaginethat', 'asthough']),
        Q('Bạn ước giờ bạn có nhiều tiền hơn. Câu nào đúng?', 'I wish I had more money.', [['I wish I have more money.', 'Ước điều khác ở hiện tại dùng quá khứ đơn.'], ['I wish I would have more money now.', 'Không dùng would ở đây.']], 'I wish + quá khứ đơn.'),
        F('I’d ___ work from home than commute. (thích hơn)', 'rather', ['better', 'prefer'], '“Would rather + V than + V”.'),
        F('It’s time we ___ a decision. (make)', 'made', ['make', 'making'], '“It’s time + quá khứ đơn”.'),
        Q('Nghe và chọn điều Tom ước.', 'Có nhiều thời gian hơn', ['Có nhiều tiền hơn', 'Có nhiều người hơn'], 'Tom nói “I wish we had more time to prepare”.', { listen: 'I wish we had more time to prepare.' }),
        O('Sắp xếp: “Đã đến lúc chúng ta đưa ra quyết định.”', 'It’s time we made a decision.'),
        P('Viết 4 câu: một điều bạn ước hiện tại khác đi, một điều bạn ước đã khác trong quá khứ, một điều bạn thích hơn và một việc đã đến lúc làm.', [[/\bi wish\s+(i|we|it|there)\s+(had|were|was|could|lived|knew|spoke|didn['’]?t)\b/i, 'Ước hiện tại: I wish I had…'], [/\bi wish\s+(i|we)\s+had\s+\w+/i, 'Ước quá khứ: I wish I had studied…'], [/\bi['’]?d rather\b|\bwould rather\b/i, 'Dùng I’d rather…'], [/\bit['’]?s (high )?time\b/i, 'Dùng It’s time…']], 'I wish I had a bigger flat. I wish I had learned English earlier. I’d rather walk than take the bus. It’s time I changed my routine.', 'I wish + lùi một thì.', { minSentences: 4, uses: ['iwish', 'idrather'] })
      ]),

    L('4.5.5', 'Phân tích phương án và hệ quả', 'Tôi có thể so sánh các phương án, dự đoán hệ quả và đưa ra quyết định.', 'c45a',
      'Quản lý cần quyết định: chuyển văn phòng, giữ nguyên hay làm việc từ xa. Lan trình bày ba phương án với hệ quả của từng cái.',
      [
        I('optionsare', 'We have three options: move, stay, or go remote.', 'Chúng ta có ba phương án: chuyển, ở lại hoặc làm từ xa.', 'i45_optionsare', 'Liệt kê phương án rõ ràng.', { key: 'options', sit: 'Bạn nêu ba phương án.' }),
        I('ifwemoved', 'If we moved, we’d save on rent, but staff would face longer commutes.', 'Nếu chuyển, chúng ta tiết kiệm tiền thuê nhưng nhân viên đi lại xa hơn.', 'i45_ifwemoved', 'Điều kiện loại 2 cho giả định hiện tại.', { key: 'If we moved' }),
        I('consequence', 'The most likely consequence is that some staff would leave.', 'Hệ quả có khả năng nhất là một số nhân viên sẽ nghỉ.', 'i45_consequence', '“Consequence” = hệ quả.', { key: 'consequence', sit: 'Bạn nêu hệ quả có khả năng nhất.' }),
        I('riskoffailure', 'The risk is that productivity might drop at first.', 'Rủi ro là năng suất có thể giảm lúc đầu.', 'i45_riskoffailure', '“The risk is that…”', { key: 'risk' }),
        I('weighup', 'We need to weigh up the costs against the benefits.', 'Chúng ta cần cân nhắc chi phí so với lợi ích.', 'i45_weighup', '“Weigh up” = cân nhắc.', { key: 'weigh up' }),
        I('mybestoption', 'On balance, the most sensible option is a hybrid model.', 'Cân nhắc tổng thể, phương án hợp lý nhất là mô hình kết hợp.', 'i45_mybestoption', '“Hybrid” = kết hợp.', { key: 'sensible', sit: 'Bạn khuyến nghị mô hình kết hợp.' })
      ],
      [
        D([
          ['Manager', 'Lan, can you go through our options?', 'Lan, bạn trình bày các phương án giúp nhé?'],
          ['Lan', 'We have three options: move, stay, or go remote.', 'Chúng ta có ba phương án: chuyển, ở lại hoặc làm từ xa.'],
          ['Lan', 'If we moved, we’d save on rent, but staff would face longer commutes. The most likely consequence is that some staff would leave.', 'Nếu chuyển, chúng ta tiết kiệm tiền thuê nhưng nhân viên đi lại xa hơn. Hệ quả có khả năng nhất là một số nhân viên sẽ nghỉ.'],
          ['Manager', 'And if we went remote?', 'Còn nếu làm từ xa?'],
          ['Lan', 'The risk is that team spirit might suffer. We need to weigh up the costs against the benefits.', 'Rủi ro là tinh thần đồng đội có thể giảm. Chúng ta cần cân nhắc chi phí so với lợi ích.'],
          ['Lan', 'On balance, the most sensible option is a hybrid model.', 'Cân nhắc tổng thể, phương án hợp lý nhất là mô hình kết hợp.']
        ], G('Lan khuyến nghị phương án nào?', 'Mô hình kết hợp', ['Chuyển văn phòng', 'Làm từ xa hoàn toàn'], 'Lan nói “the most sensible option is a hybrid model”.')),
        PH(['optionsare', 'ifwemoved', 'consequence', 'riskoffailure', 'weighup', 'mybestoption']),
        Q('Bạn nêu một hệ quả có thể xảy ra nếu chuyển văn phòng. Câu nào đúng?', 'If we moved, some staff would leave.', [['If we move, some staff would leave.', 'Không nhất quán giữa hiện tại đơn và would.'], ['If we moved, some staff will leave.', 'Giả định hiện tại dùng would.']], 'If + quá khứ đơn, would + V.'),
        F('We need to ___ up the costs against the benefits.', 'weigh', ['wait', 'weight'], '“Weigh up” = cân nhắc.'),
        Q('Nghe và chọn hệ quả chính của việc chuyển văn phòng.', 'Một số nhân viên sẽ nghỉ', ['Chi phí tăng', 'Khách ít đi'], 'Lan nói “some staff would leave”.', { listen: 'The most likely consequence is that some staff would leave.' }),
        OD('Sắp xếp thành trình bày phương án.', [['Lan', 'We have three options.'], ['Lan', 'If we moved, we’d save on rent.'], ['Lan', 'The risk is that some staff would leave.'], ['Lan', 'On balance, I’d recommend a hybrid model.']], 'Phương án → hệ quả → rủi ro → khuyến nghị.'),
        O('Sắp xếp: “Cân nhắc tổng thể, phương án hợp lý nhất là mô hình kết hợp.”', 'On balance, the most sensible option is a hybrid model.'),
        P('Viết 5 câu phân tích một quyết định (có thể tưởng tượng): các phương án, hệ quả của một phương án, rủi ro và khuyến nghị.', [[/\b(we have|there are|the options are)\b.*\b(options?|choices?)\b|\boption (a|one|1)\b/i, 'Nêu phương án.'], [/\bif (we|i|they)\s+\w+ed\b.*\b(would|’d)\b|\bif we (moved|stayed|chose|went|had)\b/i, 'Điều kiện loại 2: If we moved, we’d…'], [/\b(consequence|result|impact|effect)\b/i, 'Nêu hệ quả.'], [/\b(the risk is|risk|drawback|downside)\b/i, 'Nêu rủi ro.'], [/\b(i would recommend|on balance|i['’]?d recommend|the best option)\b/i, 'Khuyến nghị.']], 'We have two options: stay or move. If we moved, we’d save money. The main consequence is longer commutes. The risk is that staff would leave. On balance, I’d recommend staying.', 'Phương án → hệ quả → rủi ro → khuyến nghị.', { minSentences: 5, uses: ['ifwemoved', 'mybestoption'] })
      ])
  ],
  task: T({
    title: 'Xem xét một tình huống khó và trình bày phương án cùng hệ quả',
    goal: 'Phân tích tình huống khó, nêu phương án và hệ quả, rút bài học và đưa khuyến nghị.',
    scene: 'c45b',
    profile: ['Tình huống: nhóm bị mất một khách hàng lớn', 'Nguyên nhân: phản hồi chậm, không nghe phản hồi', 'Phương án: A thuê thêm người, B tự động hóa, C giữ nguyên', 'Bài học: nên kiểm thử và nghe phản hồi sớm hơn', 'Khuyến nghị: B (tự động hóa)'],
    setup: 'Anna là quản lý. Hãy chọn câu trả lời phù hợp nhất theo thẻ.',
    turns: [
      { npc: 'We lost our biggest client. What went wrong?', vi: 'Anna hỏi nguyên nhân.', opts: [ok('We should have responded faster, and we should have listened to their feedback earlier.', 'Dùng should have đúng.'), mid('We respond slow. We not listen.', 'Hiểu được nhưng sai ngữ pháp.'), bad('Nothing went wrong.', 'Không đúng với thẻ.')] },
      { npc: 'Could we have prevented it?', vi: 'Anna hỏi có thể tránh được không.', opts: [ok('Yes. If we’d listened to the feedback, we wouldn’t have lost them.', 'Điều kiện loại 3 chính xác.'), bad('Yes. If we listen, we wouldn’t lose them.', 'Sai dạng câu điều kiện quá khứ.'), mid('Maybe.', 'Quá ngắn.')] },
      { npc: 'What are our options now?', vi: 'Anna hỏi phương án.', opts: [ok('We have three options: hire more staff, automate the first reply, or keep things as they are.', 'Liệt kê phương án rõ ràng, đúng thẻ.'), mid('Hire or automate.', 'Thiếu phương án thứ ba.'), bad('We have no options.', 'Không đúng thẻ.')] },
      { npc: 'What would happen if we hired more staff?', vi: 'Anna hỏi hệ quả của phương án A.', opts: [ok('It would address the immediate problem, but costs would rise, and it wouldn’t fix the underlying issue.', 'Giả định loại 2, nêu ưu nhược.'), bad('It would fix everything with no cost.', 'Phi thực tế.'), mid('Cost more.', 'Thiếu mạch lạc.')] },
      { npc: 'So what do you recommend?', vi: 'Anna hỏi khuyến nghị.', opts: [ok('On balance, I’d recommend automating the first reply. It would be faster, and it would help mitigate the risk of delays.', 'Khuyến nghị có lý do, đúng thẻ.'), mid('Automate.', 'Quá ngắn.'), bad('I’d recommend doing nothing.', 'Mâu thuẫn với thẻ.')] }
    ],
    produce: P('Viết báo cáo 5–6 câu: phân tích nguyên nhân (should have), một giả định (if + would), phương án và hệ quả, khuyến nghị.',
      [[/\bshould(n['’]?t)? have\s+\w+/i, 'Dùng should have + V3.'], [/\bif (we|i)['’]?d\s+\w+|\bif (we|i) had\s+\w+/i, 'Điều kiện loại 3: If we’d listened…'], [/\bif (we|i)\s+\w+ed\b.*\b(would|’d)\b|\bwould\b/i, 'Điều kiện loại 2: If we hired…, we would…'], [/\b(option|alternatively|we have)\b/i, 'Nêu phương án.'], [/\b(i would recommend|on balance|i['’]?d recommend)\b/i, 'Khuyến nghị.']],
      'We should have listened to the feedback. If we’d acted earlier, we wouldn’t have lost them. We have two options now. If we hired more staff, costs would rise. Alternatively, we could automate the first reply. On balance, I’d recommend automation.', 'Nguyên nhân → giả định quá khứ → phương án → hệ quả → khuyến nghị.', { minSentences: 5 }),
    can: ['Tôi nói được giả định hiện tại với if + quá khứ đơn.', 'Tôi nói được giả định quá khứ với if + had V3.', 'Tôi dùng được should/could/might/must have.', 'Tôi nói được điều tôi ước và điều tôi thích hơn.', 'Tôi phân tích được phương án và hệ quả.']
  })
};

CONTENT['4.6'] = {
  story: 'Lan được giao viết một đề xuất ngắn gửi ban lãnh đạo, kèm email giới thiệu và một bài trình bày 3 phút. Cô cần chọn đúng giọng văn, viết mạch lạc và trả lời câu hỏi khó.',
  lessons: [
    L('4.6.1', 'Chọn văn phong phù hợp', 'Tôi có thể điều chỉnh văn phong trang trọng hay thân mật theo người đọc.', 'c46a',
      'Lan viết ba tin nhắn: cho đồng nghiệp thân, cho quản lý và cho khách hàng mới. Mỗi tin có giọng khác nhau.',
      [
        I('hiteam', 'Hi team, quick update on the project.', 'Chào cả nhóm, cập nhật nhanh về dự án.', 'i46_hiteam', 'Thân mật: Hi team, quick update.', { key: 'quick update', sit: 'Bạn viết thân mật cho nhóm.' }),
        I('dearmr', 'Dear Ms Taylor, I am writing to enquire about your services.', 'Kính gửi bà Taylor, tôi viết để hỏi về dịch vụ của bà.', 'i46_dearmr', 'Trang trọng: Dear + họ; I am writing to…', { key: 'I am writing to', sit: 'Bạn mở đầu thư trang trọng gửi khách hàng mới.' }),
        I('weregret', 'We regret to inform you that the delivery has been delayed.', 'Chúng tôi rất tiếc phải thông báo giao hàng bị chậm.', 'i46_weregret', 'Trang trọng: regret to inform.', { key: 'regret to inform' }),
        I('gladtoseee', 'Just a heads-up: the deadline has moved to Friday.', 'Báo trước: hạn đã dời sang thứ Sáu.', 'i46_gladtoseee', 'Thân mật: just a heads-up.', { key: 'heads-up' }),
        I('lookingforward', 'I look forward to hearing from you.', 'Tôi mong sớm nhận được hồi âm.', 'i46_lookingforward', 'Kết thư trang trọng.', { key: 'look forward' }),
        I('cheers', 'Thanks a lot, and speak soon!', 'Cảm ơn nhiều, nói chuyện sau nhé!', 'i46_cheers', 'Kết thân mật.', { key: 'speak soon' })
      ],
      [
        D([
          ['Lan', 'To my teammates: Hi team, quick update on the project.', 'Gửi đồng nghiệp: Chào cả nhóm, cập nhật nhanh về dự án.'],
          ['Lan', 'Just a heads-up: the deadline has moved to Friday. Thanks a lot, and speak soon!', 'Báo trước: hạn đã dời sang thứ Sáu. Cảm ơn nhiều, nói chuyện sau nhé!'],
          ['Lan', 'To a new client: Dear Ms Taylor, I am writing to enquire about your services.', 'Gửi khách mới: Kính gửi bà Taylor, tôi viết để hỏi về dịch vụ của bà.'],
          ['Lan', 'We regret to inform you that the delivery has been delayed.', 'Chúng tôi rất tiếc phải thông báo giao hàng bị chậm.'],
          ['Lan', 'I look forward to hearing from you.', 'Tôi mong sớm nhận được hồi âm.']
        ], G('Câu nào thân mật?', 'Just a heads-up: the deadline has moved to Friday.', ['We regret to inform you that…', 'I am writing to enquire…'], 'Heads-up là cách nói thân mật.')),
        PH(['hiteam', 'dearmr', 'weregret', 'gladtoseee', 'lookingforward', 'cheers']),
        M([['thân mật', 'Hi team, quick update.'], ['trang trọng', 'Dear Ms Taylor, I am writing to…'], ['kết thân mật', 'Speak soon!'], ['kết trang trọng', 'I look forward to hearing from you.']], 'Nối văn phong với ví dụ.'),
        Q('Bạn viết thư đầu tiên cho một khách hàng. Mở đầu nào hợp?', 'Dear Ms Taylor, I am writing to enquire about your services.', ['Hey Taylor, what’s up?', 'Hi! Quick question lol.'], 'Thư đầu tiên với người lạ nên trang trọng.'),
        Q('Nghe và chọn đây là giọng nào.', 'Trang trọng', ['Thân mật', 'Mỉa mai'], '“We regret to inform you…” là trang trọng.', { listen: 'We regret to inform you that the delivery has been delayed.' }),
        F('I look ___ to hearing from you.', 'forward', ['up', 'back'], '“Look forward to + V-ing”.'),
        O('Sắp xếp: “Cảm ơn nhiều, nói chuyện sau nhé!”', 'Thanks a lot, and speak soon!'),
        P('Viết 4 câu: hai câu cho đồng nghiệp thân (thân mật) và hai câu cho khách hàng mới (trang trọng), cùng nói về việc dời hạn nộp.', [[/\b(hi team|hi all|hey|quick update|heads-up|just a)\b/i, 'Thân mật: Hi team, quick update.'], [/\b(speak soon|thanks a lot|cheers|talk soon)\b/i, 'Kết thân mật: Speak soon!'], [/\b(dear|i am writing|we regret|i would like to inform)\b/i, 'Trang trọng: Dear…, I am writing…'], [/\b(look forward|sincerely|kind regards|best regards)\b/i, 'Kết trang trọng: I look forward to…']], 'Hi team, quick update: the deadline has moved. Thanks a lot, speak soon! Dear Ms Taylor, I am writing to inform you of a change to the deadline. I look forward to hearing from you.', 'Giọng văn theo người đọc.', { minSentences: 4, uses: ['hiteam', 'dearmr'] })
      ]),

    L('4.6.2', 'Email công việc rõ ràng', 'Tôi có thể viết email công việc có tiêu đề, mục đích, nội dung chính và bước tiếp theo.', 'c46b',
      'Lan viết email xin phê duyệt ngân sách. Một email tốt có tiêu đề rõ, đi thẳng vào mục đích, nội dung ngắn gọn và nêu bước tiếp theo.',
      [
        I('subject', 'Subject: Request for approval – training budget', 'Tiêu đề: Đề nghị phê duyệt – ngân sách đào tạo', 'i46_subject', 'Tiêu đề rõ ràng: mục đích – chủ đề.', { key: 'Subject', sit: 'Bạn viết tiêu đề email xin phê duyệt ngân sách đào tạo.' }),
        I('purpose', 'I’m writing to request approval for next year’s training budget.', 'Tôi viết để đề nghị phê duyệt ngân sách đào tạo năm tới.', 'i46_purpose', 'Nêu mục đích ngay câu đầu.', { key: 'request approval' }),
        I('bullet', 'The proposal includes three key elements: cost, schedule and expected benefits.', 'Đề xuất gồm ba yếu tố chính: chi phí, lịch trình và lợi ích dự kiến.', 'i46_bullet', 'Giới thiệu danh sách ngắn.', { key: 'key elements' }),
        I('attached', 'Please find the full proposal attached.', 'Vui lòng xem đề xuất đầy đủ đính kèm.', 'i46_attached', '“Please find … attached” = đính kèm.', { key: 'attached', sit: 'Bạn nhắc file đính kèm.' }),
        I('couldyoureply', 'Could you let me know by Friday whether this is acceptable?', 'Bạn cho mình biết trước thứ Sáu liệu điều này có chấp nhận được không?', 'i46_couldyoureply', 'Nêu hạn trả lời.', { key: 'by Friday', sit: 'Bạn xin phản hồi trước thứ Sáu.' }),
        I('bestregards', 'Kind regards, Lan', 'Trân trọng, Lan', 'i46_bestregards', 'Kết thư trang trọng vừa.', { key: 'Kind regards' })
      ],
      [
        D([
          ['Lan', 'Subject: Request for approval – training budget', 'Tiêu đề: Đề nghị phê duyệt – ngân sách đào tạo'],
          ['Lan', 'Dear Mr Harris, I’m writing to request approval for next year’s training budget.', 'Kính gửi ông Harris, tôi viết để đề nghị phê duyệt ngân sách đào tạo năm tới.'],
          ['Lan', 'The proposal includes three key elements: cost, schedule and expected benefits. Please find the full proposal attached.', 'Đề xuất gồm ba yếu tố chính: chi phí, lịch trình và lợi ích dự kiến. Vui lòng xem đề xuất đầy đủ đính kèm.'],
          ['Lan', 'Could you let me know by Friday whether this is acceptable?', 'Ông cho tôi biết trước thứ Sáu liệu điều này có chấp nhận được không?'],
          ['Lan', 'Kind regards, Lan', 'Trân trọng, Lan']
        ], G('Lan xin phản hồi khi nào?', 'Trước thứ Sáu', ['Trước thứ Hai', 'Cuối tháng'], 'Lan viết “by Friday”.')),
        PH(['subject', 'purpose', 'bullet', 'attached', 'couldyoureply', 'bestregards']),
        OD('Sắp xếp các phần của email theo thứ tự hợp lý.', [['Lan', 'Subject: Request for approval – training budget'], ['Lan', 'I’m writing to request approval for next year’s training budget.'], ['Lan', 'Please find the full proposal attached.'], ['Lan', 'Kind regards, Lan']], 'Tiêu đề → mục đích → nội dung/đính kèm → kết.'),
        Q('Tiêu đề email nào rõ nhất?', 'Request for approval – training budget', ['Hi', 'Important!!!'], 'Tiêu đề rõ nên nêu mục đích và chủ đề.'),
        F('Please find the full proposal ___.', 'attached', ['attaching', 'attach'], '“Please find … attached”.'),
        Q('Nghe và chọn việc Lan đề nghị.', 'Phê duyệt ngân sách đào tạo', ['Phê duyệt nghỉ phép', 'Phê duyệt tuyển dụng'], 'Lan nói “request approval for next year’s training budget”.', { listen: 'I’m writing to request approval for next year’s training budget.' }),
        O('Sắp xếp: “Bạn cho mình biết trước thứ Sáu liệu điều này có chấp nhận được không?”', 'Could you let me know by Friday whether this is acceptable?'),
        P('Viết một email 5 câu xin sếp phê duyệt một việc (có thể tưởng tượng): tiêu đề, mục đích, nội dung chính, đính kèm và hạn phản hồi.', [[/\bsubject\s*:/i, 'Có dòng Subject: …'], [/\b(i['’]?m writing to|i am writing to)\b/i, 'Mục đích: I’m writing to request…'], [/\b(includes|key|three|following|proposal)\b/i, 'Nội dung chính.'], [/\b(attached|attachment)\b/i, 'Nhắc đính kèm.'], [/\bby (monday|tuesday|wednesday|thursday|friday|next)\b/i, 'Hạn: by Friday.']], 'Subject: Request for approval – new software. I’m writing to request approval for new software. The proposal includes cost and benefits. Please find it attached. Could you reply by Friday?', 'Tiêu đề → mục đích → nội dung → đính kèm → hạn.', { minSentences: 4, uses: ['subject', 'attached'] })
      ]),

    L('4.6.3', 'Viết đề xuất ngắn', 'Tôi có thể viết một đề xuất ngắn gồm bối cảnh, đề xuất, lợi ích và bước tiếp theo.', 'c46a',
      'Lan viết đề xuất cho chương trình đào tạo tiếng Anh nội bộ. Đề xuất ngắn vẫn cần cấu trúc chặt chẽ: vấn đề, giải pháp, lợi ích, chi phí.',
      [
        I('background', 'Background: Employees currently lack opportunities to practise English at work.', 'Bối cảnh: Nhân viên hiện thiếu cơ hội luyện tiếng Anh ở nơi làm việc.', 'i46_background', 'Mục Background nêu vấn đề.', { key: 'Background', sit: 'Bạn viết mục bối cảnh của đề xuất.' }),
        I('proposalsec', 'Proposal: We propose launching a weekly speaking club.', 'Đề xuất: Chúng tôi đề xuất lập một câu lạc bộ nói hằng tuần.', 'i46_proposalsec', '“We propose + V-ing”.', { key: 'propose' }),
        I('benefits', 'Expected benefits include improved confidence and better client communication.', 'Lợi ích dự kiến gồm tăng sự tự tin và giao tiếp khách hàng tốt hơn.', 'i46_benefits', '“Include” để liệt kê.', { key: 'benefits' }),
        I('cost', 'The estimated cost is approximately two thousand dollars per year.', 'Chi phí ước tính khoảng hai nghìn đô mỗi năm.', 'i46_cost', '“Approximately” = khoảng.', { key: 'cost', sit: 'Bạn nêu chi phí ước tính.' }),
        I('nextsteps', 'Next steps: If approved, we will start in January.', 'Bước tiếp theo: Nếu được duyệt, chúng tôi sẽ bắt đầu vào tháng Một.', 'i46_nextsteps', 'Điều kiện loại 1 cho bước tiếp theo.', { key: 'Next steps' }),
        I('evidence', 'A pilot last year showed a thirty percent improvement in participants’ confidence.', 'Một thử nghiệm năm ngoái cho thấy sự tự tin của người tham gia tăng ba mươi phần trăm.', 'i46_evidence', 'Dùng bằng chứng cụ thể.', { key: 'pilot' })
      ],
      [
        D([
          ['Lan', 'Background: Employees currently lack opportunities to practise English at work.', 'Bối cảnh: Nhân viên hiện thiếu cơ hội luyện tiếng Anh ở nơi làm việc.'],
          ['Lan', 'Proposal: We propose launching a weekly speaking club.', 'Đề xuất: Chúng tôi đề xuất lập câu lạc bộ nói hằng tuần.'],
          ['Lan', 'Expected benefits include improved confidence and better client communication. A pilot last year showed a thirty percent improvement.', 'Lợi ích dự kiến gồm tăng sự tự tin và giao tiếp khách hàng tốt hơn. Một thử nghiệm năm ngoái cho thấy cải thiện ba mươi phần trăm.'],
          ['Lan', 'The estimated cost is approximately two thousand dollars per year.', 'Chi phí ước tính khoảng hai nghìn đô mỗi năm.'],
          ['Lan', 'Next steps: If approved, we will start in January.', 'Bước tiếp theo: Nếu được duyệt, chúng tôi sẽ bắt đầu vào tháng Một.']
        ], G('Chi phí ước tính là bao nhiêu?', 'Khoảng 2.000 đô mỗi năm', ['Khoảng 200 đô', 'Khoảng 20.000 đô'], 'Lan viết “approximately two thousand dollars per year”.')),
        PH(['background', 'proposalsec', 'benefits', 'cost', 'nextsteps', 'evidence']),
        OD('Sắp xếp các mục của đề xuất theo thứ tự hợp lý.', [['Lan', 'Background: Employees lack opportunities to practise English.'], ['Lan', 'Proposal: We propose launching a weekly speaking club.'], ['Lan', 'Expected benefits include improved confidence.'], ['Lan', 'Next steps: If approved, we will start in January.']], 'Bối cảnh → đề xuất → lợi ích → bước tiếp theo.'),
        F('We ___ launching a weekly speaking club.', 'propose', ['proposal', 'proposing to'], '“Propose + V-ing”.'),
        Q('Nghe và chọn bước tiếp theo.', 'Bắt đầu vào tháng Một nếu được duyệt', ['Bắt đầu ngay', 'Hủy đề xuất'], 'Lan viết “If approved, we will start in January”.', { listen: 'Next steps: If approved, we will start in January.' }),
        M([['Background', 'bối cảnh'], ['Proposal', 'đề xuất'], ['Benefits', 'lợi ích'], ['Next steps', 'bước tiếp theo']], 'Nối mục của đề xuất với nghĩa.'),
        O('Sắp xếp: “Chi phí ước tính khoảng hai nghìn đô mỗi năm.”', 'The estimated cost is approximately two thousand dollars per year.'),
        P('Viết đề xuất 5 câu: bối cảnh, đề xuất, lợi ích, chi phí và bước tiếp theo.', [[/\b(background|currently|at the moment|at present|lack)\b/i, 'Bối cảnh.'], [/\b(we propose|i propose|proposal)\b/i, 'Đề xuất: We propose…'], [/\b(benefits?|include|improve)\b/i, 'Lợi ích.'], [/\b(cost|budget|approximately|estimated)\b/i, 'Chi phí.'], [/\b(next steps?|if approved|we will start)\b/i, 'Bước tiếp theo.']], 'Currently, staff lack time to practise. We propose a weekly workshop. The benefits include better skills. The estimated cost is approximately one thousand dollars. Next steps: if approved, we will start in March.', 'Bối cảnh → đề xuất → lợi ích → chi phí → bước tiếp.', { minSentences: 5, uses: ['proposalsec', 'nextsteps'] })
      ]),

    L('4.6.4', 'Mạch lạc đoạn văn và nhấn mạnh', 'Tôi có thể viết đoạn văn mạch lạc và nhấn mạnh ý quan trọng.', 'c46b',
      'Lan chỉnh một đoạn văn dài thành đoạn mạch lạc: câu chủ đề, câu minh họa, câu nối ý; và dùng cấu trúc nhấn mạnh cho thông tin quan trọng nhất.',
      [
        I('topicsentence', 'The main problem is a lack of speaking practice.', 'Vấn đề chính là thiếu luyện nói.', 'i46_topicsentence', 'Câu chủ đề nêu ý chính của đoạn.', { key: 'main problem', sit: 'Bạn viết câu chủ đề của đoạn.' }),
        I('cleft', 'What we need is a regular, structured programme.', 'Điều chúng ta cần là một chương trình đều đặn, có cấu trúc.', 'i46_cleft', 'Câu chẻ: What + S + V + is…', { key: 'What we need', sit: 'Bạn nhấn mạnh điều cần nhất.' }),
        I('itis', 'It is consistency that makes the difference.', 'Chính sự nhất quán tạo nên khác biệt.', 'i46_itis', 'Câu chẻ: It is + yếu tố + that…', { key: 'It is' }),
        I('forinstance', 'For instance, employees who practise weekly improve twice as fast.', 'Chẳng hạn, nhân viên luyện hằng tuần tiến bộ nhanh gấp đôi.', 'i46_forinstance', 'Ví dụ minh họa.', { key: 'For instance' }),
        I('inaddition', 'In addition, regular practice builds confidence.', 'Ngoài ra, luyện tập đều đặn xây dựng sự tự tin.', 'i46_inaddition', 'Từ nối thêm ý.', { key: 'In addition' }),
        I('thusit', 'Thus, the programme would pay for itself within a year.', 'Do đó chương trình sẽ tự hoàn vốn trong một năm.', 'i46_thusit', '“Thus” = do đó (trang trọng).', { key: 'Thus', sit: 'Bạn kết luận hệ quả cuối đoạn.' })
      ],
      [
        D([
          ['Lan', 'The main problem is a lack of speaking practice.', 'Vấn đề chính là thiếu luyện nói.'],
          ['Lan', 'For instance, employees who practise weekly improve twice as fast.', 'Chẳng hạn, nhân viên luyện hằng tuần tiến bộ nhanh gấp đôi.'],
          ['Lan', 'In addition, regular practice builds confidence.', 'Ngoài ra, luyện đều đặn xây dựng tự tin.'],
          ['Lan', 'It is consistency that makes the difference. What we need is a regular, structured programme.', 'Chính sự nhất quán tạo khác biệt. Điều chúng ta cần là một chương trình đều đặn, có cấu trúc.'],
          ['Lan', 'Thus, the programme would pay for itself within a year.', 'Do đó chương trình sẽ tự hoàn vốn trong một năm.']
        ], G('Lan nhấn mạnh điều gì tạo khác biệt?', 'Sự nhất quán', ['Chi phí thấp', 'Giáo viên giỏi'], 'Lan nói “It is consistency that makes the difference”.')),
        PH(['topicsentence', 'cleft', 'itis', 'forinstance', 'inaddition', 'thusit']),
        Q('Câu nào là câu chủ đề của đoạn?', 'The main problem is a lack of speaking practice.', ['For instance, employees improve twice as fast.', 'Thus, the programme would pay for itself.'], 'Câu chủ đề nêu ý chính, đứng đầu đoạn.'),
        F('___ we need is a regular, structured programme.', 'What', ['That', 'Which'], 'Câu chẻ: What we need is…'),
        F('It is consistency ___ makes the difference.', 'that', ['what', 'who'], 'Câu chẻ: It is + yếu tố + that.'),
        Q('Nghe và chọn chương trình tự hoàn vốn trong bao lâu.', 'Một năm', ['Một tháng', 'Hai năm'], 'Lan nói “within a year”.', { listen: 'Thus, the programme would pay for itself within a year.' }),
        OD('Sắp xếp thành đoạn văn mạch lạc.', [['Lan', 'The main problem is a lack of speaking practice.'], ['Lan', 'For instance, weekly practice doubles the speed of improvement.'], ['Lan', 'In addition, it builds confidence.'], ['Lan', 'Thus, the programme is worth the cost.']], 'Câu chủ đề → ví dụ → thêm ý → kết luận.'),
        O('Sắp xếp: “Điều chúng ta cần là một chương trình đều đặn, có cấu trúc.”', 'What we need is a regular, structured programme.'),
        P('Viết đoạn văn 4–5 câu về một vấn đề bạn quan tâm: có câu chủ đề, ví dụ, ý thêm, một câu nhấn mạnh (What… is / It is… that) và kết luận.', [[/\b(the (main|key) (problem|issue|point)|the biggest)\b/i, 'Câu chủ đề: The main problem is…'], [/\b(for (instance|example))\b/i, 'Ví dụ: For instance…'], [/\b(in addition|moreover|furthermore|also)\b/i, 'Thêm ý: In addition…'], [/\bwhat\s+\w+\s+\w*\s*is\b|\bit is\s+\w+.*\bthat\b/i, 'Câu nhấn mạnh: What we need is… / It is … that…'], [/\b(thus|therefore|as a result|in conclusion)\b/i, 'Kết luận: Thus…']], 'The main problem is traffic. For instance, buses are often late. In addition, roads are crowded. What we need is a better public transport system. Thus, cities should invest in buses.', 'Chủ đề → ví dụ → thêm ý → nhấn mạnh → kết.', { minSentences: 5, uses: ['topicsentence', 'cleft'] })
      ]),

    L('4.6.5', 'Trả lời câu hỏi khó sau bài trình bày', 'Tôi có thể trả lời câu hỏi thử thách một cách bình tĩnh, ngoại giao và có cấu trúc.', 'c46a',
      'Sau khi trình bày đề xuất, ban lãnh đạo hỏi những câu khó về chi phí và rủi ro. Lan trả lời có cấu trúc: công nhận, trả lời, bổ sung.',
      [
        I('fairpoint', 'That’s a fair point, and I’m glad you raised it.', 'Đó là một ý hợp lý, và mình mừng vì bạn nêu ra.', 'i46_fairpoint', 'Công nhận câu hỏi trước khi trả lời.', { key: 'fair point', sit: 'Bạn công nhận một câu hỏi khó.' }),
        I('toanswer', 'To answer your question directly, the cost is lower than the current alternative.', 'Để trả lời trực tiếp, chi phí thấp hơn phương án hiện tại.', 'i46_toanswer', 'Trả lời thẳng vào câu hỏi.', { key: 'directly' }),
        I('letmeadd', 'Let me add that we’ve already tested this approach.', 'Để mình bổ sung rằng chúng tôi đã thử nghiệm cách này.', 'i46_letmeadd', 'Bổ sung thông tin hỗ trợ.', { key: 'add' }),
        I('byname', 'I don’t have the exact figure to hand, but I’ll confirm it by tomorrow.', 'Mình không có sẵn con số chính xác, nhưng sẽ xác nhận vào ngày mai.', 'i46_byname', '“To hand” = trong tầm tay.', { key: 'to hand', sit: 'Bạn chưa có số chính xác nhưng sẽ xác nhận sau.' }),
        I('concerned', 'I understand you’re concerned about the risk. Let me address that.', 'Mình hiểu bạn lo về rủi ro. Để mình giải đáp.', 'i46_concerned', '“Address” = giải quyết/giải đáp.', { key: 'address' }),
        I('summarise', 'To sum up, the benefits outweigh the risks.', 'Tóm lại, lợi ích lớn hơn rủi ro.', 'i46_summarise', 'Kết thúc câu trả lời bằng tóm tắt ngắn.', { key: 'sum up' })
      ],
      [
        D([
          ['Director', 'How can you be sure this will work? It sounds expensive.', 'Làm sao bạn chắc điều này sẽ hiệu quả? Nghe có vẻ đắt.'],
          ['Lan', 'That’s a fair point, and I’m glad you raised it. To answer your question directly, the cost is lower than the current alternative.', 'Đó là ý hợp lý, mình mừng vì bạn nêu ra. Để trả lời trực tiếp, chi phí thấp hơn phương án hiện tại.'],
          ['Director', 'Do you have the exact figure?', 'Bạn có con số chính xác không?'],
          ['Lan', 'I don’t have the exact figure to hand, but I’ll confirm it by tomorrow.', 'Mình không có sẵn con số chính xác, nhưng sẽ xác nhận vào ngày mai.'],
          ['Director', 'I’m concerned about the risk.', 'Tôi lo về rủi ro.'],
          ['Lan', 'I understand. Let me add that we’ve already tested this approach. To sum up, the benefits outweigh the risks.', 'Mình hiểu. Để mình bổ sung rằng chúng tôi đã thử cách này. Tóm lại, lợi ích lớn hơn rủi ro.']
        ], G('Lan hứa gì về con số chính xác?', 'Xác nhận vào ngày mai', ['Gửi ngay', 'Không cung cấp'], 'Lan nói “I’ll confirm it by tomorrow”.')),
        PH(['fairpoint', 'toanswer', 'letmeadd', 'byname', 'concerned', 'summarise']),
        OD('Sắp xếp thành cách trả lời câu hỏi khó có cấu trúc.', [['Director', 'It sounds expensive.'], ['Lan', 'That’s a fair point.'], ['Lan', 'To answer directly, the cost is lower than the alternative.'], ['Lan', 'To sum up, the benefits outweigh the risks.']], 'Công nhận → trả lời thẳng → tóm lại.'),
        Q('Bạn chưa có con số chính xác. Cách trả lời nào tốt nhất?', 'I don’t have the exact figure to hand, but I’ll confirm it by tomorrow.', [['It’s about a million. Trust me.', 'Bịa số liệu.'], ['I can’t answer that.', 'Cụt và không có hành động tiếp.']], 'Nói thật + cam kết hành động.'),
        F('Let me ___ that we’ve already tested this approach.', 'add', ['adds', 'adding'], '“Let me add…”'),
        Q('Nghe và chọn kết luận của Lan.', 'Lợi ích lớn hơn rủi ro', ['Rủi ro lớn hơn lợi ích', 'Chưa đủ dữ liệu'], 'Lan nói “the benefits outweigh the risks”.', { listen: 'To sum up, the benefits outweigh the risks.' }),
        O('Sắp xếp: “Mình hiểu bạn lo về rủi ro. Để mình giải đáp.”', 'I understand you’re concerned about the risk. Let me address that.'),
        S(['That’s a fair point, and I’m glad you raised it.', 'I’ll confirm it by tomorrow.', 'To sum up, the benefits outweigh the risks.']),
        P('Một người hỏi: “Isn’t this too expensive?” Viết 4 câu trả lời: công nhận, trả lời thẳng, bổ sung và tóm lại.', [[/\b(fair point|good question|i understand|i see why|that['’]?s a valid)\b/i, 'Công nhận.'], [/\b(to answer|the cost|actually|in fact)\b/i, 'Trả lời thẳng.'], [/\b(let me add|in addition|also|we['’]?ve (already )?(tested|piloted))\b/i, 'Bổ sung.'], [/\b(to sum up|in short|overall|in conclusion)\b/i, 'Tóm lại.']], 'That’s a fair point. To answer directly, the cost is lower than the alternative. Let me add that we’ve already tested it. To sum up, it is worth it.', 'Công nhận → trả lời → bổ sung → tóm lại.', { minSentences: 4, uses: ['fairpoint', 'summarise'] })
      ])
  ],
  task: T({
    title: 'Viết đề xuất ngắn, trình bày và trả lời câu hỏi',
    goal: 'Viết email kèm đề xuất ngắn, trình bày điểm chính và trả lời câu hỏi khó một cách chuyên nghiệp.',
    scene: 'c46b',
    profile: ['Đề xuất: câu lạc bộ nói tiếng Anh nội bộ hằng tuần', 'Chi phí: khoảng 2.000 đô/năm', 'Lợi ích: tự tin hơn, giao tiếp khách tốt hơn', 'Bằng chứng: thử nghiệm năm ngoái tăng 30% tự tin', 'Bắt đầu: tháng Một nếu được duyệt'],
    setup: 'Bạn đang trình bày đề xuất trước ông Harris (giám đốc). Hãy chọn câu bạn nói theo thẻ.',
    turns: [
      { npc: 'Please summarise your proposal in a few sentences.', vi: 'Ông Harris xin tóm tắt đề xuất.', opts: [ok('We propose launching a weekly speaking club, because employees currently lack opportunities to practise English.', 'Đề xuất rõ, có lý do.'), mid('Speaking club. Weekly.', 'Quá ngắn.'), bad('We propose cancelling all English training.', 'Trái với thẻ.')] },
      { npc: 'What are the expected benefits?', vi: 'Ông hỏi lợi ích.', opts: [ok('Expected benefits include improved confidence and better client communication. A pilot last year showed a thirty percent improvement.', 'Lợi ích kèm bằng chứng.'), mid('People are happier.', 'Chung chung.'), bad('There are no benefits, but it’s fun.', 'Mâu thuẫn với đề xuất.')] },
      { npc: 'It sounds expensive. How much will it cost?', vi: 'Ông hỏi chi phí.', opts: [ok('That’s a fair point. The estimated cost is approximately two thousand dollars per year.', 'Công nhận và nêu số liệu đúng thẻ.'), bad('It will cost about twenty thousand dollars.', 'Thẻ ghi 2.000 đô.'), mid('It’s cheap.', 'Không có số liệu.')] },
      { npc: 'What if employees stop attending?', vi: 'Ông hỏi rủi ro.', opts: [ok('I understand your concern. To mitigate that risk, we’d keep sessions short and track attendance monthly.', 'Giải đáp rủi ro bằng biện pháp cụ thể.'), mid('They won’t.', 'Phủ nhận mà không giải thích.'), bad('Then we will cancel it.', 'Bỏ cuộc nhanh.')] },
      { npc: 'When would you start?', vi: 'Ông hỏi thời điểm bắt đầu.', opts: [ok('If approved, we will start in January. I’ll send a detailed plan by Friday. Thank you for your time.', 'Bước tiếp theo, hạn và cảm ơn.'), mid('January.', 'Đúng nhưng thiếu bước tiếp.'), bad('We will start yesterday.', 'Không hợp lý.')] }
    ],
    produce: P('Viết email 5–6 câu gửi ông Harris: tiêu đề, mục đích, lợi ích và chi phí, đính kèm và hạn phản hồi.',
      [[/\bsubject\s*:/i, 'Có dòng Subject: …'], [/\b(i['’]?m writing|i am writing)\b/i, 'Mục đích: I’m writing to…'], [/\b(benefits?|include|improve)\b/i, 'Lợi ích.'], [/\b(cost|approximately|budget)\b/i, 'Chi phí.'], [/\b(attached|attachment)\b/i, 'Đính kèm.'], [/\bby (monday|tuesday|wednesday|thursday|friday)\b/i, 'Hạn phản hồi: by Friday.']],
      'Subject: Proposal – weekly speaking club. Dear Mr Harris, I’m writing to propose a weekly speaking club. Expected benefits include improved confidence. The estimated cost is approximately two thousand dollars per year. Please find the proposal attached. Could you reply by Friday?', 'Tiêu đề → mục đích → lợi ích → chi phí → đính kèm → hạn.', { minSentences: 5 }),
    can: ['Tôi chọn được văn phong trang trọng hay thân mật theo người đọc.', 'Tôi viết được email công việc rõ ràng.', 'Tôi viết được đề xuất ngắn có cấu trúc.', 'Tôi viết đoạn mạch lạc và nhấn mạnh ý chính.', 'Tôi trả lời được câu hỏi khó một cách ngoại giao.']
  })
};
