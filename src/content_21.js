/* A2: 2.1 Kể chuyện đã xảy ra · 2.2 Du lịch và di chuyển · 2.3 Sức khỏe và lời khuyên */
CONTENT['2.1'] = {
  story: 'Sáng thứ Hai ở câu lạc bộ, mọi người kể cho nhau nghe cuối tuần của mình. Lan muốn kể lại một cách tự nhiên và hỏi thêm khi nghe người khác kể.',
  lessons: [
    L('2.1.1', 'Cuối tuần vừa rồi', 'Tôi có thể nói mình đã đi đâu và làm gì cuối tuần trước.', 'c21a',
      'Sara hỏi Lan về cuối tuần. Chú ý các động từ không theo quy tắc: go → went, have → had, see → saw.',
      [
        I('lastweekend', 'Last weekend I went to the beach.', 'Cuối tuần trước tôi đã đi biển.', 'i21_lastweekend', '“Go” → “went” (bất quy tắc). Mốc thời gian quá khứ: last weekend, yesterday, last week.', { key: 'went', sit: 'Bạn muốn nói cuối tuần trước bạn đi biển.' }),
        I('hadlunch', 'We had lunch at a small restaurant.', 'Chúng tôi ăn trưa ở một nhà hàng nhỏ.', 'i21_hadlunch', '“Have” → “had”. “Had lunch” = đã ăn trưa.', { key: 'had' }),
        I('sawfilm', 'On Sunday I saw a film with my sister.', 'Chủ nhật tôi đã xem phim với chị gái.', 'i21_sawfilm', '“See” → “saw”. Với phim: see a film / watch a film đều được.', { key: 'saw', sit: 'Bạn xem phim với chị gái vào Chủ nhật.' }),
        I('yesterday', 'Yesterday I stayed at home all day.', 'Hôm qua tôi ở nhà cả ngày.', 'i21_yesterday', '“Stay” → “stayed” (thêm -ed). “All day” = cả ngày.', { key: 'Yesterday' }),
        I('rest', 'It was a really relaxing weekend.', 'Đó là một cuối tuần rất thư giãn.', 'i21_rest', '“Was/were” là quá khứ của “is/are”. “Relaxing” = mang lại cảm giác thư giãn.', { key: 'was' })
      ],
      [
        D([
          ['Sara', 'Hi Lan! How was your weekend?', 'Chào Lan! Cuối tuần của bạn thế nào?'],
          ['Lan', 'It was really relaxing. On Saturday I went to the beach with my family.', 'Rất thư giãn. Thứ Bảy mình đi biển với gia đình.'],
          ['Sara', 'Nice! What did you do there?', 'Thích nhỉ! Bạn làm gì ở đó?'],
          ['Lan', 'We swam a bit and had lunch at a small restaurant.', 'Chúng mình bơi một chút và ăn trưa ở một nhà hàng nhỏ.'],
          ['Sara', 'And on Sunday?', 'Còn Chủ nhật?'],
          ['Lan', 'I stayed at home and saw a film.', 'Mình ở nhà và xem một bộ phim.']
        ], G('Lan làm gì vào Chủ nhật?', 'Ở nhà xem phim', ['Đi biển', 'Đi làm'], 'Lan nói “I stayed at home and saw a film.”')),
        PH(['lastweekend', 'hadlunch', 'sawfilm', 'yesterday', 'rest']),
        M([['go', 'went'], ['have', 'had'], ['see', 'saw'], ['be (is)', 'was']], 'Nối động từ nguyên mẫu với dạng quá khứ.'),
        F('Last weekend I ___ to the beach. (go)', 'went', [], '“Go” là động từ bất quy tắc: go → went.'),
        Q('Nghe và chọn: Lan ăn trưa ở đâu?', 'Nhà hàng nhỏ', ['Ở nhà', 'Ở bãi biển'], 'Lan nói “had lunch at a small restaurant”.', { listen: 'We swam a bit and had lunch at a small restaurant.' }),
        Q('Kể chuyện đã xảy ra hôm qua. Câu nào đúng?', 'Yesterday I stayed at home.', [['Yesterday I stay at home.', 'Mốc quá khứ cần động từ quá khứ: stayed.'], ['Yesterday I am at home.', 'Hôm qua là quá khứ, dùng “was” hoặc “stayed”.']], 'Có mốc quá khứ → động từ ở quá khứ.'),
        O('Sắp xếp: “Cuối tuần trước tôi đi biển.”', 'Last weekend I went to the beach.'),
        P('Viết 3 câu kể cuối tuần trước của bạn (có thể tưởng tượng), dùng ít nhất một động từ bất quy tắc: went, had, saw.', [[/\b(went|had|saw|ate|met|bought|made|took)\b/i, 'Dùng một động từ bất quy tắc: went / had / saw…'], [/\b(last weekend|yesterday|on saturday|on sunday|last week)\b/i, 'Thêm mốc thời gian: Last weekend / On Saturday…']], 'Last weekend I went to my friend’s house. We had dinner together. On Sunday I saw a film.', 'Mỗi câu một việc, bắt đầu bằng mốc thời gian.', { minSentences: 3, uses: ['lastweekend', 'hadlunch'] })
      ]),

    L('2.1.2', 'Động từ có quy tắc', 'Tôi có thể kể việc đã làm bằng các động từ thêm -ed.', 'c21b',
      'Tom kể cho Lan nghe một ngày bận rộn ở nhà. Hầu hết động từ của anh chỉ thêm -ed.',
      [
        I('cooked', 'I cooked dinner for my family.', 'Tôi đã nấu bữa tối cho gia đình.', 'i21_cooked', 'Thêm -ed: cook → cooked, watch → watched, visit → visited.', { key: 'cooked', sit: 'Bạn đã nấu bữa tối cho gia đình.' }),
        I('watched', 'We watched a football match on TV.', 'Chúng tôi đã xem một trận bóng đá trên TV.', 'i21_watched', 'Với TV dùng “watch”, không dùng “see”.', { key: 'watched' }),
        I('visited', 'My aunt visited us in the afternoon.', 'Buổi chiều dì tôi đến thăm chúng tôi.', 'i21_visited', '“Visit” → “visited” (đọc /ˈvɪzɪtɪd/). Âm -ed cuối từ thay đổi theo từ.', { key: 'visited' }),
        I('studied', 'I studied English for two hours.', 'Tôi đã học tiếng Anh hai tiếng.', 'i21_studied', 'Động từ kết thúc bằng phụ âm + y đổi thành -ied: study → studied.', { key: 'studied', sit: 'Bạn đã học tiếng Anh hai tiếng.' }),
        I('stopped', 'We stopped at a cafe on the way home.', 'Chúng tôi dừng ở một quán cà phê trên đường về.', 'i21_stopped', 'Một số động từ gấp đôi phụ âm cuối: stop → stopped. “On the way home” = trên đường về nhà.', { key: 'stopped' })
      ],
      [
        D([
          ['Lan', 'Tom, did you have a busy Saturday?', 'Tom, thứ Bảy bạn có bận không?'],
          ['Tom', 'Yes! I studied English for two hours in the morning.', 'Có! Buổi sáng mình học tiếng Anh hai tiếng.'],
          ['Lan', 'Great. And in the afternoon?', 'Hay quá. Còn buổi chiều?'],
          ['Tom', 'My aunt visited us. I cooked dinner for the family.', 'Dì mình đến thăm. Mình nấu bữa tối cho cả nhà.'],
          ['Lan', 'Wow. And after dinner?', 'Chà. Còn sau bữa tối?'],
          ['Tom', 'We watched a football match on TV.', 'Chúng mình xem một trận bóng đá trên TV.']
        ], G('Tom học tiếng Anh vào lúc nào?', 'Buổi sáng', ['Buổi chiều', 'Buổi tối'], 'Tom nói “in the morning”.')),
        PH(['cooked', 'watched', 'visited', 'studied', 'stopped']),
        F('I ___ English for two hours. (study)', 'studied', [], 'Study → studied: đổi y thành -ied.'),
        F('We ___ a football match on TV. (watch)', 'watched', [], 'Watch → watched.'),
        Q('Chọn câu đúng.', 'My aunt visited us.', [['My aunt visit us.', 'Việc đã xảy ra cần dạng quá khứ: visited.'], ['My aunt visiting us.', 'Dạng -ing không dùng một mình để nói việc đã xảy ra.']], 'Quá khứ đơn: động từ + -ed.'),
        Q('Nghe và chọn việc Tom làm vào buổi sáng.', 'Học tiếng Anh', ['Nấu ăn', 'Xem bóng đá'], 'Tom nói “I studied English for two hours in the morning.”', { listen: 'I studied English for two hours in the morning.' }),
        M([['Việc ở nhà tối qua', 'We watched TV.'], ['Một người đến chơi', 'My aunt visited us.'], ['Nấu bữa ăn', 'I cooked dinner.'], ['Dừng lại giữa đường', 'We stopped at a cafe.']], 'Nối tình huống với câu tiếng Anh.'),
        S(['I cooked dinner for my family.', 'We watched a football match on TV.', 'I studied English for two hours.']),
        P('Viết 3 câu kể về một ngày bận của bạn, dùng ít nhất hai động từ thêm -ed.', [[/\b\w+ed\b/i, 'Dùng động từ thêm -ed: cooked, watched, studied…'], [/\b(yesterday|last|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|this morning|in the (morning|afternoon|evening))\b/i, 'Thêm mốc thời gian: yesterday / in the morning…']], 'Yesterday I studied English in the morning. I cooked lunch. In the evening I watched TV.', 'Gần như mọi động từ đều chỉ thêm -ed; chỉ vài động từ thường gặp là bất quy tắc.', { minSentences: 3, uses: ['cooked', 'studied'] })
      ]),

    L('2.1.3', 'Câu hỏi và phủ định với did', 'Tôi có thể hỏi và nói việc không xảy ra trong quá khứ.', 'c21a',
      'Anna hỏi các thành viên mới có đến buổi họp tuần trước không. Ai cũng trả lời bằng “Did you…?” và “I didn’t…”.',
      [
        I('didyougo', 'Did you go to the meeting last Friday?', 'Thứ Sáu tuần trước bạn có đi họp không?', 'i21_didyougo', 'Hỏi quá khứ: Did + chủ ngữ + động từ nguyên mẫu (go, không phải went).', { key: 'Did', sit: 'Bạn muốn hỏi bạn mình có đi họp thứ Sáu tuần trước không.' }),
        I('yesididnt', 'Yes, I did. / No, I didn’t.', 'Có, mình có. / Không, mình không.', 'i21_yesididnt', 'Trả lời ngắn dùng “did / didn’t”, không lặp lại động từ.', { key: 'didn’t' }),
        I('ididntgo', 'I didn’t go because I was ill.', 'Tôi không đi vì tôi bị ốm.', 'i21_ididntgo', 'Phủ định: didn’t + động từ nguyên mẫu. “Because” nêu lý do.', { key: 'didn’t', sit: 'Bạn không đi vì bị ốm.' }),
        I('whatdidyou', 'What did you do after class?', 'Sau giờ học bạn đã làm gì?', 'i21_whatdidyou', 'What + did + chủ ngữ + động từ nguyên mẫu?', { key: 'What did' }),
        I('whendid', 'When did you arrive?', 'Bạn đến lúc nào?', 'i21_whendid', 'Cách hỏi thời điểm của một việc đã xảy ra. Trả lời: At six. / Yesterday morning.', { key: 'When did' })
      ],
      [
        D([
          ['Anna', 'Tom, did you go to the meeting last Friday?', 'Tom, thứ Sáu tuần trước bạn có đi họp không?'],
          ['Tom', 'No, I didn’t. I was ill.', 'Không. Mình bị ốm.'],
          ['Anna', 'Oh no! Did you see a doctor?', 'Ôi không! Bạn có đi khám bác sĩ không?'],
          ['Tom', 'Yes, I did. I went on Saturday morning.', 'Có. Mình đi vào sáng thứ Bảy.'],
          ['Anna', 'And when did you start to feel better?', 'Và bạn bắt đầu khỏe hơn từ khi nào?'],
          ['Tom', 'On Sunday. I didn’t go out, I just rested.', 'Từ Chủ nhật. Mình không đi đâu, chỉ nghỉ ngơi.']
        ], G('Vì sao Tom không đi họp?', 'Anh ấy bị ốm', ['Anh ấy bận việc', 'Anh ấy quên'], 'Tom nói “I was ill.”')),
        PH(['didyougo', 'yesididnt', 'ididntgo', 'whatdidyou', 'whendid']),
        Q('Chọn câu hỏi đúng.', 'Did you go to the meeting?', [['Did you went to the meeting?', 'Sau “did”, động từ trở về nguyên mẫu: go.'], ['Do you went to the meeting?', 'Hỏi quá khứ dùng “did”, không dùng “do + went”.']], 'Did + động từ nguyên mẫu.'),
        F('I didn’t ___ out. (go)', 'go', ['went', 'going'], 'Sau “didn’t” dùng nguyên mẫu: go.'),
        OD('Sắp xếp thành hỏi đáp quá khứ.', [['Anna', 'Did you see a doctor?'], ['Tom', 'Yes, I did.'], ['Anna', 'When did you go?'], ['Tom', 'On Saturday morning.']], 'Hỏi có/không bằng Did; hỏi thời điểm bằng When did.'),
        Q('Nghe và chọn: Tom bắt đầu khỏe hơn khi nào?', 'Chủ nhật', ['Thứ Sáu', 'Thứ Bảy'], 'Tom nói “On Sunday.”', { listen: 'On Sunday. I didn’t go out, I just rested.' }),
        O('Sắp xếp: “Sau giờ học bạn đã làm gì?”', 'What did you do after class?'),
        P('Viết 3 câu: một câu hỏi “Did you…?”, một câu trả lời với “I didn’t…” và một câu giải thích bằng because.', [[/\bdid\s+you\s+\w+.*\?/i, 'Hỏi: Did you … ?'], [/\bi\s+(didn['’]?t|did not)\s+\w+/i, 'Trả lời phủ định: I didn’t …'], [/\bbecause\b/i, 'Giải thích: because …']], 'Did you go to the party? No, I didn’t go because I was tired.', 'Mỗi câu một chức năng: hỏi, từ chối, lý do.', { minSentences: 2, uses: ['didyougo', 'ididntgo'] })
      ]),

    L('2.1.4', 'Kể về kỳ nghỉ', 'Tôi có thể kể một chuyến đi: đi đâu, ở đâu, thấy thế nào.', 'c21b',
      'Mai cho Lan xem ảnh chuyến đi Đà Lạt. Lan hỏi từng chi tiết, còn Mai kể lại bằng quá khứ.',
      [
        I('wherewent', 'Where did you go on holiday?', 'Kỳ nghỉ bạn đã đi đâu?', 'i21_wherewent', 'Cách mở đầu quen thuộc khi hỏi về chuyến đi.', { key: 'holiday', sit: 'Bạn muốn hỏi bạn mình đã đi đâu trong kỳ nghỉ.' }),
        I('wentto', 'We went to Da Lat for three days.', 'Chúng tôi đã đi Đà Lạt ba ngày.', 'i21_wentto', '“For three days” = trong ba ngày (khoảng thời gian).', { key: 'for' }),
        I('stayedin', 'We stayed in a small hotel near the lake.', 'Chúng tôi ở một khách sạn nhỏ gần hồ.', 'i21_stayedin', '“Stay in a hotel”: ở khách sạn. “Near the lake”: gần hồ.', { key: 'stayed', sit: 'Bạn muốn nói mình ở khách sạn nhỏ gần hồ.' }),
        I('howwas', 'How was the trip?', 'Chuyến đi thế nào?', 'i21_howwas', 'Hỏi cảm nhận. Trả lời: It was great / amazing / tiring.', { key: 'How was' }),
        I('weather', 'The weather was cold, but the people were friendly.', 'Thời tiết lạnh nhưng người dân thân thiện.', 'i21_weather', 'Danh từ số nhiều đi với “were”: the people were friendly.', { key: 'were' })
      ],
      [
        D([
          ['Lan', 'Wow, nice photos! Where did you go?', 'Chà, ảnh đẹp quá! Bạn đã đi đâu?'],
          ['Mai', 'We went to Da Lat for three days.', 'Chúng mình đã đi Đà Lạt ba ngày.'],
          ['Lan', 'Where did you stay?', 'Bạn ở đâu?'],
          ['Mai', 'We stayed in a small hotel near the lake.', 'Chúng mình ở một khách sạn nhỏ gần hồ.'],
          ['Lan', 'How was the trip?', 'Chuyến đi thế nào?'],
          ['Mai', 'It was great. The weather was cold, but the people were really friendly.', 'Rất tuyệt. Thời tiết lạnh nhưng mọi người rất thân thiện.']
        ], G('Chuyến đi kéo dài bao lâu?', 'Ba ngày', ['Một tuần', 'Hai ngày'], 'Mai nói “for three days”.')),
        PH(['wherewent', 'wentto', 'stayedin', 'howwas', 'weather']),
        F('The weather ___ cold. (be)', 'was', ['were', 'is'], 'Weather là số ít, nên dùng “was”.'),
        F('The people ___ friendly. (be)', 'were', [], 'People là số nhiều, nên dùng “were”.'),
        M([['Bạn đã ở đâu?', 'Where did you stay?'], ['Chuyến đi thế nào?', 'How was the trip?'], ['Bạn đã đi đâu?', 'Where did you go?'], ['Chúng tôi ở khách sạn nhỏ.', 'We stayed in a small hotel.']], 'Nối câu hỏi/đáp về kỳ nghỉ.'),
        Q('Nghe và chọn: Mai ở khách sạn gần đâu?', 'Gần hồ', ['Gần biển', 'Gần ga'], 'Mai nói “near the lake”.', { listen: 'We stayed in a small hotel near the lake.' }),
        OD('Sắp xếp thành cuộc kể về kỳ nghỉ.', [['Lan', 'Where did you go on holiday?'], ['Mai', 'We went to Da Lat.'], ['Lan', 'How was it?'], ['Mai', 'It was great.']], 'Hỏi đi đâu → hỏi cảm nhận → trả lời.'),
        P('Viết 3 câu kể về một chuyến đi (có thể tưởng tượng): đi đâu, ở đâu và thấy thế nào.', [[/\b(went|travelled|traveled|visited)\b/i, 'Nói bạn đi đâu: We went to…'], [/\bstayed\b/i, 'Nói bạn ở đâu: We stayed in…'], [/\b(was|were)\s+\w+/i, 'Nói cảm nhận: It was…']], 'We went to Da Lat. We stayed in a small hotel. It was great.', 'Đi đâu → ở đâu → cảm nhận: ba câu là một đoạn kể ngắn đủ ý.', { minSentences: 3, uses: ['wentto', 'stayedin'] })
      ]),

    L('2.1.5', 'Hỏi tiếp và phản hồi khi nghe kể', 'Tôi có thể phản hồi và hỏi thêm để người kia kể tiếp.', 'c21a',
      'Lan nghe Ben kể về chuyến đi Hà Nội. Thay vì chỉ nghe, cô phản hồi và hỏi thêm khiến câu chuyện sôi nổi hơn.',
      [
        I('really', 'Really? That sounds amazing!', 'Thật à? Nghe tuyệt quá!', 'i21_really', 'Phản hồi cảm xúc làm người kể thấy được quan tâm.', { key: 'Really', sit: 'Bạn muốn phản hồi nhiệt tình khi nghe bạn kể.' }),
        I('whodid', 'Who did you go with?', 'Bạn đã đi với ai?', 'i21_whodid', 'Câu hỏi tiếp rất thường dùng. Giới từ “with” ở cuối câu.', { key: 'with' }),
        I('howlongwas', 'How long did you stay there?', 'Bạn ở đó bao lâu?', 'i21_howlongwas', '“How long did you…?” hỏi khoảng thời gian.', { key: 'long' }),
        I('whatwasbest', 'What was the best part?', 'Phần nào hay nhất?', 'i21_whatwasbest', 'Câu hỏi mở giúp người kia kể điều họ thích nhất.', { key: 'best', sit: 'Bạn muốn hỏi bạn mình thích điều gì nhất ở chuyến đi.' }),
        I('mustbe', 'Oh, that must have been tiring.', 'Ồ, chắc là mệt lắm.', 'i21_mustbe', 'Cách an ủi/đồng cảm khi nghe kể chuyện vất vả. Chấp nhận dùng nguyên cụm lúc này.', { key: 'tiring' })
      ],
      [
        D([
          ['Ben', 'I went to Hanoi last month.', 'Tháng trước mình đã đi Hà Nội.'],
          ['Lan', 'Really? Who did you go with?', 'Thật à? Bạn đi với ai?'],
          ['Ben', 'With my brother. We stayed for a week.', 'Với anh trai mình. Chúng mình ở một tuần.'],
          ['Lan', 'What was the best part?', 'Phần nào hay nhất?'],
          ['Ben', 'The food! We ate street food every day. But we walked a lot.', 'Đồ ăn! Ngày nào chúng mình cũng ăn đồ ăn đường phố. Nhưng đi bộ nhiều lắm.'],
          ['Lan', 'Oh, that must have been tiring. But it sounds amazing!', 'Ồ, chắc là mệt lắm. Nhưng nghe tuyệt quá!']
        ], G('Ben thích gì nhất ở chuyến đi?', 'Đồ ăn', ['Khách sạn', 'Thời tiết'], 'Ben nói “The food!”')),
        PH(['really', 'whodid', 'howlongwas', 'whatwasbest', 'mustbe']),
        Q('Bạn bè kể họ vừa đi Hà Nội. Câu hỏi tiếp nào hợp lý?', 'Who did you go with?', [['Who do you go with?', 'Việc đã qua, dùng “did you go”.'], ['Who you went with?', 'Thiếu “did” và “went” sai chỗ.']], 'Câu hỏi quá khứ dùng “did”.'),
        F('How ___ did you stay there?', 'long', ['often', 'far'], '“How long” hỏi khoảng thời gian.'),
        Q('Nghe và chọn: Ben ở Hà Nội bao lâu?', 'Một tuần', ['Một ngày', 'Một tháng'], 'Ben nói “for a week”.', { listen: 'With my brother. We stayed for a week.' }),
        OD('Sắp xếp thành cuộc trò chuyện có hỏi tiếp.', [['Ben', 'I went to Hanoi last month.'], ['Lan', 'Really? How long did you stay?'], ['Ben', 'For a week.'], ['Lan', 'That sounds amazing!']], 'Phản hồi → hỏi thêm → nhận xét.'),
        O('Sắp xếp: “Phần nào hay nhất?”', 'What was the best part?'),
        S(['Really? That sounds amazing!', 'Who did you go with?', 'What was the best part?']),
        P('Bạn của bạn nói: “I went to Da Nang last weekend.” Viết 3 câu để phản hồi và hỏi thêm hai điều.', [[/\b(really|wow|that sounds|sounds (great|fun|nice|amazing))\b/i, 'Phản hồi cảm xúc: Really? / That sounds great!'], [/\b(who|what|how|where|when)\s+did\s+you\b.*\?/i, 'Hỏi thêm: Who did you go with? / What did you do?']], 'Really? That sounds great! Who did you go with? What did you do there?', 'Hỏi tiếp làm câu chuyện dài hơn và thân thiện hơn.', { minSentences: 3, uses: ['whodid', 'whatwasbest'] })
      ])
  ],
  task: T({
    title: 'Kể về cuối tuần và trả lời câu hỏi',
    goal: 'Kể một việc đã làm cuối tuần trước và trả lời các câu hỏi tiếp theo.',
    scene: 'c21b',
    profile: ['Thứ Bảy: đi biển với gia đình', 'Ăn trưa ở nhà hàng nhỏ', 'Chủ nhật: ở nhà, xem phim', 'Cuối tuần: thư giãn'],
    setup: 'Sara hỏi bạn về cuối tuần. Hãy chọn câu bạn kể và dùng thông tin trên thẻ.',
    turns: [
      { npc: 'Hi! How was your weekend?', vi: 'Sara hỏi cuối tuần của bạn.', opts: [ok('It was relaxing. On Saturday I went to the beach with my family.', 'Trả lời cảm nhận rồi kể việc cụ thể.'), mid('Good. Beach.', 'Hiểu được nhưng quá cộc.'), bad('I go to the beach last Saturday.', 'Việc đã xảy ra cần quá khứ: went.')] },
      { npc: 'Nice! What did you do there?', vi: 'Sara hỏi bạn làm gì ở bãi biển.', opts: [ok('We swam a bit and had lunch at a small restaurant.', 'Kể thêm bằng quá khứ, khớp với thẻ.'), bad('We didn’t go to the beach.', 'Thẻ ghi bạn có đi biển.'), mid('Swim and lunch.', 'Hiểu được nhưng thiếu động từ chia quá khứ.')] },
      { npc: 'And did you go out on Sunday too?', vi: 'Sara hỏi tiếp về Chủ nhật.', opts: [ok('No, I didn’t. I stayed at home and saw a film.', 'Trả lời ngắn, rồi bổ sung việc đã làm.'), bad('Yes, I did. I went to work.', 'Thẻ ghi Chủ nhật bạn ở nhà xem phim.'), mid('No.', 'Đúng nhưng cộc, nên nói thêm bạn đã làm gì.')] },
      { npc: 'Who did you see the film with?', vi: 'Sara hỏi bạn xem phim với ai. (Hãy trả lời tự nhiên, ví dụ: một mình.)', opts: [ok('I watched it alone. It was really relaxing.', 'Trả lời rõ ràng và nối với cảm nhận.'), mid('Alone.', 'Hiểu được; nói trọn câu sẽ tự nhiên hơn.'), bad('I will watched it alone.', 'Không dùng “will” với việc đã xảy ra.')] },
      { npc: 'Sounds like a good weekend! Now it’s my turn. Ask me something.', vi: 'Sara mời bạn hỏi lại.', opts: [ok('What did you do last weekend?', 'Câu hỏi quá khứ đúng cấu trúc.'), mid('You did what last weekend?', 'Hiểu được nhưng trật tự từ chưa tự nhiên.'), bad('What did you did last weekend?', 'Sau “did” dùng nguyên mẫu: do.')] }
    ],
    produce: P('Viết 4–5 câu kể về cuối tuần trước của bạn (có thể tưởng tượng) và kết thúc bằng một câu hỏi cho Sara.',
      [[/\b(went|had|saw|ate|met|stayed|visited|watched|cooked|played|studied)\b/i, 'Dùng động từ quá khứ: went, had, watched…'], [/\b(last weekend|on saturday|on sunday|yesterday)\b/i, 'Thêm mốc thời gian: Last weekend / On Saturday…'], [/\?/, 'Kết thúc bằng một câu hỏi: What did you do last weekend?']],
      'Last weekend I went to the beach with my family. We had lunch at a small restaurant. On Sunday I stayed at home and watched a film. It was relaxing. What did you do?', 'Kể theo thứ tự thời gian rồi hỏi lại.', { minSentences: 4 }),
    can: ['Tôi kể được việc đã làm cuối tuần bằng quá khứ đơn.', 'Tôi dùng được cả động từ có quy tắc và bất quy tắc thông dụng.', 'Tôi hỏi và phủ định được bằng did / didn’t.', 'Tôi kể được một chuyến đi: đi đâu, ở đâu, thế nào.', 'Tôi phản hồi và hỏi tiếp khi nghe người khác kể.']
  })
};

CONTENT['2.2'] = {
  story: 'Lan và Mai lên kế hoạch cho một chuyến đi hai ngày đến Đà Nẵng. Họ phải mua vé, hỏi giờ tàu, đặt khách sạn và xử lý một thay đổi vào phút cuối.',
  lessons: [
    L('2.2.1', 'Mua vé và hỏi giờ', 'Tôi có thể hỏi giờ khởi hành, giá vé và mua vé.', 'c22a',
      'Lan đến quầy vé ga tàu. Cô hỏi giờ tàu đi Đà Nẵng, giá vé và quyết định chọn chuyến nào.',
      [
        I('buytickets', 'I’d like two tickets to Da Nang, please.', 'Cho tôi hai vé đi Đà Nẵng.', 'i22_buytickets', '“I’d like two tickets to + nơi đến”. Thêm “single” (một chiều) hoặc “return” (khứ hồi) nếu cần.', { key: 'tickets', sit: 'Bạn muốn mua hai vé tàu đi Đà Nẵng.' }),
        I('whattimeleave', 'What time does the next train leave?', 'Mấy giờ chuyến tàu tiếp theo khởi hành?', 'i22_whattimeleave', 'Lịch trình cố định dùng hiện tại đơn: leaves, arrives.', { key: 'leave', sit: 'Bạn muốn biết giờ chuyến tàu tiếp theo khởi hành.' }),
        I('howmuch', 'How much is a return ticket?', 'Vé khứ hồi giá bao nhiêu?', 'i22_howmuch', '“Return ticket” = vé khứ hồi (Anh). Mỹ nói “round-trip ticket”.', { key: 'How much' }),
        I('whichplatform', 'Which platform does it leave from?', 'Tàu đi từ sân ga nào?', 'i22_whichplatform', 'Giới từ “from” đứng cuối câu. “Platform” = sân ga.', { key: 'platform' }),
        I('howlongjourney', 'How long is the journey?', 'Chuyến đi mất bao lâu?', 'i22_howlongjourney', '“Journey” = hành trình. Hỏi tổng thời gian đi.', { key: 'journey' })
      ],
      [
        D([
          ['Lan', 'Hello. I’d like two return tickets to Da Nang, please.', 'Xin chào. Cho tôi hai vé khứ hồi đi Đà Nẵng.'],
          ['Clerk', 'Sure. The next train leaves at ten forty.', 'Vâng. Chuyến tàu tiếp theo khởi hành lúc 10 giờ 40.'],
          ['Lan', 'How long is the journey?', 'Hành trình mất bao lâu?'],
          ['Clerk', 'About eight hours.', 'Khoảng tám tiếng.'],
          ['Lan', 'And which platform does it leave from?', 'Và tàu đi từ sân ga nào?'],
          ['Clerk', 'Platform three. That’s sixty dollars for two.', 'Sân ga số ba. Tổng cộng sáu mươi đô cho hai vé.']
        ], G('Tàu khởi hành lúc mấy giờ?', '10:40', ['10:14', '11:00'], 'Nhân viên nói “ten forty”.')),
        PH(['buytickets', 'whattimeleave', 'howmuch', 'whichplatform', 'howlongjourney']),
        Q('Bạn muốn mua hai vé khứ hồi. Câu nào đúng?', 'I’d like two return tickets, please.', [['I’d like two return ticket, please.', 'Hai vé thì “tickets” có -s.'], ['I want buy two tickets.', 'Thiếu “to” và chưa lịch sự; nên dùng “I’d like…”.']], 'Số nhiều → tickets.'),
        F('Which platform does it leave ___?', 'from', ['to', 'at'], 'Cụm “leave from”: tàu rời từ sân ga nào.'),
        Q('Nghe và chọn sân ga.', 'Sân ga số 3', ['Sân ga số 13', 'Sân ga số 30'], 'Nhân viên nói “Platform three.”', { listen: 'Platform three. That’s sixty dollars for two.' }),
        O('Sắp xếp: “Mấy giờ chuyến tàu tiếp theo khởi hành?”', 'What time does the next train leave?'),
        OD('Sắp xếp thành cuộc mua vé.', [['Lan', 'I’d like two tickets to Da Nang, please.'], ['Clerk', 'Single or return?'], ['Lan', 'Return, please.'], ['Clerk', 'That’s sixty dollars.']], 'Nói nơi đến → chọn loại vé → trả tiền.'),
        P('Viết 2 câu ở quầy vé: mua vé đến một nơi và hỏi giờ khởi hành.', [[/\b(i['’]?d like|can i have|could i have)\b.*\bticket/i, 'Mua vé: I’d like two tickets to …'], [/\bwhat time\b.*\b(leave|depart|go)\b|\bwhen does\b/i, 'Hỏi giờ: What time does the train leave?']], 'I’d like two tickets to Hue, please. What time does the next train leave?', 'Nói rõ nơi đến, số vé, rồi hỏi giờ.', { uses: ['buytickets', 'whattimeleave'] })
      ]),

    L('2.2.2', 'Nghe thông báo ở ga và sân bay', 'Tôi có thể nghe thông báo ngắn và hiểu giờ, cổng và thay đổi.', 'c22b',
      'Lan và Mai đang đợi tàu. Loa thông báo vài tin: tàu đến muộn, đổi sân ga. Các câu thông báo thường dài hơn bạn nghĩ, nhưng chỉ vài từ khóa cần chú ý.',
      [
        I('delayed', 'The train to Da Nang is delayed by twenty minutes.', 'Tàu đi Đà Nẵng bị chậm hai mươi phút.', 'i22_delayed', '“Delayed” = bị hoãn/chậm. “By twenty minutes” = chậm bao nhiêu.', { key: 'delayed', sit: 'Bạn nghe thông báo tàu chậm 20 phút.' }),
        I('platformchange', 'Please go to platform five.', 'Xin hãy đến sân ga số năm.', 'i22_platformchange', 'Thông báo thường dùng “Please + động từ”.', { key: 'Please' }),
        I('boarding', 'Passengers can now board at gate twelve.', 'Hành khách có thể lên máy bay ở cổng mười hai.', 'i22_boarding', '“Board” = lên tàu/máy bay. “Gate” = cổng ở sân bay.', { key: 'board' }),
        I('cancelled', 'The ten o’clock train has been cancelled.', 'Chuyến tàu 10 giờ đã bị hủy.', 'i22_cancelled', '“Cancelled” = bị hủy. Bạn chỉ cần nhận ra từ khóa này.', { key: 'cancelled', sit: 'Bạn nghe tàu 10 giờ bị hủy.' }),
        I('apologise', 'We apologise for the delay.', 'Chúng tôi xin lỗi vì sự chậm trễ.', 'i22_apologise', '“Apologise for…” là lời xin lỗi trang trọng trong thông báo.', { key: 'apologise' })
      ],
      [
        D([
          ['Announcer', 'Attention please. The train to Da Nang is delayed by twenty minutes.', 'Xin chú ý. Tàu đi Đà Nẵng chậm hai mươi phút.'],
          ['Announcer', 'It will now leave from platform five. We apologise for the delay.', 'Tàu sẽ khởi hành từ sân ga số năm. Chúng tôi xin lỗi vì sự chậm trễ.'],
          ['Mai', 'Did you hear that? Our train is delayed.', 'Bạn nghe không? Tàu của mình bị chậm.'],
          ['Lan', 'Yes. By twenty minutes. And the platform changed.', 'Ừ. Chậm hai mươi phút. Và sân ga đã đổi.'],
          ['Mai', 'Which platform?', 'Sân ga nào?'],
          ['Lan', 'Platform five. Let’s go.', 'Sân ga số năm. Mình đi thôi.']
        ], G('Hai bạn cần đến sân ga nào?', 'Sân ga số 5', ['Sân ga số 3', 'Sân ga số 15'], 'Thông báo nói “platform five”.')),
        PH(['delayed', 'platformchange', 'boarding', 'cancelled', 'apologise']),
        Q('Nghe và chọn: tàu chậm bao lâu?', '20 phút', ['2 phút', '12 phút'], 'Thông báo nói “twenty minutes”.', { listen: 'The train to Da Nang is delayed by twenty minutes.' }),
        Q('Nghe và chọn: hành khách lên máy bay ở đâu?', 'Cổng 12', ['Cổng 2', 'Cổng 20'], 'Thông báo nói “gate twelve”. Chú ý 12 khác 20.', { listen: 'Passengers can now board at gate twelve.' }),
        M([['bị hoãn, chậm', 'delayed'], ['bị hủy', 'cancelled'], ['lên tàu/máy bay', 'board'], ['xin lỗi (trang trọng)', 'apologise']], 'Nối từ khóa trong thông báo với nghĩa.'),
        Q('“The ten o’clock train has been cancelled.” Bạn cần làm gì?', 'Tìm chuyến khác hoặc hỏi nhân viên', ['Đợi tàu 10 giờ ở sân ga', 'Lên tàu ngay'], 'Tàu đã bị hủy, nên bạn không thể đi chuyến đó.'),
        F('Passengers can now ___ at gate twelve.', 'board', ['borrow', 'bring'], '“Board” = lên (tàu, máy bay).'),
        O('Sắp xếp: “Chúng tôi xin lỗi vì sự chậm trễ.”', 'We apologise for the delay.'),
        P('Bạn nghe thông báo: tàu chậm 20 phút và đổi sang sân ga 5. Viết 2 câu nói lại cho bạn đi cùng.', [[/\b(delayed|late)\b|\btwenty\s+minutes\b|\b20\s+minutes\b/i, 'Nói tàu chậm: The train is delayed by twenty minutes.'], [/\bplatform\s+(five|5)\b/i, 'Nói sân ga: It leaves from platform five.']], 'The train is delayed by twenty minutes. It leaves from platform five.', 'Chỉ cần nhắc lại hai thông tin chính: chậm bao lâu, sân ga nào.', { uses: ['delayed', 'platformchange'] })
      ]),

    L('2.2.3', 'Đặt phòng khách sạn', 'Tôi có thể đặt phòng và hỏi các thông tin cần thiết.', 'c22a',
      'Mai gọi điện đặt phòng. Nhân viên hỏi ngày, số người, loại phòng; Mai hỏi thêm về bữa sáng.',
      [
        I('booka', 'I’d like to book a double room for two nights.', 'Tôi muốn đặt một phòng đôi trong hai đêm.', 'i22_booka', '“Book” = đặt. “For two nights” = hai đêm. Phòng một người: single room.', { key: 'book', sit: 'Bạn muốn đặt phòng đôi hai đêm.' }),
        I('fromto', 'From the fifth to the seventh of June.', 'Từ ngày 5 đến ngày 7 tháng 6.', 'i22_fromto', 'Ngày dùng số thứ tự: the fifth, the seventh. Ở Mỹ thường nói June fifth.', { key: 'From' }),
        I('breakfastinc', 'Is breakfast included?', 'Giá có gồm bữa sáng không?', 'i22_breakfastinc', '“Included” = đã bao gồm. Hỏi thêm: Is Wi-Fi free?', { key: 'included', sit: 'Bạn muốn biết giá phòng có gồm bữa sáng không.' }),
        I('pricepernight', 'How much is it per night?', 'Mỗi đêm giá bao nhiêu?', 'i22_pricepernight', '“Per night” = mỗi đêm.', { key: 'per night' }),
        I('checkin', 'What time is check-in?', 'Mấy giờ nhận phòng?', 'i22_checkin', 'Check-in = nhận phòng; check-out = trả phòng.', { key: 'check-in' })
      ],
      [
        D([
          ['Mai', 'Hello. I’d like to book a double room for two nights.', 'Xin chào. Tôi muốn đặt một phòng đôi trong hai đêm.'],
          ['Hotel', 'Of course. What dates?', 'Vâng. Ngày nào ạ?'],
          ['Mai', 'From the fifth to the seventh of June.', 'Từ ngày 5 đến ngày 7 tháng 6.'],
          ['Hotel', 'We have a room. It’s fifty dollars per night.', 'Chúng tôi còn phòng. Giá năm mươi đô mỗi đêm.'],
          ['Mai', 'Is breakfast included?', 'Giá có gồm bữa sáng không?'],
          ['Hotel', 'Yes, it is. Check-in is from two o’clock.', 'Có ạ. Nhận phòng từ 2 giờ chiều.']
        ], G('Giá phòng một đêm là bao nhiêu?', '50 đô', ['15 đô', '500 đô'], 'Khách sạn nói “fifty dollars per night”.')),
        PH(['booka', 'fromto', 'breakfastinc', 'pricepernight', 'checkin']),
        Q('Bạn muốn đặt một phòng đôi hai đêm. Câu nào đúng?', 'I’d like to book a double room for two nights.', [['I’d like to book a double room for two night.', 'Hai đêm → “nights”.'], ['I want book double room two nights.', 'Thiếu “to”, “a” và chưa lịch sự.']], '“I’d like to book…” là cách đặt phòng lịch sự.'),
        F('How much is it ___ night?', 'per', ['by', 'at'], '“Per night” = mỗi đêm.'),
        Q('Nghe và chọn: nhận phòng từ mấy giờ?', 'Từ 2 giờ chiều', ['Từ 12 giờ', 'Từ 4 giờ'], 'Khách sạn nói “from two o’clock”.', { listen: 'Yes, it is. Check-in is from two o’clock.' }),
        M([['Nhận phòng', 'check-in'], ['Trả phòng', 'check-out'], ['Mỗi đêm', 'per night'], ['Đã bao gồm', 'included']], 'Nối từ với nghĩa.'),
        OD('Sắp xếp thành cuộc đặt phòng.', [['Mai', 'I’d like to book a room for two nights.'], ['Hotel', 'What dates?'], ['Mai', 'From the fifth to the seventh of June.'], ['Hotel', 'We have a room.']], 'Nói nhu cầu → ngày → khách sạn xác nhận.'),
        O('Sắp xếp: “Giá có gồm bữa sáng không?”', 'Is breakfast included?'),
        P('Viết 3 câu để đặt phòng: loại phòng, số đêm và một câu hỏi về bữa sáng hoặc giá.', [[/\b(i['’]?d like|i would like|can i)\s+to\s+book\b|\bbook\b.*\broom\b/i, 'Đặt phòng: I’d like to book a … room.'], [/\bnights?\b/i, 'Nói số đêm: for two nights.'], [/\b(breakfast|included|per night|how much)\b/i, 'Hỏi thêm: Is breakfast included? / How much is it per night?']], 'I’d like to book a double room for two nights. Is breakfast included? How much is it per night?', 'Nói nhu cầu trước, rồi hỏi chi tiết.', { minSentences: 3, uses: ['booka', 'breakfastinc'] })
      ]),

    L('2.2.4', 'Lịch trình và so sánh lựa chọn đi lại', 'Tôi có thể lên lịch trình ngắn và so sánh hai cách di chuyển.', 'c22b',
      'Lan và Mai chọn giữa tàu và máy bay đi Đà Nẵng. Họ cân nhắc giá, thời gian và sự tiện lợi, rồi sắp xếp lịch hai ngày.',
      [
        I('cheaperthan', 'The train is cheaper than the plane.', 'Tàu rẻ hơn máy bay.', 'i22_cheaperthan', 'So sánh hơn: tính từ ngắn + -er + than (cheaper than). Chi tiết hơn ở 2.6.', { key: 'cheaper', sit: 'Bạn muốn nói tàu rẻ hơn máy bay.' }),
        I('fasterbut', 'The plane is faster, but it’s more expensive.', 'Máy bay nhanh hơn nhưng đắt hơn.', 'i22_fasterbut', 'Tính từ dài dùng more + tính từ: more expensive.', { key: 'but' }),
        I('onthefirstday', 'On the first day we’ll visit the old town.', 'Ngày đầu chúng ta sẽ thăm khu phố cổ.', 'i22_onthefirstday', '“We’ll” = we will, dùng khi quyết định kế hoạch ngay lúc nói.', { key: 'we’ll' }),
        I('thenwecan', 'Then we can have dinner by the river.', 'Sau đó chúng ta có thể ăn tối bên sông.', 'i22_thenwecan', '“Then” nối các bước theo thứ tự. “We can” = có thể.', { key: 'Then', sit: 'Bạn đề nghị ăn tối bên sông sau khi thăm khu phố cổ.' }),
        I('leaveat', 'We should leave at eight to avoid the traffic.', 'Chúng ta nên đi lúc tám giờ để tránh kẹt xe.', 'i22_leaveat', '“Should” = nên. “To avoid” = để tránh.', { key: 'should' })
      ],
      [
        D([
          ['Lan', 'Should we take the train or the plane?', 'Mình nên đi tàu hay máy bay?'],
          ['Mai', 'The train is cheaper than the plane, but it takes eight hours.', 'Tàu rẻ hơn máy bay nhưng mất tám tiếng.'],
          ['Lan', 'The plane is faster, but it’s more expensive. Let’s take the train.', 'Máy bay nhanh hơn nhưng đắt hơn. Mình đi tàu nhé.'],
          ['Mai', 'OK. On the first day we’ll visit the old town.', 'Được. Ngày đầu mình sẽ thăm khu phố cổ.'],
          ['Lan', 'Then we can have dinner by the river.', 'Sau đó mình có thể ăn tối bên sông.'],
          ['Mai', 'Perfect. We should leave at eight to avoid the traffic.', 'Hoàn hảo. Mình nên đi lúc tám giờ để tránh kẹt xe.']
        ], G('Hai bạn chọn phương tiện nào?', 'Tàu', ['Máy bay', 'Xe buýt'], 'Lan nói “Let’s take the train.”')),
        PH(['cheaperthan', 'fasterbut', 'onthefirstday', 'thenwecan', 'leaveat']),
        Q('Bạn muốn nói tàu rẻ hơn máy bay. Câu nào đúng?', 'The train is cheaper than the plane.', [['The train is more cheap than the plane.', 'Tính từ ngắn dùng -er: cheaper.'], ['The train is cheaper that the plane.', 'So sánh hơn đi với “than”.']], 'Cheap → cheaper than.'),
        F('The plane is ___ expensive than the train.', 'more', ['most', 'much'], 'Tính từ dài dùng “more + tính từ”.'),
        Q('Nghe và chọn: vì sao họ nên đi lúc 8 giờ?', 'Để tránh kẹt xe', ['Để kịp ăn sáng', 'Vì tàu chạy sớm'], 'Mai nói “to avoid the traffic”.', { listen: 'We should leave at eight to avoid the traffic.' }),
        OD('Sắp xếp thành lịch trình ngắn.', [['Mai', 'On the first day we’ll visit the old town.'], ['Lan', 'Then we can have dinner by the river.'], ['Mai', 'On the second day we’ll go to the beach.'], ['Lan', 'Great idea.']], 'Ngày đầu → sau đó → ngày thứ hai.'),
        O('Sắp xếp: “Chúng ta nên đi lúc tám giờ.”', 'We should leave at eight.'),
        P('Viết 3 câu: so sánh hai cách đi lại (tàu/máy bay hoặc xe buýt/xe máy) và đề nghị một lựa chọn.', [[/\b\w+er\s+than\b|\bmore\s+\w+\s+than\b/i, 'So sánh hơn: cheaper than / more expensive than.'], [/\b(let['’]?s|we should|i think we should|we can)\b/i, 'Đề nghị: Let’s take… / We should…']], 'The train is cheaper than the plane. The plane is faster. Let’s take the train.', 'So sánh trước, đề nghị sau.', { minSentences: 3, uses: ['cheaperthan', 'fasterbut'] })
      ]),

    L('2.2.5', 'Thay đổi và xử lý vấn đề nhỏ', 'Tôi có thể xin đổi lịch, đổi phòng hoặc báo một vấn đề nhỏ trong chuyến đi.', 'c22a',
      'Sát ngày đi, Mai phải đổi lịch vì được nghỉ thêm một ngày. Khách sạn lại xếp nhầm phòng. Mai nêu vấn đề rõ ràng và lịch sự.',
      [
        I('changebooking', 'I’d like to change my booking, please.', 'Tôi muốn đổi đặt phòng.', 'i22_changebooking', '“Change my booking” = đổi lịch đã đặt. Thêm lý do ngắn nếu cần.', { key: 'change', sit: 'Bạn muốn đổi ngày đã đặt phòng.' }),
        I('stayonemore', 'Could we stay one more night?', 'Chúng tôi ở thêm một đêm được không?', 'i22_stayonemore', '“One more night” = thêm một đêm. “Could we…?” lịch sự.', { key: 'more night', sit: 'Bạn muốn ở thêm một đêm.' }),
        I('wrongroom', 'I think there’s a mistake. We booked a double room.', 'Tôi nghĩ có nhầm lẫn. Chúng tôi đã đặt phòng đôi.', 'i22_wrongroom', '“I think there’s a mistake” là cách nêu lỗi nhẹ nhàng, không đổ lỗi.', { key: 'mistake', sit: 'Khách sạn xếp phòng đơn nhưng bạn đặt phòng đôi.' }),
        I('anyfee', 'Is there an extra charge?', 'Có phụ phí không?', 'i22_anyfee', '“Extra charge” = phụ phí. Hỏi trước khi đồng ý thay đổi.', { key: 'charge' }),
        I('thatsfine', 'That’s fine. Thank you for your help.', 'Vậy được. Cảm ơn bạn đã giúp.', 'i22_thatsfine', 'Chấp nhận giải pháp và cảm ơn để kết thúc thân thiện.', { key: 'fine' })
      ],
      [
        D([
          ['Mai', 'Hello. I’d like to change my booking, please.', 'Xin chào. Tôi muốn đổi đặt phòng.'],
          ['Hotel', 'Of course. What would you like to change?', 'Vâng. Bạn muốn đổi gì ạ?'],
          ['Mai', 'Could we stay one more night? Is there an extra charge?', 'Chúng tôi ở thêm một đêm được không? Có phụ phí không?'],
          ['Hotel', 'Yes, one more night is fifty dollars.', 'Có, thêm một đêm là năm mươi đô.'],
          ['Mai', 'Also, I think there’s a mistake. We booked a double room, but this one is single.', 'Ngoài ra, tôi nghĩ có nhầm lẫn. Chúng tôi đặt phòng đôi nhưng đây là phòng đơn.'],
          ['Hotel', 'I’m sorry. I’ll change it right away.', 'Tôi xin lỗi. Tôi đổi ngay ạ.']
        ], G('Việc thêm một đêm giá bao nhiêu?', '50 đô', ['Miễn phí', '15 đô'], 'Khách sạn nói “one more night is fifty dollars”.')),
        PH(['changebooking', 'stayonemore', 'wrongroom', 'anyfee', 'thatsfine']),
        Q('Khách sạn xếp phòng đơn thay vì phòng đôi. Câu nào nhẹ nhàng nhất?', 'I think there’s a mistake. We booked a double room.', [['You made a mistake!', 'Câu này nghe như trách móc.'], ['This room is bad.', 'Không nói rõ vấn đề là gì.']], 'Nêu vấn đề như một nhầm lẫn thay vì đổ lỗi.'),
        F('Could we stay one ___ night?', 'more', ['most', 'much'], '“One more night” = thêm một đêm nữa.'),
        Q('Nghe và chọn thông tin khách sạn nói.', 'Họ sẽ đổi phòng ngay', ['Họ không còn phòng', 'Họ tăng giá'], 'Khách sạn nói “I’ll change it right away.”', { listen: 'I’m sorry. I’ll change it right away.' }),
        OD('Sắp xếp thành cuộc xin ở thêm.', [['Mai', 'Could we stay one more night?'], ['Hotel', 'Yes, but there is an extra charge.'], ['Mai', 'How much is it?'], ['Hotel', 'Fifty dollars.']], 'Hỏi → nghe điều kiện → hỏi giá.'),
        O('Sắp xếp: “Có phụ phí không?”', 'Is there an extra charge?'),
        S(['I’d like to change my booking, please.', 'I think there’s a mistake.', 'That’s fine. Thank you for your help.']),
        P('Viết 3 câu: xin ở thêm một đêm, hỏi về phụ phí và nói rằng bạn đồng ý với giải pháp.', [[/\b(stay|extend)\b.*\bnight\b|\bone more night\b/i, 'Xin ở thêm: Could we stay one more night?'], [/\b(extra|charge|fee|cost|how much)\b/i, 'Hỏi phụ phí: Is there an extra charge?'], [/\b(that['’]?s (fine|ok|okay|great)|thank)/i, 'Đồng ý/cảm ơn: That’s fine. Thank you.']], 'Could we stay one more night? Is there an extra charge? That’s fine, thank you.', 'Hỏi trước, nghe điều kiện, rồi đồng ý.', { minSentences: 3, uses: ['stayonemore', 'anyfee'] })
      ])
  ],
  task: T({
    title: 'Lên lịch chuyến đi ngắn và xử lý một thay đổi',
    goal: 'Đặt vé, đặt phòng và xin thay đổi nhỏ khi có sự cố.',
    scene: 'c22b',
    profile: ['Điểm đến: Đà Nẵng', 'Đi: 5/6, về: 7/6', '2 người, phòng đôi, 2 đêm', 'Muốn: bữa sáng đã bao gồm', 'Thay đổi: muốn ở thêm 1 đêm'],
    setup: 'Bạn gọi đến khách sạn để đặt phòng và sau đó xin thay đổi. Dùng thẻ thông tin để chọn câu phù hợp.',
    turns: [
      { npc: 'Good morning. How can I help you?', vi: 'Lễ tân hỏi bạn cần gì.', opts: [ok('I’d like to book a double room for two nights, from the fifth to the seventh of June.', 'Đủ thông tin: loại phòng, số đêm, ngày.'), mid('Room, two nights.', 'Hiểu được nhưng thiếu loại phòng và ngày.'), bad('I want a single room for one night.', 'Thẻ ghi phòng đôi, hai đêm.')] },
      { npc: 'We have a room. It’s fifty dollars per night.', vi: 'Lễ tân báo giá. Bạn muốn hỏi bữa sáng.', opts: [ok('Is breakfast included?', 'Câu hỏi ngắn và đúng.'), mid('Breakfast?', 'Hiểu được nhưng nên hỏi trọn câu.'), bad('Do breakfast included?', 'Sai cấu trúc; dùng “Is breakfast included?”.')] },
      { npc: 'Yes, breakfast is included. Would you like to confirm?', vi: 'Lễ tân hỏi bạn có xác nhận không.', opts: [ok('Yes, please. And what time is check-in?', 'Xác nhận và hỏi thêm một thông tin.'), mid('Yes.', 'Đồng ý được, nhưng bạn nên hỏi giờ nhận phòng.'), bad('No, I don’t want breakfast.', 'Thẻ ghi bạn muốn bữa sáng.')] },
      { npc: 'Check-in is from two o’clock. Anything else?', vi: 'Bạn nhớ mình muốn ở thêm một đêm.', opts: [ok('Actually, could we stay one more night? Is there an extra charge?', 'Xin đổi lịch và hỏi chi phí một cách lịch sự.'), mid('One more night, how much?', 'Hiểu được nhưng hơi cộc.'), bad('I will not pay more.', 'Câu này đóng đoạn hội thoại quá sớm, nên hỏi giá trước.')] },
      { npc: 'Yes, one more night is fifty dollars.', vi: 'Lễ tân báo phụ phí.', opts: [ok('That’s fine. Thank you for your help.', 'Chấp nhận và cảm ơn.'), mid('OK.', 'Được, nhưng nên cảm ơn.'), bad('That’s too much! Forget it.', 'Câu này hơi gay gắt; bạn có thể hỏi có lựa chọn khác không.')] }
    ],
    produce: P('Viết 4 câu nhắn tin cho khách sạn: đặt phòng, hỏi bữa sáng, xin ở thêm một đêm và cảm ơn.',
      [[/\b(i['’]?d like to book|book(ing)?)\b/i, 'Đặt phòng: I’d like to book a…'], [/\b(breakfast|included)\b/i, 'Hỏi bữa sáng: Is breakfast included?'], [/\b(one more night|extra night|another night|stay longer)\b/i, 'Xin ở thêm: Could we stay one more night?'], [/\b(thanks|thank you)\b/i, 'Thêm lời cảm ơn.']],
      'I’d like to book a double room for two nights. Is breakfast included? Could we stay one more night? Thank you for your help.', 'Mỗi ý một câu để người nhận dễ trả lời.', { minSentences: 4 }),
    can: ['Tôi mua vé và hỏi giờ, giá, sân ga.', 'Tôi nghe được thông báo ngắn: chậm, hủy, đổi sân ga.', 'Tôi đặt được phòng và hỏi thông tin cần thiết.', 'Tôi so sánh được hai cách đi lại và sắp lịch ngắn.', 'Tôi xin đổi lịch và báo nhầm lẫn lịch sự.']
  })
};

CONTENT['2.3'] = {
  story: 'Tom bị ốm ngay trước buổi picnic. Lan đi cùng anh tới phòng khám và hiệu thuốc, giúp Tom mô tả triệu chứng và hiểu lời khuyên của bác sĩ.',
  lessons: [
    L('2.3.1', 'Các bộ phận cơ thể và cảm giác', 'Tôi có thể nói bộ phận nào đau và mình cảm thấy thế nào.', 'c23a',
      'Tom nói với Lan mình thấy không khỏe. Hãy chú ý cách dùng “have a…” cho triệu chứng và “My … hurts” cho chỗ đau.',
      [
        I('headache', 'I have a headache.', 'Tôi bị đau đầu.', 'i23_headache', 'Với đau đầu, đau bụng, đau họng: have a headache / stomachache / sore throat.', { key: 'headache', sit: 'Bạn bị đau đầu.' }),
        I('stomach', 'My stomach hurts.', 'Bụng tôi đau.', 'i23_stomach', '“My + bộ phận + hurts” = chỗ đó đau. Với số nhiều: My legs hurt.', { key: 'hurts' }),
        I('sorethroat', 'I have a sore throat and a cough.', 'Tôi bị đau họng và ho.', 'i23_sorethroat', '“Sore” = đau rát. “Cough” = cái ho; “have a cough” = bị ho.', { key: 'cough', sit: 'Bạn bị đau họng và ho.' }),
        I('feeltired', 'I feel tired and dizzy.', 'Tôi thấy mệt và chóng mặt.', 'i23_feeltired', '“Feel + tính từ”: feel tired, feel sick, feel better.', { key: 'feel' }),
        I('howlong', 'I’ve felt like this since yesterday.', 'Tôi cảm thấy như vậy từ hôm qua.', 'i23_howlong', '“Since + mốc thời gian” (since yesterday). Với khoảng thời gian dùng for: for two days.', { key: 'since', sit: 'Bạn muốn nói mình bị như vậy từ hôm qua.' })
      ],
      [
        D([
          ['Lan', 'Tom, you don’t look well. What’s wrong?', 'Tom, trông bạn không khỏe. Có chuyện gì vậy?'],
          ['Tom', 'I have a headache and a sore throat.', 'Mình bị đau đầu và đau họng.'],
          ['Lan', 'Do you have a fever?', 'Bạn có sốt không?'],
          ['Tom', 'I’m not sure. I feel tired and a bit dizzy.', 'Mình không chắc. Mình thấy mệt và hơi chóng mặt.'],
          ['Lan', 'How long have you felt like this?', 'Bạn thấy như vậy bao lâu rồi?'],
          ['Tom', 'Since yesterday evening.', 'Từ tối hôm qua.']
        ], G('Tom bị như vậy từ khi nào?', 'Từ tối hôm qua', ['Từ sáng nay', 'Từ tuần trước'], 'Tom nói “Since yesterday evening.”')),
        PH(['headache', 'stomach', 'sorethroat', 'feeltired', 'howlong']),
        Q('Bạn bị đau đầu. Câu nào đúng?', 'I have a headache.', [['I am headache.', 'Dùng “have a headache”, không dùng “am”.'], ['I have headache pain.', 'Cách nói tự nhiên là “a headache”.']], 'Have + a + headache.'),
        F('My stomach ___.', 'hurts', ['hurt', 'hurting'], '“Stomach” là số ít, nên “hurts”.'),
        M([['đau đầu', 'headache'], ['đau họng', 'sore throat'], ['chóng mặt', 'dizzy'], ['sốt', 'fever']], 'Nối triệu chứng với nghĩa.'),
        Q('Nghe và chọn triệu chứng của Tom.', 'Đau đầu và đau họng', ['Đau bụng và ho', 'Đau chân và sốt'], 'Tom nói “a headache and a sore throat”.', { listen: 'I have a headache and a sore throat.' }),
        O('Sắp xếp: “Tôi bị đau họng và ho.”', 'I have a sore throat and a cough.'),
        P('Viết 3 câu mô tả triệu chứng của bạn khi bị cảm: bộ phận nào đau, bạn thấy thế nào và từ khi nào.', [[/\b(i have|i['’]?ve got|my \w+ hurts?)\b/i, 'Nói triệu chứng: I have a… / My … hurts.'], [/\b(i feel|i['’]?m feeling)\s+\w+/i, 'Nói cảm giác: I feel tired.'], [/\b(since|for)\s+\w+/i, 'Nói thời gian: since yesterday / for two days.']], 'I have a headache. I feel tired. I’ve felt like this since yesterday.', 'Triệu chứng → cảm giác → bao lâu: thứ tự dễ nhất cho bác sĩ.', { minSentences: 3, uses: ['headache', 'feeltired'] })
      ]),

    L('2.3.2', 'Lời khuyên: should và shouldn’t', 'Tôi có thể cho và hiểu lời khuyên đơn giản.', 'c23b',
      'Lan khuyên Tom nên làm gì. Hãy chú ý “should” và “shouldn’t” đi cùng động từ nguyên mẫu.',
      [
        I('shouldrest', 'You should rest at home today.', 'Hôm nay bạn nên nghỉ ở nhà.', 'i23_shouldrest', '“Should” + động từ nguyên mẫu, không thêm -s cho he/she.', { key: 'should', sit: 'Bạn khuyên bạn mình nên nghỉ ở nhà.' }),
        I('shouldntwork', 'You shouldn’t go to work.', 'Bạn không nên đi làm.', 'i23_shouldntwork', '“Shouldn’t” = should not = không nên.', { key: 'shouldn’t', sit: 'Bạn khuyên bạn mình đừng đi làm khi đang ốm.' }),
        I('drinkwater', 'You should drink a lot of water.', 'Bạn nên uống nhiều nước.', 'i23_drinkwater', '“A lot of water” = nhiều nước. Nói ngắn: plenty of water.', { key: 'water' }),
        I('shouldi', 'Should I take some medicine?', 'Tôi có nên uống thuốc không?', 'i23_shouldi', 'Hỏi xin lời khuyên: Should I + động từ nguyên mẫu?', { key: 'Should I', sit: 'Bạn muốn hỏi liệu mình có nên uống thuốc không.' }),
        I('whynot', 'Why don’t you see a doctor?', 'Sao bạn không đi khám bác sĩ?', 'i23_whynot', '“Why don’t you…?” là cách khuyên nhẹ nhàng, thân mật.', { key: 'Why don’t' })
      ],
      [
        D([
          ['Tom', 'I feel terrible. Should I go to work?', 'Mình thấy rất tệ. Mình có nên đi làm không?'],
          ['Lan', 'No, you shouldn’t. You should rest at home today.', 'Không, bạn không nên. Hôm nay bạn nên nghỉ ở nhà.'],
          ['Tom', 'Should I take some medicine?', 'Mình có nên uống thuốc không?'],
          ['Lan', 'Maybe. Why don’t you see a doctor first?', 'Có thể. Sao bạn không đi khám bác sĩ trước?'],
          ['Tom', 'Good idea. What else?', 'Ý hay. Còn gì nữa?'],
          ['Lan', 'You should drink a lot of water and sleep early.', 'Bạn nên uống nhiều nước và đi ngủ sớm.']
        ], G('Lan khuyên Tom điều gì đầu tiên?', 'Nghỉ ở nhà', ['Đi làm', 'Ăn nhiều hơn'], 'Lan nói “You should rest at home today.”')),
        PH(['shouldrest', 'shouldntwork', 'drinkwater', 'shouldi', 'whynot']),
        F('You ___ rest today.', 'should', ['must to', 'are'], '“Should” + động từ nguyên mẫu.'),
        Q('Bạn khuyên Tom không nên đi làm. Câu nào đúng?', 'You shouldn’t go to work.', [['You shouldn’t to go to work.', 'Sau should/shouldn’t không dùng “to”.'], ['You don’t should go to work.', 'Phủ định của should là shouldn’t.']], 'Shouldn’t + nguyên mẫu.'),
        Q('Nghe và chọn lời khuyên.', 'Uống nhiều nước', ['Ăn nhiều hơn', 'Đi chạy bộ'], 'Lan nói “drink a lot of water”.', { listen: 'You should drink a lot of water and sleep early.' }),
        OD('Sắp xếp thành cuộc xin lời khuyên.', [['Tom', 'Should I go to work?'], ['Lan', 'No, you shouldn’t.'], ['Tom', 'What should I do?'], ['Lan', 'You should rest at home.']], 'Xin lời khuyên → trả lời → hỏi tiếp.'),
        O('Sắp xếp: “Tôi có nên uống thuốc không?”', 'Should I take some medicine?'),
        S(['You should rest at home today.', 'You shouldn’t go to work.', 'Should I take some medicine?']),
        P('Bạn của bạn bị cảm. Viết 3 câu khuyên: hai điều nên làm và một điều không nên làm.', [[/\byou\s+should\s+\w+/i, 'Khuyên: You should rest / drink water.'], [/\byou\s+(shouldn['’]?t|should not)\s+\w+/i, 'Thêm điều không nên: You shouldn’t go to work.']], 'You should rest at home. You should drink a lot of water. You shouldn’t go to work.', 'Lời khuyên cụ thể, một ý một câu.', { minSentences: 3, uses: ['shouldrest', 'shouldntwork'] })
      ]),

    L('2.3.3', 'Ở nhà thuốc', 'Tôi có thể mô tả triệu chứng với dược sĩ và hiểu cách dùng thuốc.', 'c23a',
      'Tom đến nhà thuốc. Dược sĩ hỏi triệu chứng và dặn cách dùng thuốc: ngày mấy lần, trước hay sau bữa ăn.',
      [
        I('anythingfor', 'Do you have anything for a sore throat?', 'Bạn có thuốc nào cho đau họng không?', 'i23_anythingfor', '“Anything for + triệu chứng” là cách hỏi thuốc tự nhiên.', { key: 'anything for', sit: 'Bạn hỏi nhà thuốc có thuốc nào cho đau họng không.' }),
        I('twiceday', 'Take one tablet twice a day.', 'Uống một viên, hai lần mỗi ngày.', 'i23_twiceday', '“Twice a day” = hai lần một ngày. Bạn đã học once/twice ở A1.', { key: 'tablet' }),
        I('aftermeals', 'Take it after meals.', 'Uống sau bữa ăn.', 'i23_aftermeals', '“After meals” = sau bữa ăn. “Before meals” = trước bữa ăn.', { key: 'after meals', sit: 'Dược sĩ dặn uống thuốc sau bữa ăn.' }),
        I('allergic', 'I’m allergic to penicillin.', 'Tôi bị dị ứng với penicillin.', 'i23_allergic', '“Allergic to + chất”. Nói rõ dị ứng giúp tránh thuốc không phù hợp.', { key: 'allergic', sit: 'Bạn muốn nói mình dị ứng với penicillin.' }),
        I('stillnot', 'If you don’t feel better in three days, see a doctor.', 'Nếu sau ba ngày bạn chưa khỏe hơn, hãy đi khám bác sĩ.', 'i23_stillnot', '“If + hiện tại đơn, + lời khuyên/mệnh lệnh”.', { key: 'If' })
      ],
      [
        D([
          ['Tom', 'Hello. Do you have anything for a sore throat?', 'Xin chào. Bạn có thuốc nào cho đau họng không?'],
          ['Pharmacist', 'Yes. Are you allergic to any medicine?', 'Có. Bạn có dị ứng với thuốc nào không?'],
          ['Tom', 'Yes, I’m allergic to penicillin.', 'Có, tôi dị ứng với penicillin.'],
          ['Pharmacist', 'OK, these are fine. Take one tablet twice a day, after meals.', 'Được, loại này ổn. Uống một viên, hai lần mỗi ngày, sau bữa ăn.'],
          ['Tom', 'For how many days?', 'Uống trong mấy ngày?'],
          ['Pharmacist', 'Three days. If you don’t feel better, see a doctor.', 'Ba ngày. Nếu chưa khỏe hơn, hãy đi khám bác sĩ.']
        ], G('Tom phải uống thuốc thế nào?', 'Một viên, hai lần mỗi ngày, sau bữa ăn', ['Hai viên, một lần mỗi ngày', 'Một viên, trước bữa ăn'], 'Dược sĩ nói “one tablet twice a day, after meals”.')),
        PH(['anythingfor', 'twiceday', 'aftermeals', 'allergic', 'stillnot']),
        Q('Bạn dị ứng với penicillin và muốn báo dược sĩ. Câu nào đúng?', 'I’m allergic to penicillin.', [['I allergic penicillin.', 'Thiếu “am” và “to”.'], ['I’m allergy to penicillin.', 'Tính từ là “allergic”, danh từ là “allergy”.']], '“Allergic to + chất”.'),
        F('Take one tablet ___ a day.', 'twice', ['two', 'second'], '“Twice a day” = hai lần một ngày.'),
        Q('Nghe và chọn khi nào uống thuốc.', 'Sau bữa ăn', ['Trước bữa ăn', 'Trước khi ngủ'], 'Câu nghe được là “Take it after meals.”', { listen: 'Take it after meals.' }),
        M([['Một lần mỗi ngày', 'once a day'], ['Hai lần mỗi ngày', 'twice a day'], ['Sau bữa ăn', 'after meals'], ['Trước bữa ăn', 'before meals']], 'Nối cách dùng thuốc với nghĩa.'),
        OD('Sắp xếp thành cuộc hỏi mua thuốc.', [['Tom', 'Do you have anything for a sore throat?'], ['Pharmacist', 'Are you allergic to any medicine?'], ['Tom', 'Yes, to penicillin.'], ['Pharmacist', 'These are fine.']], 'Hỏi thuốc → dược sĩ hỏi dị ứng → trả lời.'),
        O('Sắp xếp: “Uống sau bữa ăn.”', 'Take it after meals.'),
        P('Viết 2 câu ở nhà thuốc: nói triệu chứng và hỏi cách uống thuốc.', [[/\b(i have|my \w+ hurts?|anything for)\b/i, 'Nói triệu chứng: I have a cough. / Do you have anything for…?'], [/\b(how (often|many|much)|when should i|how should i|how do i)\b.*\?/i, 'Hỏi cách uống: How often should I take it?']], 'I have a cough. How often should I take this medicine?', 'Luôn hỏi lại cách dùng nếu chưa rõ.', { uses: ['anythingfor', 'twiceday'] })
      ]),

    L('2.3.4', 'Đặt lịch khám', 'Tôi có thể đặt lịch hẹn với bác sĩ và xác nhận ngày giờ.', 'c23b',
      'Sau ba ngày Tom vẫn chưa khỏe. Anh gọi phòng khám để xin lịch hẹn. Tiếp tân đề xuất vài thời điểm.',
      [
        I('needappt', 'I’d like to make an appointment, please.', 'Tôi muốn đặt lịch hẹn.', 'i23_needappt', '“Make an appointment” = đặt lịch hẹn. Với bác sĩ/nha sĩ/cắt tóc.', { key: 'appointment', sit: 'Bạn muốn đặt lịch hẹn với bác sĩ.' }),
        I('earliest', 'What’s the earliest time you have?', 'Sớm nhất bạn có lúc nào?', 'i23_earliest', '“Earliest” = sớm nhất.', { key: 'earliest' }),
        I('amorpm', 'Is ten thirty in the morning OK for you?', 'Mười giờ rưỡi sáng được không?', 'i23_amorpm', '“OK for you” = phù hợp với bạn.', { key: 'OK for you' }),
        I('haveto', 'I have to bring my insurance card.', 'Tôi phải mang theo thẻ bảo hiểm.', 'i23_haveto', '“Have to” = phải (do quy định). Phủ định: don’t have to = không cần.', { key: 'have to', sit: 'Phòng khám yêu cầu bạn mang thẻ bảo hiểm.' }),
        I('cantcome', 'I’m afraid I can’t make it on Monday.', 'Tôi e là thứ Hai tôi không đến được.', 'i23_cantcome', '“I’m afraid” làm câu từ chối mềm hơn.', { key: 'afraid' })
      ],
      [
        D([
          ['Tom', 'Hello. I’d like to make an appointment with Dr Lee, please.', 'Xin chào. Tôi muốn đặt lịch hẹn với bác sĩ Lee.'],
          ['Clinic', 'Of course. What’s the problem?', 'Vâng. Bạn gặp vấn đề gì ạ?'],
          ['Tom', 'I have a sore throat and a fever. It’s been three days.', 'Tôi bị đau họng và sốt. Đã ba ngày rồi.'],
          ['Clinic', 'How about Monday at ten thirty?', 'Thứ Hai lúc 10 giờ 30 thì sao?'],
          ['Tom', 'I’m afraid I can’t make it on Monday. What’s the earliest time you have?', 'Tôi e là thứ Hai tôi không đến được. Sớm nhất bạn còn lúc nào?'],
          ['Clinic', 'Tomorrow at nine. And you have to bring your insurance card.', 'Ngày mai lúc 9 giờ. Và bạn phải mang theo thẻ bảo hiểm.']
        ], G('Lịch hẹn cuối cùng là khi nào?', 'Ngày mai lúc 9 giờ', ['Thứ Hai lúc 10:30', 'Hôm nay lúc 9 giờ'], 'Phòng khám đề nghị “Tomorrow at nine”.')),
        PH(['needappt', 'earliest', 'amorpm', 'haveto', 'cantcome']),
        Q('Bạn muốn đặt lịch hẹn với bác sĩ. Câu nào đúng?', 'I’d like to make an appointment, please.', [['I’d like to do an appointment.', 'Cụm cố định là “make an appointment”.'], ['I want appointment doctor.', 'Thiếu mạo từ và chưa lịch sự.']], 'Make an appointment.'),
        F('I ___ to bring my insurance card.', 'have', ['has', 'am'], 'Với “I”, dùng “have to”.'),
        Q('Nghe và chọn: Tom phải mang gì?', 'Thẻ bảo hiểm', ['Hộ chiếu', 'Tiền mặt'], 'Phòng khám nói “bring your insurance card”.', { listen: 'Tomorrow at nine. And you have to bring your insurance card.' }),
        OD('Sắp xếp thành cuộc đặt lịch.', [['Tom', 'I’d like to make an appointment.'], ['Clinic', 'How about Monday at ten thirty?'], ['Tom', 'I’m afraid I can’t make it on Monday.'], ['Clinic', 'How about tomorrow at nine?']], 'Đặt lịch → đề xuất → từ chối nhẹ → đề xuất khác.'),
        O('Sắp xếp: “Sớm nhất bạn có lúc nào?”', 'What’s the earliest time you have?'),
        P('Viết 3 câu để đặt lịch hẹn: nói bạn muốn đặt lịch, nêu triệu chứng và hỏi lịch sớm nhất.', [[/\b(make an appointment|book an appointment|see (the |a )?doctor)\b/i, 'Đặt lịch: I’d like to make an appointment.'], [/\b(i have|my \w+ hurts?|i feel)\b/i, 'Nêu triệu chứng: I have a…'], [/\bearliest\b|\bas soon as\b|\bwhen can\b/i, 'Hỏi lịch sớm: What’s the earliest time you have?']], 'I’d like to make an appointment. I have a fever. What’s the earliest time you have?', 'Nêu triệu chứng giúp phòng khám xếp lịch phù hợp.', { minSentences: 3, uses: ['needappt', 'earliest'] })
      ]),

    L('2.3.5', 'Khám bệnh và hiểu lời dặn', 'Tôi có thể trả lời câu hỏi của bác sĩ và hiểu lời dặn.', 'c23a',
      'Tom đến gặp bác sĩ. Bác sĩ hỏi triệu chứng, khám và dặn dò. Lan ngồi cạnh nghe và nhắc lại để chắc Tom hiểu.',
      [
        I('whatsproblem', 'What seems to be the problem?', 'Bạn gặp vấn đề gì vậy?', 'i23_whatsproblem', 'Câu mở đầu của bác sĩ. Bạn trả lời bằng I have… / My … hurts.', { key: 'problem' }),
        I('howlongsince', 'How long have you had these symptoms?', 'Bạn bị các triệu chứng này bao lâu rồi?', 'i23_howlongsince', '“Symptoms” = triệu chứng. Trả lời: For three days. / Since Monday.', { key: 'symptoms', sit: 'Bác sĩ hỏi bạn bị bao lâu rồi và bạn đã bị ba ngày.' }),
        I('takeantibiotics', 'I’ll give you some medicine. You need to take it for five days.', 'Tôi sẽ kê thuốc. Bạn cần uống trong năm ngày.', 'i23_takeantibiotics', '“Need to” = cần. “For five days” = trong năm ngày.', { key: 'need to', sit: 'Bác sĩ dặn bạn uống thuốc năm ngày.' }),
        I('avoid', 'You should avoid cold drinks.', 'Bạn nên tránh đồ uống lạnh.', 'i23_avoid', '“Avoid + V-ing/danh từ” = tránh.', { key: 'avoid' }),
        I('comeback', 'Come back if it gets worse.', 'Hãy quay lại nếu bệnh nặng hơn.', 'i23_comeback', '“Get worse” = trở nên tệ hơn. Ngược lại: get better.', { key: 'worse', sit: 'Bác sĩ dặn bạn quay lại nếu bệnh nặng hơn.' })
      ],
      [
        D([
          ['Doctor', 'Good morning, Tom. What seems to be the problem?', 'Chào Tom. Bạn gặp vấn đề gì vậy?'],
          ['Tom', 'I have a sore throat and a fever.', 'Tôi bị đau họng và sốt.'],
          ['Doctor', 'How long have you had these symptoms?', 'Bạn bị các triệu chứng này bao lâu rồi?'],
          ['Tom', 'For three days.', 'Ba ngày rồi.'],
          ['Doctor', 'I’ll give you some medicine. You need to take it for five days. And you should avoid cold drinks.', 'Tôi sẽ kê thuốc. Bạn cần uống trong năm ngày. Và nên tránh đồ uống lạnh.'],
          ['Doctor', 'Come back if it gets worse.', 'Hãy quay lại nếu nặng hơn.']
        ], G('Tom cần uống thuốc trong bao lâu?', 'Năm ngày', ['Ba ngày', 'Mười ngày'], 'Bác sĩ nói “for five days”.')),
        PH(['whatsproblem', 'howlongsince', 'takeantibiotics', 'avoid', 'comeback']),
        Q('Bác sĩ hỏi “How long have you had these symptoms?” Tom bị ba ngày. Trả lời thế nào?', 'For three days.', [['Since three days.', 'Với khoảng thời gian dùng “for”, không dùng “since”.'], ['In three days.', '“In three days” nghĩa là sau ba ngày nữa.']], 'For + khoảng thời gian; since + mốc thời gian.'),
        F('Come back if it gets ___.', 'worse', ['bad', 'badly'], '“Get worse” = trở nên tệ hơn.'),
        Q('Nghe và chọn điều bác sĩ nên tránh.', 'Đồ uống lạnh', ['Đồ ăn cay', 'Nước ấm'], 'Bác sĩ nói “avoid cold drinks”.', { listen: 'And you should avoid cold drinks.' }),
        OD('Sắp xếp thành cuộc khám bệnh.', [['Doctor', 'What seems to be the problem?'], ['Tom', 'I have a sore throat.'], ['Doctor', 'How long have you had it?'], ['Tom', 'For three days.']], 'Bác sĩ hỏi vấn đề → hỏi thời gian.'),
        O('Sắp xếp: “Hãy quay lại nếu bệnh nặng hơn.”', 'Come back if it gets worse.'),
        S(['What seems to be the problem?', 'I have a sore throat and a fever.', 'Come back if it gets worse.']),
        P('Bác sĩ dặn: “Take the medicine for five days and avoid cold drinks.” Viết 2 câu nhắc lại bằng lời của bạn.', [[/\b(five|5)\s+days\b/i, 'Nhắc lại thời gian: for five days.'], [/\bavoid\b.*\b(cold|ice)\b|\bshouldn['’]?t\s+(drink|have)\b.*\bcold\b/i, 'Nhắc lại điều tránh: I should avoid cold drinks.']], 'I need to take the medicine for five days. I should avoid cold drinks.', 'Nhắc lại bằng I need to… / I should… để xác nhận đã hiểu.', { uses: ['takeantibiotics', 'avoid'] })
      ])
  ],
  task: T({
    title: 'Mô tả triệu chứng và hiểu lời khuyên',
    goal: 'Mô tả triệu chứng với bác sĩ, hỏi cách dùng thuốc và nhắc lại lời dặn.',
    scene: 'c23b',
    profile: ['Triệu chứng: đau họng, sốt nhẹ', 'Thời gian: 3 ngày', 'Dị ứng: penicillin', 'Bác sĩ sẽ dặn: uống thuốc 5 ngày, tránh đồ uống lạnh'],
    setup: 'Bạn đang ở phòng khám. Hãy chọn câu mô tả đúng triệu chứng trên thẻ và nhắc lại lời dặn.',
    turns: [
      { npc: 'Good morning. What seems to be the problem?', vi: 'Bác sĩ hỏi vấn đề của bạn.', opts: [ok('I have a sore throat and a slight fever.', 'Đúng triệu chứng trên thẻ.'), mid('Throat. Fever.', 'Hiểu được nhưng nên nói trọn câu.'), bad('My stomach hurts a lot.', 'Thẻ ghi đau họng và sốt.')] },
      { npc: 'How long have you had these symptoms?', vi: 'Bác sĩ hỏi thời gian.', opts: [ok('For three days.', 'Khoảng thời gian dùng “for”.'), bad('Since three days.', '“Since” đi với mốc thời gian, không đi với khoảng thời gian.'), mid('Three.', 'Thiếu “days”.')] },
      { npc: 'Are you allergic to any medicine?', vi: 'Bác sĩ hỏi dị ứng.', opts: [ok('Yes, I’m allergic to penicillin.', 'Thông tin quan trọng, nói rõ.'), bad('No, I’m not allergic to anything.', 'Thẻ ghi bạn dị ứng penicillin; đừng nói sai.'), mid('Yes, medicine.', 'Chưa nói rõ thuốc nào.')] },
      { npc: 'OK. Take this medicine for five days, and avoid cold drinks.', vi: 'Bác sĩ dặn bạn. Bạn muốn nhắc lại để chắc.', opts: [ok('So I take it for five days and avoid cold drinks. Is that right?', 'Nhắc lại đúng và xác nhận.'), bad('So I take it for ten days?', 'Bác sĩ nói năm ngày.'), mid('OK.', 'Được nhưng nhắc lại sẽ chắc chắn hơn.')] },
      { npc: 'Yes. Come back if it gets worse.', vi: 'Bác sĩ kết thúc buổi khám.', opts: [ok('I will. Thank you, doctor.', 'Ngắn gọn, lịch sự.'), mid('OK. Bye.', 'Ổn nhưng nên cảm ơn.'), bad('I don’t want to come back.', 'Không phù hợp.')] }
    ],
    produce: P('Viết 3–4 câu nhắn cho bạn bè về lần đi khám của bạn: bạn bị gì, bác sĩ dặn gì.',
      [[/\b(i have|i had|i felt|my \w+ hurt)\b/i, 'Nói triệu chứng: I had a sore throat.'], [/\b(the doctor|doctor)\b.*\b(said|told|gave)\b|\bi (should|need to|have to)\b/i, 'Nói lời dặn: The doctor said I should… / I need to…'], [/\b(five|5)\s+days\b|\bavoid\b|\bcold\b/i, 'Thêm một chi tiết: for five days / avoid cold drinks.']],
      'I had a sore throat and a fever. The doctor said I should rest. I need to take the medicine for five days.', 'Kể lại ngắn gọn: bị gì, bác sĩ dặn gì.', { minSentences: 3 }),
    can: ['Tôi nói được chỗ đau và cảm giác của mình.', 'Tôi cho và hiểu được lời khuyên với should / shouldn’t.', 'Tôi hỏi được thuốc và hiểu cách dùng ở nhà thuốc.', 'Tôi đặt được lịch hẹn khám.', 'Tôi trả lời bác sĩ và nhắc lại lời dặn.']
  })
};
