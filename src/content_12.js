/* Chương 1.3 — Thói quen và lịch hằng ngày; 1.4 — Ăn uống và gọi món */
CONTENT['1.3'] = {
  story: 'Mai làm ở một ngân hàng gần câu lạc bộ. Lan nhờ Mai kể một ngày bình thường của cô ấy để học cách nói về thói quen và lịch hằng ngày.',
  lessons: [
    L('1.3.1', 'Buổi sáng của tôi', 'Tôi có thể nói mình thức dậy, ăn sáng và đi làm lúc mấy giờ.', 'c13a',
      'Lan hỏi Mai buổi sáng của cô ấy thế nào. Chú ý Mai nói giờ giấc và phương tiện đi làm ra sao.',
      [
        I('getup', 'I get up at six thirty.', 'Tôi thức dậy lúc 6 giờ 30.', 'i13_getup', '“Get up” = thức dậy, rời khỏi giường. Giờ đi sau “at”.', { key: 'get up', sit: 'Bạn muốn nói mình dậy lúc 6:30 sáng.' }),
        I('breakfast', 'I have breakfast at seven.', 'Tôi ăn sáng lúc 7 giờ.', 'i13_breakfast', '“Have breakfast” là cách nói phổ biến nhất. Tương tự: have lunch, have dinner.', { key: 'breakfast', sit: 'Bạn muốn nói mình ăn sáng lúc 7 giờ.' }),
        I('bybus', 'I go to work by bus.', 'Tôi đi làm bằng xe buýt.', 'i13_bybus', '“By” + phương tiện, không có “the”: by bus, by bike, by car. Đi bộ là “on foot”.', { key: 'by bus', sit: 'Ai đó hỏi bạn đi làm bằng gì. Bạn đi xe buýt.' }),
        I('startwork', 'I start work at eight.', 'Tôi bắt đầu làm việc lúc 8 giờ.', 'i13_startwork', 'Nói gọn hơn cũng được: “I start at eight.” Với học sinh: “I start school at…”.', { key: 'start' }),
        I('whattimeup', 'What time do you get up?', 'Bạn thức dậy lúc mấy giờ?', 'i13_whattimeup', '“Do” đứng trước “you”, động từ chính giữ nguyên: get up (không thêm -s).', { key: 'time', sit: 'Bạn muốn hỏi một người bạn dậy lúc mấy giờ.' })
      ],
      [
        D([
          ['Lan', 'Mai, what time do you get up?', 'Mai ơi, bạn thức dậy lúc mấy giờ?'],
          ['Mai', 'I get up at six thirty.', 'Mình dậy lúc 6 giờ 30.'],
          ['Lan', 'That’s early! What do you do after that?', 'Sớm thế! Rồi bạn làm gì tiếp?'],
          ['Mai', 'I have breakfast at seven. Then I go to work by bus.', 'Mình ăn sáng lúc 7 giờ. Rồi đi làm bằng xe buýt.'],
          ['Lan', 'And what time do you start work?', 'Còn bạn bắt đầu làm việc lúc mấy giờ?'],
          ['Mai', 'I start work at eight.', 'Mình bắt đầu làm lúc 8 giờ.']
        ], G('Mai đi làm bằng phương tiện gì?', 'Xe buýt', ['Xe máy', 'Đi bộ'], 'Mai nói “I go to work by bus.”')),
        PH(['getup', 'breakfast', 'bybus', 'startwork', 'whattimeup']),
        Q('Nghe và chọn: Mai dậy lúc mấy giờ?', '6:30', ['7:00', '8:00'], 'Mai nói “six thirty”. “Seven” là giờ ăn sáng, “eight” là giờ bắt đầu làm việc.', { listen: 'I get up at six thirty.' }),
        F('I go to work ___ bus.', 'by', ['in', 'with'], 'Phương tiện đi sau “by”: by bus, by car, by bike.'),
        O('Sắp xếp: “Bạn thức dậy lúc mấy giờ?”', 'What time do you get up?'),
        M([['Tôi ăn sáng lúc 7 giờ.', 'I have breakfast at seven.'], ['Tôi bắt đầu làm việc lúc 8 giờ.', 'I start work at eight.'], ['Tôi thức dậy lúc 6 giờ 30.', 'I get up at six thirty.'], ['Tôi đi làm bằng xe buýt.', 'I go to work by bus.']], 'Nối nghĩa tiếng Việt với câu tiếng Anh.'),
        S(['What time do you get up?', 'I get up at six thirty.', 'I go to work by bus.']),
        P('Viết 2 câu: bạn thức dậy lúc mấy giờ và bắt đầu làm việc (hoặc đi học) lúc mấy giờ. Có thể bịa giờ để luyện.', [[/\bi\s+(get up|wake up)\s+at\s+\S+/i, 'Dùng I get up at + giờ.'], [/\bi\s+start\s+\w+/i, 'Thêm câu: I start work (hoặc school) at + giờ.']], 'I get up at six. I start work at eight.', 'Giờ có thể viết bằng số: six thirty hoặc 6:30.', { uses: ['getup', 'startwork'] })
      ]),

    L('1.3.2', 'Một ngày của người khác', 'Tôi có thể kể thói quen của một người khác bằng he/she.', 'c13b',
      'Tom hỏi Lan về Mai. Lan kể lại ngày của Mai, nên mọi động từ đều đổi từ “I” sang “she”.',
      [
        I('sheworks', 'She works in a bank.', 'Cô ấy làm việc ở ngân hàng.', 'i13_sheworks', 'Với he/she/it, động từ thêm -s: work → works.', { key: 'works', sit: 'Bạn kể rằng Mai làm việc ở ngân hàng.' }),
        I('shegets', 'She gets up at six thirty.', 'Cô ấy thức dậy lúc 6 giờ 30.', 'i13_shegets', '“Get up” → “gets up”: chỉ động từ chính thêm -s.', { key: 'gets' }),
        I('hegoes', 'He goes to school by bike.', 'Cậu ấy đi học bằng xe đạp.', 'i13_hegoes', '“Go” → “goes” (thêm -es). Tương tự: do → does.', { key: 'goes' }),
        I('shedoesnt', 'She doesn’t eat lunch at her desk.', 'Cô ấy không ăn trưa ở bàn làm việc.', 'i13_shedoesnt', 'Phủ định với he/she: doesn’t + động từ nguyên mẫu (eat, không phải eats).', { key: 'doesn’t' }),
        I('doeshe', 'Does he drive to work?', 'Anh ấy lái xe đi làm à?', 'i13_doeshe', 'Câu hỏi với he/she: Does + he/she + động từ nguyên mẫu. Trả lời: Yes, he does. / No, he doesn’t.', { key: 'Does' })
      ],
      [
        D([
          ['Tom', 'So, what does Mai do?', 'Vậy Mai làm nghề gì?'],
          ['Lan', 'She works in a bank. She gets up at six thirty.', 'Cô ấy làm ở ngân hàng. Cô ấy dậy lúc 6 giờ 30.'],
          ['Tom', 'Does she drive to work?', 'Cô ấy lái xe đi làm à?'],
          ['Lan', 'No, she doesn’t. She goes by bus.', 'Không. Cô ấy đi xe buýt.'],
          ['Tom', 'Does she eat lunch at her desk?', 'Cô ấy ăn trưa ở bàn làm việc à?'],
          ['Lan', 'No, she doesn’t. She eats with her friends.', 'Không. Cô ấy ăn cùng bạn bè.']
        ], G('Mai đi làm bằng gì?', 'Xe buýt', ['Xe hơi', 'Xe đạp'], 'Lan nói “She goes by bus.”')),
        PH(['sheworks', 'shegets', 'hegoes', 'shedoesnt', 'doeshe']),
        Q('Mai làm ở ngân hàng. Chọn câu đúng khi kể về cô ấy.', 'She works in a bank.', [['She work in a bank.', 'Với “she” động từ cần thêm -s: works.'], ['She is work in a bank.', 'Không dùng “is” trước động từ chính khi kể thói quen.']], '“She works” = thói quen/công việc của một người.'),
        F('He ___ to school by bike. (go)', 'goes', [], 'Với he/she/it, “go” thành “goes”.'),
        Q('Nghe và chọn câu bạn nghe được.', 'She doesn’t eat lunch at her desk.', ['She doesn’t eats lunch at her desk.', 'She isn’t eat lunch at her desk.'], 'Sau “doesn’t” động từ trở về nguyên mẫu: eat.', { listen: 'She doesn’t eat lunch at her desk.' }),
        OD('Sắp xếp thành một đoạn hỏi đáp về Mai.', [['Tom', 'Does she drive to work?'], ['Lan', 'No, she doesn’t.'], ['Tom', 'How does she go?'], ['Lan', 'She goes by bus.']], 'Hỏi bằng “Does she…?”, trả lời ngắn “No, she doesn’t.” rồi nói thêm chi tiết.'),
        F('Does he ___ to work?', 'drive', ['drives', 'driving'], 'Sau “Does he”, dùng động từ nguyên mẫu: drive.'),
        P('Viết 2 câu về một người bạn biết (bạn bè, người thân hoặc đồng nghiệp): người đó làm việc ở đâu và đi làm bằng gì.', [[/\b(he|she)\s+\w*(works?|studies|study|teaches|teach)\b/i, 'Dùng he/she + động từ có -s, ví dụ: She works in a bank.'], [/\b(he|she)\s+(goes|walks|drives|rides|takes)\b/i, 'Thêm câu về phương tiện: He goes to work by bus.']], 'She works in a shop. She goes to work by bike.', 'Nhớ thêm -s/-es ở động từ khi chủ ngữ là he/she.', { uses: ['sheworks', 'hegoes'] })
      ]),

    L('1.3.3', 'Bao lâu một lần?', 'Tôi có thể nói mình làm việc gì luôn luôn, thường xuyên, thỉnh thoảng hoặc không bao giờ.', 'c13a',
      'Ở quán cà phê, Tom và Lan trò chuyện về thói quen cuối tuần. Hai người nói “thường”, “thỉnh thoảng”, “không bao giờ” rất nhiều.',
      [
        I('always', 'I always have coffee in the morning.', 'Tôi luôn uống cà phê vào buổi sáng.', 'i13_always', '“Always” đứng trước động từ chính (have), nhưng đứng sau “am/is/are”: I’m always late.', { key: 'always', sit: 'Ngày nào bạn cũng uống cà phê buổi sáng.' }),
        I('usually', 'I usually walk to the club.', 'Tôi thường đi bộ đến câu lạc bộ.', 'i13_usually', 'Thứ tự mức độ: always > usually > often > sometimes > never.', { key: 'usually' }),
        I('sometimes', 'Sometimes I take a taxi.', 'Thỉnh thoảng tôi đi taxi.', 'i13_sometimes', '“Sometimes” có thể đứng đầu câu. “Always” thì ít khi.', { key: 'Sometimes', sit: 'Bạn chỉ đôi khi đi taxi.' }),
        I('never', 'I never eat breakfast.', 'Tôi không bao giờ ăn sáng.', 'i13_never', '“Never” đã mang nghĩa phủ định, nên không thêm “don’t”: I never eat (không nói I don’t never eat).', { key: 'never' }),
        I('weekends', 'On weekends I stay at home.', 'Cuối tuần tôi ở nhà.', 'i13_weekends', 'Nói “on weekends” (hoặc “on Saturdays”) cho thói quen lặp lại.', { key: 'weekends' })
      ],
      [
        D([
          ['Tom', 'Do you walk to the club?', 'Bạn đi bộ đến câu lạc bộ à?'],
          ['Lan', 'I usually walk. Sometimes I take a taxi when it rains.', 'Mình thường đi bộ. Thỉnh thoảng mình đi taxi khi trời mưa.'],
          ['Tom', 'Do you have coffee in the morning?', 'Buổi sáng bạn có uống cà phê không?'],
          ['Lan', 'I always have coffee. I never skip it!', 'Lúc nào mình cũng uống cà phê. Mình không bao giờ bỏ nó!'],
          ['Tom', 'What do you do on weekends?', 'Cuối tuần bạn làm gì?'],
          ['Lan', 'On weekends I usually stay at home and read.', 'Cuối tuần mình thường ở nhà đọc sách.']
        ], G('Lan làm gì khi trời mưa?', 'Đi taxi', ['Ở nhà', 'Đi xe buýt'], 'Lan nói “Sometimes I take a taxi when it rains.”')),
        PH(['always', 'usually', 'sometimes', 'never', 'weekends']),
        M([['Mỗi ngày, không bỏ ngày nào', 'always'], ['Phần lớn các ngày', 'usually'], ['Đôi khi', 'sometimes'], ['Không lần nào', 'never']], 'Nối ý nghĩa với trạng từ tần suất.'),
        Q('Ngày nào Lan cũng uống cà phê. Câu nào đúng?', 'I always have coffee in the morning.', [['I never have coffee in the morning.', '“Never” nghĩa là không bao giờ, ngược với đề bài.'], ['I sometimes have coffee in the morning.', '“Sometimes” là chỉ thỉnh thoảng, chưa đủ “ngày nào cũng”.']], '“Always” = ngày nào/lần nào cũng vậy.'),
        O('Sắp xếp: “Tôi thường đi bộ đến câu lạc bộ.”', 'I usually walk to the club.'),
        F('I ___ eat breakfast. I’m never hungry in the morning.', 'never', ['always', 'usually'], 'Câu sau cho biết bạn không đói buổi sáng, nên bạn không bao giờ ăn sáng.'),
        Q('Nghe và chọn: Lan làm gì vào cuối tuần?', 'Ở nhà đọc sách', ['Đi chơi với bạn', 'Đi làm thêm'], 'Lan nói “On weekends I usually stay at home and read.”', { listen: 'On weekends I usually stay at home and read.' }),
        S(['I always have coffee in the morning.', 'I usually walk to the club.', 'Sometimes I take a taxi.']),
        P('Viết 3 câu về thói quen của bạn, dùng ít nhất hai trạng từ: always, usually, sometimes, never.', [[/\b(always|usually|often|sometimes|never)\b/i, 'Dùng trạng từ tần suất, ví dụ: I usually…'], [/\bi\s+(always|usually|often|sometimes|never)\s+\w+/i, 'Đặt trạng từ trước động từ: I usually walk…']], 'I always drink water in the morning. I usually walk to work. I never eat late at night.', 'Trạng từ tần suất đứng trước động từ chính.', { minSentences: 3, uses: ['always', 'usually', 'never'] })
      ]),

    L('1.3.4', 'Hỏi về lịch của bạn', 'Tôi có thể hỏi người khác làm gì, lúc nào và bao lâu một lần.', 'c13b',
      'Anna muốn biết lịch học của các thành viên mới để xếp lớp. Cô hỏi nhanh từng người.',
      [
        I('howoften', 'How often do you go to the gym?', 'Bạn đi tập gym bao lâu một lần?', 'i13_howoften', '“How often” hỏi mức độ thường xuyên. Trả lời: every day, twice a week, once a month…', { key: 'often', sit: 'Bạn muốn biết bạn mình tập gym thường xuyên đến đâu.' }),
        I('twiceweek', 'Twice a week.', 'Hai lần một tuần.', 'i13_twiceweek', 'Once = 1 lần, twice = 2 lần, three times = 3 lần. “A week” = mỗi tuần.', { key: 'Twice', sit: 'Bạn đi tập gym 2 lần mỗi tuần. Bạn trả lời ngắn thế nào?' }),
        I('everyday', 'Every day.', 'Mỗi ngày.', 'i13_everyday', 'Trả lời ngắn rất tự nhiên khi được hỏi “How often…?”.', { key: 'Every' }),
        I('workSat', 'Do you work on Saturdays?', 'Bạn có đi làm vào thứ Bảy không?', 'i13_workSat', 'Trả lời: Yes, I do. / No, I don’t. Thêm chi tiết nếu muốn.', { key: 'Saturdays', sit: 'Bạn muốn biết ai đó có đi làm thứ Bảy không.' }),
        I('whatdoweekend', 'What do you do on weekends?', 'Cuối tuần bạn thường làm gì?', 'i13_whatdoweekend', '“What do you do…?” ở đây hỏi thói quen, không phải việc đang làm lúc này.', { key: 'weekends' })
      ],
      [
        OD('Sắp xếp thành cuộc hỏi đáp về lịch tập.', [['Anna', 'How often do you go to the gym?'], ['Tom', 'Twice a week.'], ['Anna', 'Which days?'], ['Tom', 'Mondays and Thursdays.']], 'Hỏi tần suất trước, rồi hỏi tiếp chi tiết “Which days?”.'),
        D([
          ['Anna', 'Tom, do you work on Saturdays?', 'Tom, bạn có đi làm thứ Bảy không?'],
          ['Tom', 'No, I don’t. I only work Monday to Friday.', 'Không. Mình chỉ làm từ thứ Hai đến thứ Sáu.'],
          ['Anna', 'Great. What do you do on weekends?', 'Tốt quá. Cuối tuần bạn làm gì?'],
          ['Tom', 'I play football with friends. Every Sunday.', 'Mình đá bóng với bạn. Chủ nhật nào cũng vậy.'],
          ['Anna', 'And how often do you go to the gym?', 'Còn bạn tập gym bao lâu một lần?'],
          ['Tom', 'Twice a week. Mondays and Thursdays.', 'Hai lần một tuần. Thứ Hai và thứ Năm.']
        ], G('Tom đá bóng khi nào?', 'Mỗi Chủ nhật', ['Mỗi thứ Bảy', 'Hai lần một tuần'], 'Tom nói “Every Sunday.”')),
        PH(['howoften', 'twiceweek', 'everyday', 'workSat', 'whatdoweekend']),
        Q('Bạn đi tập gym 3 lần mỗi tuần. Trả lời “How often do you go to the gym?” thế nào?', 'Three times a week.', [['Three time a week.', '“Time” cần thêm -s khi từ 3 lần trở lên: three times.'], ['At three week.', 'Cách nói đúng là “three times a week”.']], 'Công thức: số + times + a week.'),
        F('How ___ do you go to the gym?', 'often', ['long', 'much'], '“How often” hỏi bao lâu một lần.'),
        Q('Nghe và chọn: Tom có đi làm thứ Bảy không?', 'Không', ['Có', 'Thỉnh thoảng'], 'Tom nói “No, I don’t.”', { listen: 'No, I don’t. I only work Monday to Friday.' }),
        O('Sắp xếp: “Cuối tuần bạn làm gì?”', 'What do you do on weekends?'),
        P('Viết 2 câu hỏi để biết lịch của một người bạn mới: một câu hỏi “How often…” và một câu hỏi “Do you…”.', [[/\bhow\s+often\b.*\?/i, 'Viết một câu bắt đầu bằng How often…?'], [/\bdo\s+you\s+\w+.*\?/i, 'Viết thêm một câu bắt đầu bằng Do you…?']], 'How often do you play football? Do you work on Saturdays?', 'Nhớ dấu ? ở cuối câu hỏi.', { uses: ['howoften', 'workSat'] })
      ]),

    L('1.3.5', 'Lịch trong tuần và hẹn giờ', 'Tôi có thể nói lịch trong tuần và thống nhất một thời điểm gặp nhau.', 'c13a',
      'Lan và Mai muốn gặp nhau trước tuần sau. Họ đối chiếu lịch từng ngày để chọn một buổi cả hai đều rảnh.',
      [
        I('onmondays', 'On Mondays I have class.', 'Thứ Hai tôi có lớp.', 'i13_onmondays', '“On Mondays” = vào các ngày thứ Hai (lặp lại). “On Monday” = một thứ Hai cụ thể.', { key: 'Mondays', sit: 'Bạn muốn nói mỗi thứ Hai bạn có lớp học.' }),
        I('imbusy', 'I’m busy on Tuesday evening.', 'Tối thứ Ba tôi bận.', 'i13_imbusy', '“Busy” = bận. Nói “on Tuesday evening”, không nói “in Tuesday evening”.', { key: 'busy', sit: 'Tối thứ Ba bạn có việc nên không gặp được.' }),
        I('areyoufree', 'Are you free on Wednesday?', 'Thứ Tư bạn rảnh không?', 'i13_areyoufree', '“Free” ở đây là rảnh, không bận.', { key: 'free', sit: 'Bạn muốn hỏi bạn mình có rảnh vào thứ Tư không.' }),
        I('whatabout', 'What about Thursday?', 'Thế thứ Năm thì sao?', 'i13_whatabout', '“What about…?” là cách đề nghị phương án khác rất tự nhiên.', { key: 'about' }),
        I('seeyouthen', 'Great, see you then!', 'Tuyệt, hẹn gặp lúc đó nhé!', 'i13_seeyouthen', 'Dùng để chốt lịch. “Then” = vào lúc đã nói.', { key: 'then' })
      ],
      [
        D([
          ['Lan', 'Mai, are you free on Tuesday evening?', 'Mai, tối thứ Ba bạn rảnh không?'],
          ['Mai', 'Sorry, I’m busy on Tuesday. I have yoga.', 'Xin lỗi, thứ Ba mình bận. Mình có lớp yoga.'],
          ['Lan', 'OK. What about Wednesday?', 'Được rồi. Thế thứ Tư thì sao?'],
          ['Mai', 'Wednesday is fine. What time?', 'Thứ Tư được. Mấy giờ?'],
          ['Lan', 'Is seven o’clock OK?', 'Bảy giờ được không?'],
          ['Mai', 'Perfect. See you then!', 'Hoàn hảo. Hẹn gặp lúc đó!']
        ], G('Hai người hẹn gặp khi nào?', 'Tối thứ Tư lúc 7 giờ', ['Tối thứ Ba lúc 7 giờ', 'Sáng thứ Tư'], 'Thứ Ba Mai bận; họ chọn thứ Tư, 7 giờ.')),
        PH(['onmondays', 'imbusy', 'areyoufree', 'whatabout', 'seeyouthen']),
        Q('Bạn bận vào tối thứ Ba và muốn đề nghị thứ Tư. Câu nào phù hợp?', 'Sorry, I’m busy on Tuesday. What about Wednesday?', [['Sorry, I’m free on Tuesday.', 'Câu này nói bạn rảnh, ngược với tình huống.'], ['Tuesday, no. Wednesday, yes.', 'Hiểu được nhưng hơi cộc; nên nói trọn câu và có “Sorry”.']], 'Từ chối nhẹ nhàng + đề nghị phương án khác.'),
        F('I’m busy ___ Tuesday evening.', 'on', ['in', 'at'], 'Với ngày trong tuần dùng “on”: on Tuesday, on Tuesday evening.'),
        OD('Sắp xếp thành cuộc hẹn.', [['Lan', 'Are you free on Wednesday?'], ['Mai', 'Yes, I am. What time?'], ['Lan', 'Seven o’clock.'], ['Mai', 'Great, see you then!']], 'Hỏi lịch, hỏi giờ, chốt lại bằng “See you then”.'),
        Q('Nghe và chọn: Mai bận khi nào?', 'Tối thứ Ba', ['Tối thứ Tư', 'Sáng thứ Hai'], 'Mai nói “I’m busy on Tuesday.”', { listen: 'Sorry, I’m busy on Tuesday. I have yoga.' }),
        S(['Are you free on Wednesday?', 'What about Thursday?', 'Great, see you then!']),
        P('Bạn bận tối thứ Sáu. Viết 2 câu: nói bạn bận và đề nghị một ngày khác.', [[/\b(i['’]?m|i am)\s+busy\b/i, 'Nói bạn bận: I’m busy on Friday evening.'], [/\bwhat about\s+\w+|\bare you free\s+on\s+\w+|\bhow about\s+\w+/i, 'Đề nghị ngày khác: What about Saturday?']], 'I’m busy on Friday evening. What about Saturday?', 'Từ chối nhẹ nhàng rồi đề nghị ngay một lựa chọn khác sẽ dễ chốt lịch hơn.', { uses: ['imbusy', 'whatabout'] })
      ])
  ],
  task: T({
    title: 'Kể một ngày thường và hỏi lịch của bạn mới',
    goal: 'Mô tả một ngày thường của bạn và hỏi lại về lịch của người khác.',
    scene: 'c13b',
    profile: ['Dậy: 6:30', 'Ăn sáng: 7:00, ở nhà', 'Đi làm: bằng xe buýt', 'Bắt đầu làm việc: 8:00', 'Thứ Bảy: nghỉ, ở nhà', 'Tập gym: 2 lần mỗi tuần (thứ Hai, thứ Năm)'],
    setup: 'Bạn đang trò chuyện với Tom ở câu lạc bộ. Dùng thẻ thông tin để kể lịch của bạn, rồi hỏi lại Tom.',
    turns: [
      { npc: 'So, what time do you usually get up?', vi: 'Tom hỏi bạn thường dậy lúc mấy giờ.', opts: [ok('I usually get up at six thirty.', 'Đúng giờ, đúng cấu trúc.'), mid('Six thirty.', 'Đủ ý nhưng nên nói trọn câu: I get up at six thirty.'), bad('I am get up at six thirty.', 'Không dùng “am” trước động từ chính: I get up…')] },
      { npc: 'What do you do after that?', vi: 'Tom hỏi bạn làm gì sau đó.', opts: [ok('I have breakfast at seven, and then I go to work by bus.', 'Rõ trình tự bằng “and then”.'), mid('Breakfast. Bus.', 'Người nghe hiểu được, nhưng nên nối thành câu.'), bad('I having breakfast and go to work by bus.', 'Thói quen dùng “have”, không dùng “having”.')] },
      { npc: 'Do you work on Saturdays?', vi: 'Tom hỏi bạn có đi làm thứ Bảy không.', opts: [ok('No, I don’t. I usually stay at home.', 'Trả lời ngắn rồi thêm một chi tiết.'), mid('No work.', 'Hiểu được nhưng chưa lịch sự; nên nói “No, I don’t.”'), bad('No, I don’t works on Saturdays.', 'Sau “don’t” dùng động từ nguyên mẫu: work.')] },
      { npc: 'How often do you go to the gym?', vi: 'Tom hỏi bạn tập gym bao lâu một lần.', opts: [ok('Twice a week, on Mondays and Thursdays.', 'Đúng tần suất và đúng ngày trên thẻ.'), bad('I always go to the gym every day.', 'Thẻ ghi 2 lần mỗi tuần, không phải mỗi ngày.'), mid('Two time a week.', 'Hiểu được. Nói chuẩn là “twice a week”.')] },
      { npc: 'I get up at seven. Now you can ask me something.', vi: 'Tom mời bạn hỏi lại. Hãy hỏi về lịch của Tom.', opts: [ok('What time do you start work?', 'Câu hỏi đúng: What time do you…?'), mid('You start work what time?', 'Hiểu được nhưng trật tự từ chưa tự nhiên.'), bad('What time you start work?', 'Thiếu “do”: What time do you start work?')] }
    ],
    produce: P('Viết 4–5 câu về một ngày thường của bạn (có thể tưởng tượng) và kết thúc bằng một câu hỏi cho Tom.',
      [[/\bi\s+(usually\s+|always\s+|often\s+)?(get up|wake up)\b/i, 'Thêm câu nói bạn dậy lúc mấy giờ: I get up at…'], [/\b(have|eat)\s+(breakfast|lunch|dinner)\b|\bgo\s+to\s+(work|school)\b/i, 'Thêm một hoạt động: I have breakfast… / I go to work…'], [/\?/, 'Kết thúc bằng một câu hỏi cho Tom, ví dụ: What time do you get up?']],
      'I get up at six thirty. I have breakfast at seven and go to work by bus. I start work at eight. What time do you get up?', 'Kể theo thứ tự thời gian và hỏi lại để cuộc trò chuyện tiếp tục.', { minSentences: 4 }),
    can: ['Tôi nói được giờ thức dậy, ăn sáng và đi làm.', 'Tôi kể được thói quen của người khác bằng he/she.', 'Tôi dùng được always, usually, sometimes, never.', 'Tôi hỏi và trả lời được “How often…?” và “Do you…?”.', 'Tôi chốt được một buổi hẹn trong tuần.']
  })
};

CONTENT['1.4'] = {
  story: 'Sau buổi học, Lan và Tom ghé quán cà phê gần câu lạc bộ. Lan muốn tự gọi món bằng tiếng Anh mà không cần Tom giúp.',
  lessons: [
    L('1.4.1', 'Gọi đồ uống', 'Tôi có thể gọi một đồ uống và trả lời các câu hỏi ngắn của nhân viên.', 'c14a',
      'Lan bước tới quầy. Nhân viên chào và hỏi cô muốn uống gì. Hãy chú ý cách hỏi và cách đáp.',
      [
        I('idlike', 'I’d like a coffee, please.', 'Cho tôi một ly cà phê.', 'i14_idlike', '“I’d like” = “I would like”, lịch sự hơn “I want”. Luôn thêm “please”.', { key: 'like', sit: 'Bạn bước tới quầy và muốn gọi một ly cà phê.' }),
        I('whatwouldyou', 'What would you like?', 'Bạn muốn dùng gì?', 'i14_whatwouldyou', 'Nhân viên thường hỏi câu này. Bạn trả lời bằng “I’d like…”.', { key: 'would' }),
        I('largesmall', 'Large or small?', 'Cỡ lớn hay nhỏ?', 'i14_largesmall', 'Trả lời ngắn: “Small, please.” hoặc “Large, please.”', { key: 'Large' }),
        I('forhere', 'For here or to go?', 'Dùng tại quán hay mang đi?', 'i14_forhere', 'Trả lời: “For here.” (ngồi lại) hoặc “To go.” (mang đi). Ở Anh cũng nghe “Eat in or take away?”.', { key: 'go', sit: 'Nhân viên hỏi bạn dùng tại quán hay mang đi. Bạn mang đi.' }),
        I('glasswater', 'Can I have a glass of water?', 'Cho tôi xin một ly nước được không?', 'i14_glasswater', '“Can I have…?” dùng để xin hoặc nhờ. “A glass of” đi với nước, “a cup of” đi với trà/cà phê.', { key: 'glass' })
      ],
      [
        D([
          ['Staff', 'Hi! What would you like?', 'Xin chào! Bạn muốn dùng gì?'],
          ['Lan', 'I’d like a coffee, please.', 'Cho tôi một ly cà phê.'],
          ['Staff', 'Large or small?', 'Cỡ lớn hay nhỏ ạ?'],
          ['Lan', 'Small, please.', 'Cỡ nhỏ ạ.'],
          ['Staff', 'For here or to go?', 'Dùng tại quán hay mang đi?'],
          ['Lan', 'For here. And can I have a glass of water?', 'Dùng tại quán. Và cho tôi xin một ly nước được không?'],
          ['Staff', 'Sure. Here you are.', 'Được ạ. Của bạn đây.']
        ], G('Lan gọi cà phê cỡ nào?', 'Nhỏ', ['Lớn', 'Vừa'], 'Lan nói “Small, please.”')),
        PH(['idlike', 'whatwouldyou', 'largesmall', 'forhere', 'glasswater']),
        Q('Nhân viên hỏi “For here or to go?” Bạn muốn mang cà phê về. Bạn nói gì?', 'To go, please.', [['For here, please.', '“For here” là dùng tại quán.'], ['Small, please.', 'Đây là câu trả lời cho “Large or small?”.']], '“To go” = mang đi.'),
        F('I’d ___ a coffee, please.', 'like', ['want', 'wish'], '“I’d like” là cách gọi món lịch sự và quen thuộc.'),
        Q('Nghe và chọn điều Lan xin thêm.', 'Một ly nước', ['Một ly cà phê nữa', 'Một cái bánh'], 'Lan nói “a glass of water”.', { listen: 'For here. And can I have a glass of water?' }),
        O('Sắp xếp: “Cho tôi một ly cà phê.”', 'I’d like a coffee, please.'),
        S(['What would you like?', 'I’d like a coffee, please.', 'To go, please.']),
        P('Bạn đang ở quán cà phê. Viết hai câu: gọi một đồ uống và trả lời câu hỏi “For here or to go?”.', [[/\b(i['’]?d like|can i have|could i have)\s+(a|an|some|one)?\s*\w+/i, 'Gọi món với I’d like… hoặc Can I have…?'], [/\b(for here|to go|take ?away|eat in)\b/i, 'Trả lời: For here. hoặc To go.']], 'I’d like a tea, please. To go.', 'Thêm “please” để nghe lịch sự hơn.', { uses: ['idlike', 'forhere'] })
      ]),

    L('1.4.2', 'Gọi món ăn', 'Tôi có thể chọn một món ăn từ thực đơn và nói “That’s all”.', 'c14b',
      'Tom nhìn thực đơn và gọi món. Anh hỏi nhân viên về món trong ngày, rồi gọi món mình thích.',
      [
        I('whatsgood', 'What do you recommend?', 'Bạn gợi ý món nào?', 'i14_whatsgood', 'Hỏi khi chưa biết chọn gì. Nhân viên thường đáp: “The chicken rice is popular.”', { key: 'recommend', sit: 'Bạn chưa biết chọn món nào và muốn hỏi nhân viên.' }),
        I('idlikethe', 'I’d like the chicken rice.', 'Cho tôi món cơm gà.', 'i14_idlikethe', 'Dùng “the” khi chỉ một món cụ thể trên thực đơn.', { key: 'the' }),
        I('anythingelse', 'Anything else?', 'Còn gì nữa không ạ?', 'i14_anythingelse', 'Nhân viên hỏi sau khi bạn gọi xong một món. Trả lời “No, that’s all, thanks.” hoặc gọi thêm.', { key: 'else' }),
        I('thatsall', 'That’s all, thanks.', 'Vậy thôi, cảm ơn.', 'i14_thatsall', 'Báo cho nhân viên biết bạn đã gọi xong. Lịch sự và rất phổ biến.', { key: 'all', sit: 'Bạn đã gọi xong và không cần thêm gì nữa.' }),
        I('howlong', 'How long will it take?', 'Món sẽ mất bao lâu?', 'i14_howlong', '“How long” hỏi khoảng thời gian chờ. Nhân viên thường đáp: “About ten minutes.”', { key: 'long' })
      ],
      [
        D([
          ['Tom', 'Excuse me. What do you recommend?', 'Xin lỗi. Bạn gợi ý món nào?'],
          ['Staff', 'The chicken rice is very popular today.', 'Hôm nay cơm gà rất được ưa chuộng.'],
          ['Tom', 'OK. I’d like the chicken rice, please.', 'Vậy cho tôi cơm gà nhé.'],
          ['Staff', 'Anything else?', 'Còn gì nữa không ạ?'],
          ['Tom', 'No, that’s all, thanks. How long will it take?', 'Không, vậy thôi, cảm ơn. Món sẽ mất bao lâu?'],
          ['Staff', 'About ten minutes.', 'Khoảng mười phút ạ.']
        ], G('Tom gọi món gì?', 'Cơm gà', ['Mì bò', 'Súp gà'], 'Tom nói “I’d like the chicken rice, please.”')),
        PH(['whatsgood', 'idlikethe', 'anythingelse', 'thatsall', 'howlong']),
        OD('Sắp xếp thành cuộc gọi món.', [['Staff', 'What would you like?'], ['Tom', 'I’d like the chicken rice, please.'], ['Staff', 'Anything else?'], ['Tom', 'No, that’s all, thanks.']], 'Nhân viên hỏi, bạn gọi món, nhân viên hỏi thêm, bạn báo đã đủ.'),
        Q('Bạn đã gọi xong. Nhân viên hỏi “Anything else?” Bạn nói gì?', 'No, that’s all, thanks.', [['Yes, I’m a student.', 'Câu hỏi không phải về nghề nghiệp.'], ['I don’t understand you.', 'Nhân viên hỏi rất đơn giản: bạn muốn gọi thêm gì không.']], 'Dùng “That’s all” để kết thúc việc gọi món.'),
        Q('Nghe và chọn thời gian chờ món.', 'Khoảng 10 phút', ['Khoảng 2 phút', 'Khoảng 30 phút'], 'Nhân viên nói “About ten minutes.”', { listen: 'About ten minutes.' }),
        F('What do you ___?', 'recommend', ['order', 'repeat'], '“Recommend” = gợi ý, giới thiệu.'),
        O('Sắp xếp: “Món sẽ mất bao lâu?”', 'How long will it take?'),
        P('Viết 2 câu: hỏi nhân viên gợi ý món và gọi một món bạn thích.', [[/\bwhat\s+do\s+you\s+recommend\b|\bwhat['’]?s\s+good\b/i, 'Hỏi: What do you recommend?'], [/\b(i['’]?d like|can i have|could i have)\b/i, 'Gọi món với I’d like… hoặc Can I have…?']], 'What do you recommend? I’d like the noodles, please.', 'Hỏi gợi ý trước giúp bạn chọn món chắc chắn hơn.', { uses: ['whatsgood', 'idlikethe'] })
      ]),

    L('1.4.3', 'Có hay không có? Some và any', 'Tôi có thể hỏi quán có món nào đó không và hiểu câu trả lời.', 'c14a',
      'Lan muốn ăn súp nhưng không chắc quán còn món đó không. Cô hỏi nhân viên và học cách dùng “some” và “any”.',
      [
        I('doyouhaveany', 'Do you have any soup?', 'Quán có súp không?', 'i14_doyouhaveany', 'Câu hỏi và câu phủ định dùng “any”: Do you have any soup? We don’t have any.', { key: 'any', sit: 'Bạn muốn hỏi quán có súp không.' }),
        I('wehavesome', 'We have some noodles.', 'Chúng tôi có mì.', 'i14_wehavesome', 'Câu khẳng định dùng “some”: We have some noodles.', { key: 'some' }),
        I('sorrynone', 'Sorry, we don’t have any soup today.', 'Xin lỗi, hôm nay chúng tôi không có súp.', 'i14_sorrynone', 'Phủ định dùng “any”. “Today” cho biết chỉ hôm nay hết.', { key: 'any' }),
        I('abottle', 'A bottle of water, please.', 'Cho tôi một chai nước.', 'i14_abottle', 'Nước, sữa, gạo… là danh từ không đếm được, nên cần “a bottle of / a glass of / a bowl of”.', { key: 'bottle', sit: 'Bạn muốn gọi một chai nước.' }),
        I('isthereany', 'Is there any milk?', 'Có sữa không?', 'i14_isthereany', '“Is there…” dùng với danh từ không đếm được (milk, rice). “Are there…” dùng với danh từ đếm được số nhiều.', { key: 'there' })
      ],
      [
        D([
          ['Lan', 'Excuse me. Do you have any soup?', 'Xin lỗi. Quán có súp không?'],
          ['Staff', 'Sorry, we don’t have any soup today.', 'Xin lỗi, hôm nay chúng tôi không có súp.'],
          ['Lan', 'Oh. What do you have?', 'Ồ. Vậy quán có món gì?'],
          ['Staff', 'We have some noodles and some salad.', 'Chúng tôi có mì và salad.'],
          ['Lan', 'I’ll have the salad. And is there any milk for my tea?', 'Vậy cho tôi salad. Và có sữa cho trà của tôi không?'],
          ['Staff', 'Yes, there is.', 'Có ạ.']
        ], G('Hôm nay quán không có món gì?', 'Súp', ['Mì', 'Salad'], 'Nhân viên nói “we don’t have any soup today”.')),
        PH(['doyouhaveany', 'wehavesome', 'sorrynone', 'abottle', 'isthereany']),
        F('We have ___ noodles.', 'some', ['any', 'a'], 'Câu khẳng định dùng “some”.'),
        F('Do you have ___ soup?', 'any', ['some', 'a'], 'Câu hỏi dùng “any”.'),
        M([['Rice, milk, water', 'uncountable: không đếm được'], ['Egg, apple, sandwich', 'countable: đếm được'], ['A bottle of …', 'nước, sữa, nước ngọt'], ['A bowl of …', 'cơm, súp, mì']], 'Nối nhóm từ với cách dùng.'),
        Q('Nghe và chọn: quán có món nào?', 'Mì và salad', ['Súp và salad', 'Chỉ có salad'], 'Nhân viên nói “some noodles and some salad”.', { listen: 'We have some noodles and some salad.' }),
        O('Sắp xếp: “Hôm nay chúng tôi không có súp.”', 'We don’t have any soup today.'),
        Q('Bạn muốn biết quán có sữa không. Câu nào đúng?', 'Is there any milk?', [['Are there any milk?', 'Sữa là danh từ không đếm được, dùng “Is there”.'], ['Is there some milk?', 'Trong câu hỏi thường dùng “any”.']], '“Is there any + danh từ không đếm được?”'),
        P('Bạn hỏi quán có món gì đó không (ví dụ súp, nước, bánh). Viết 2 câu: một câu hỏi với “any” và một lời gọi món.', [[/\b(do you have|is there|are there)\s+any\b/i, 'Hỏi bằng Do you have any…? hoặc Is there any…?'], [/\b(i['’]?ll have|i['’]?d like|can i have)\b/i, 'Gọi món: I’ll have… / I’d like…']], 'Do you have any tea? I’ll have a cup of tea, please.', 'Nếu quán hết món, bạn vẫn có thể hỏi “What do you have?”.', { uses: ['doyouhaveany', 'abottle'] })
      ]),

    L('1.4.4', 'Đổi món và yêu cầu thêm', 'Tôi có thể yêu cầu bỏ một nguyên liệu hoặc thêm một món một cách lịch sự.', 'c14b',
      'Món ăn của Tom có hành, mà anh không ăn hành. Anh nhờ nhân viên đổi món và Lan xin thêm một phần cơm.',
      [
        I('noonions', 'No onions, please.', 'Làm ơn không cho hành.', 'i14_noonions', '“No + nguyên liệu, please” là cách nhanh và lịch sự để bỏ một thứ khỏi món.', { key: 'No', sit: 'Món của bạn thường có hành nhưng bạn không ăn hành.' }),
        I('without', 'Can I have it without chili?', 'Cho tôi món này không cay được không?', 'i14_without', '“Without” = không có. “Can I have it…?” = cho tôi món đó theo kiểu…', { key: 'without' }),
        I('extrarice', 'Could I get extra rice?', 'Cho tôi thêm một phần cơm được không?', 'i14_extrarice', '“Extra” = thêm. “Could I get…?” lịch sự hơn “Can I have…?”.', { key: 'extra', sit: 'Bạn muốn xin thêm một phần cơm.' }),
        I('iaskedfor', 'Sorry, I asked for tea.', 'Xin lỗi, tôi gọi trà.', 'i14_iaskedfor', 'Dùng khi nhân viên mang nhầm món. Bắt đầu bằng “Sorry” để nhẹ nhàng.', { key: 'asked', sit: 'Nhân viên mang cà phê nhưng bạn gọi trà.' }),
        I('instead', 'Could I have tea instead?', 'Cho tôi trà thay vào đó được không?', 'i14_instead', '“Instead” = thay vì. Đứng cuối câu.', { key: 'instead' })
      ],
      [
        D([
          ['Tom', 'Excuse me, this has onions. I don’t eat onions.', 'Xin lỗi, món này có hành. Tôi không ăn hành.'],
          ['Staff', 'Oh, sorry! I can make a new one without onions.', 'Ồ, xin lỗi! Tôi làm món mới không hành nhé.'],
          ['Tom', 'Thank you. And could I get extra rice?', 'Cảm ơn bạn. Và cho tôi thêm cơm được không?'],
          ['Staff', 'Of course. Anything else?', 'Dĩ nhiên rồi. Còn gì nữa không?'],
          ['Lan', 'Sorry, I asked for tea, not coffee.', 'Xin lỗi, tôi gọi trà chứ không phải cà phê.'],
          ['Staff', 'My mistake. I’ll bring tea right away.', 'Lỗi của tôi. Tôi mang trà ra ngay.']
        ], G('Vì sao Tom nhờ đổi món?', 'Món có hành, Tom không ăn hành', ['Món bị nguội', 'Món quá cay'], 'Tom nói “this has onions. I don’t eat onions.”')),
        PH(['noonions', 'without', 'extrarice', 'iaskedfor', 'instead']),
        Q('Món của bạn có ớt nhưng bạn không ăn cay. Câu nào lịch sự nhất?', 'Can I have it without chili, please?', [['Give me no chili.', 'Câu mệnh lệnh này nghe cộc, nên dùng “Can I have it…?”.'], ['I don’t like this food.', 'Câu này phàn nàn chung chung, không nói rõ bạn cần gì.']], 'Yêu cầu cụ thể + “please” luôn dễ được đáp ứng.'),
        F('Could I get ___ rice, please?', 'extra', ['more than', 'other'], '“Extra rice” = thêm một phần cơm.'),
        Q('Nghe và chọn điều nhân viên sẽ làm.', 'Mang trà ra ngay', ['Mang thêm cơm', 'Đổi món không hành'], 'Nhân viên nói “I’ll bring tea right away.”', { listen: 'My mistake. I’ll bring tea right away.' }),
        OD('Sắp xếp thành cuộc sửa món.', [['Lan', 'Excuse me. Sorry, I asked for tea.'], ['Staff', 'Oh, sorry! This is coffee.'], ['Lan', 'Could I have tea instead?'], ['Staff', 'Of course.']], 'Nói “Sorry”, nêu điều bạn đã gọi, rồi đề nghị đổi.'),
        S(['No onions, please.', 'Could I get extra rice?', 'Sorry, I asked for tea.']),
        P('Món của bạn có hành và bạn muốn bỏ hành, đồng thời xin thêm nước. Viết 2 câu.', [[/\bno\s+\w+.*please|\bwithout\s+\w+/i, 'Dùng No onions, please. hoặc without onions.'], [/\b(could i get|can i have|could i have|i['’]?d like)\b/i, 'Xin thêm: Could I get… / Can I have… ?']], 'No onions, please. Could I get some extra water?', 'Nêu từng yêu cầu bằng câu ngắn, mỗi câu một việc.', { uses: ['noonions', 'extrarice'] })
      ]),

    L('1.4.5', 'Xác nhận món và thanh toán', 'Tôi có thể xác nhận đơn gọi món và hỏi để thanh toán.', 'c14a',
      'Cả nhóm ăn xong. Lan nhắc lại những gì đã gọi để chắc không nhầm, rồi hỏi cách thanh toán.',
      [
        I('sothats', 'So that’s two coffees and one sandwich, right?', 'Vậy là hai cà phê và một bánh mì, đúng không?', 'i14_sothats', 'Nhắc lại để xác nhận. “Right?” ở cuối câu hỏi người kia có đồng ý không.', { key: 'right', sit: 'Bạn muốn nhắc lại đơn để chắc không bị nhầm.' }),
        I('thebill', 'Can I have the bill, please?', 'Cho tôi xin hóa đơn được không?', 'i14_thebill', 'Ở Mỹ thường nói “the check”, ở Anh nói “the bill”. Cả hai đều được hiểu.', { key: 'bill', sit: 'Bạn ăn xong và muốn thanh toán.' }),
        I('paycard', 'Can I pay by card?', 'Tôi trả bằng thẻ được không?', 'i14_paycard', '“Pay by card / by cash”. Không dùng “the” trước card/cash trong cụm này.', { key: 'card', sit: 'Bạn muốn hỏi có trả bằng thẻ được không.' }),
        I('servicein', 'Is service included?', 'Đã gồm phí phục vụ chưa?', 'i14_servicein', '“Included” = đã bao gồm. Hỏi khi hóa đơn không ghi rõ.', { key: 'included' }),
        I('keepchange', 'Keep the change.', 'Không cần thối lại đâu.', 'i14_keepchange', 'Nói khi bạn muốn để lại tiền thừa làm tiền boa. Tùy thói quen từng nơi.', { key: 'change' })
      ],
      [
        D([
          ['Lan', 'Excuse me. Can I have the bill, please?', 'Xin lỗi. Cho tôi xin hóa đơn được không?'],
          ['Staff', 'Sure. So that’s two coffees and one sandwich.', 'Vâng. Vậy là hai cà phê và một bánh mì.'],
          ['Lan', 'That’s right. Is service included?', 'Đúng rồi. Đã gồm phí phục vụ chưa?'],
          ['Staff', 'Yes, it is. It’s eighteen dollars.', 'Rồi ạ. Tổng cộng mười tám đô.'],
          ['Lan', 'Can I pay by card?', 'Tôi trả bằng thẻ được không?'],
          ['Staff', 'Of course. Here’s the card machine.', 'Được ạ. Máy quẹt thẻ đây.']
        ], G('Lan trả tiền bằng cách nào?', 'Bằng thẻ', ['Bằng tiền mặt', 'Chuyển khoản'], 'Lan hỏi “Can I pay by card?” và nhân viên đồng ý.')),
        PH(['sothats', 'thebill', 'paycard', 'servicein', 'keepchange']),
        Q('Bạn muốn thanh toán. Câu nào đúng?', 'Can I have the bill, please?', [['Can I have the money, please?', 'Đây là hóa đơn (bill), không phải “money”.'], ['I want to pay you the card.', 'Cách nói tự nhiên là “Can I pay by card?”.']], '“The bill / the check” = hóa đơn.'),
        F('Can I pay ___ card?', 'by', ['with the', 'on'], 'Cụm cố định: pay by card, pay by cash.'),
        OD('Sắp xếp thành đoạn xác nhận đơn.', [['Lan', 'So that’s two coffees and one sandwich, right?'], ['Staff', 'Yes, that’s right.'], ['Lan', 'Great. Can I pay by card?'], ['Staff', 'Of course.']], 'Xác nhận lại đơn trước khi trả tiền để tránh nhầm.'),
        Q('Nghe và chọn tổng số tiền.', '$18', ['$8', '$80'], 'Nhân viên nói “eighteen dollars”. Chú ý -teen (18) khác -ty (80).', { listen: 'It’s eighteen dollars.' }),
        O('Sắp xếp: “Đã gồm phí phục vụ chưa?”', 'Is service included?'),
        S(['Can I have the bill, please?', 'Can I pay by card?', 'Keep the change.']),
        P('Bạn ăn xong. Viết 2 câu: xin hóa đơn và hỏi có trả bằng thẻ được không.', [[/\b(the\s+)?(bill|check)\b/i, 'Xin hóa đơn: Can I have the bill, please?'], [/\bpay\b.*\b(card|cash)\b/i, 'Hỏi cách trả: Can I pay by card?']], 'Can I have the bill, please? Can I pay by card?', 'Hai câu ngắn, mỗi câu một việc là đủ.', { uses: ['thebill', 'paycard'] })
      ])
  ],
  task: T({
    title: 'Gọi món, đổi món và xác nhận tại quán',
    goal: 'Gọi món, yêu cầu một thay đổi đơn giản và xác nhận món đã gọi.',
    scene: 'c14b',
    profile: ['Bạn muốn: 1 cơm gà, 1 trà', 'Không ăn hành', 'Muốn thêm: 1 phần cơm', 'Mang về hay ăn tại quán: ăn tại quán', 'Trả bằng: thẻ'],
    setup: 'Bạn ở quán cà phê một mình. Nhân viên sẽ hỏi lần lượt; dùng thẻ thông tin để chọn câu phù hợp nhất.',
    turns: [
      { npc: 'Hi! What would you like?', vi: 'Nhân viên hỏi bạn muốn dùng gì.', opts: [ok('I’d like the chicken rice and a tea, please.', 'Gọi đúng hai món, có “please”.'), mid('Chicken rice. Tea.', 'Hiểu được nhưng nên nói “I’d like…, please.”'), bad('I want chicken rice, tea, and noodles.', 'Bạn không gọi mì, thẻ chỉ có cơm gà và trà.')] },
      { npc: 'Anything else?', vi: 'Nhân viên hỏi bạn có gọi thêm gì không.', opts: [ok('No onions, please. And could I get extra rice?', 'Bỏ hành và xin thêm cơm đúng như thẻ.'), mid('More rice.', 'Chưa nói bạn không ăn hành; nên thêm “No onions, please.”'), bad('Yes, I don’t eat chicken.', 'Bạn đã gọi cơm gà, câu này mâu thuẫn.')] },
      { npc: 'For here or to go?', vi: 'Nhân viên hỏi bạn dùng tại quán hay mang đi.', opts: [ok('For here, please.', 'Đúng: bạn ăn tại quán.'), bad('To go, please.', 'Thẻ ghi ăn tại quán, không mang đi.'), mid('Here.', 'Hiểu được; thêm “For” và “please” sẽ tự nhiên hơn.')] },
      { npc: 'Here’s your coffee.', vi: 'Nhân viên mang nhầm cà phê, trong khi bạn gọi trà.', opts: [ok('Sorry, I asked for tea. Could I have tea instead?', 'Nói nhẹ nhàng và đề nghị cụ thể.'), mid('No coffee!', 'Dễ gây hiểu lầm là bạn bực. Hãy nói “Sorry, I asked for tea.”'), bad('I don’t like you.', 'Câu này nghe thô và không giúp xử lý vấn đề.')] },
      { npc: 'So that’s one chicken rice with no onions, extra rice and a tea. Is that right?', vi: 'Nhân viên đọc lại đơn để xác nhận.', opts: [ok('Yes, that’s right. Can I pay by card?', 'Xác nhận rồi hỏi cách trả tiền.'), mid('Yes.', 'Đúng, nhưng thêm “that’s right” sẽ rõ ràng hơn.'), bad('No, I want noodles.', 'Thông tin nhân viên đọc đúng với thẻ của bạn.')] }
    ],
    produce: P('Viết một đoạn hội thoại ngắn (3–4 câu) khi bạn gọi món ở quán: gọi một món, yêu cầu một thay đổi và hỏi cách thanh toán.',
      [[/\b(i['’]?d like|can i have|could i have|i['’]?ll have)\b/i, 'Gọi món: I’d like… / Can I have…?'], [/\bno\s+\w+|\bwithout\s+\w+|\bextra\s+\w+/i, 'Thêm một thay đổi: No onions / without chili / extra rice.'], [/\b(pay|bill|check|card|cash)\b/i, 'Hỏi thanh toán: Can I pay by card?']],
      'I’d like a chicken rice, please. No onions, please. Can I have the bill? Can I pay by card?', 'Mỗi câu một việc: gọi món, đổi món, thanh toán.', { minSentences: 3 }),
    can: ['Tôi gọi được đồ uống và món ăn bằng I’d like… / Can I have…?', 'Tôi hỏi và hiểu được quán có món nào đó không (some/any).', 'Tôi yêu cầu bỏ hoặc thêm một thứ lịch sự.', 'Tôi nhắc lại và xác nhận được đơn gọi món.', 'Tôi hỏi được hóa đơn và cách thanh toán.']
  })
};
