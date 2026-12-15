/* Chương 0.3 — Số, tuổi và thời gian */
var NUMW = '(zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|\\d+)';
var MONTHW = '(january|february|march|april|may|june|july|august|september|october|november|december)';

CONTENT['0.3'] = {
  story: 'Lan đăng ký một lớp học ở câu lạc bộ. Cô cần nói tuổi, số điện thoại, ngày sinh và giờ học.',
  lessons: [
    L('0.3.1', 'Đếm số: dễ nhầm 13 và 30', 'Tôi có thể nghe và nói các số thường dùng, phân biệt -teen và -ty.', 'desk',
      'Cô Anna đang xếp ghế cho lớp học. Cô hỏi Lan cần bao nhiêu ghế.',
      [
        I('howmany', 'How many?', 'Bao nhiêu?', 'howmany', '“How many…?” hỏi số lượng đếm được. Ví dụ: How many chairs?'),
        I('five', 'five', 'năm (5)', 'blocks:5', 'Mỗi chấm là một đơn vị.'),
        I('ten', 'ten', 'mười (10)', 'blocks:10', 'Một thanh dài là mười đơn vị.'),
        I('thirteen', 'thirteen', 'mười ba (13)', 'blocks:13', 'Nhấn vào âm cuối: thir-TEEN. Một thanh mười và ba chấm.', { sit: 'Bạn thấy 1 thanh mười và 3 chấm. Đó là số mấy?' }),
        I('thirty', 'thirty', 'ba mươi (30)', 'blocks:30', 'Nhấn vào âm đầu: THIR-ty. Ba thanh mười.', { sit: 'Bạn thấy 3 thanh mười. Đó là số mấy?' })
      ],
      [
        D([
          ['Anna', 'How many chairs do we need?', 'Chúng ta cần bao nhiêu cái ghế?'],
          ['Lan', 'Thirteen.', 'Mười ba.'],
          ['Anna', 'Thirteen or thirty?', 'Mười ba hay ba mươi?'],
          ['Lan', 'Thirteen. Not thirty!', 'Mười ba. Không phải ba mươi!'],
          ['Anna', 'Great. Thank you!', 'Tuyệt. Cảm ơn bạn!']
        ], G('Họ cần bao nhiêu cái ghế?', '13', ['30', '3'], 'Lan nói “Thirteen. Not thirty!” — tức là 13, không phải 30.')),
        X('numbers'),
        PH(['howmany', 'five', 'ten', 'thirteen', 'thirty']),
        Q('Nghe và chọn số.', '13', ['30', '3'], 'Nghe âm cuối dài và rõ: thir-TEEN.', { listen: 'thirteen', show: 'thirteen' }),
        Q('Nghe và chọn số.', '30', ['13', '3'], 'Nghe âm đầu mạnh, âm cuối ngắn: THIR-ty.', { listen: 'thirty', show: 'thirty' }),
        M([['blocks:5', 'five'], ['blocks:10', 'ten'], ['blocks:13', 'thirteen'], ['blocks:30', 'thirty']]),
        F('One, two, three, four, ___.', 'five', [], 'Sau “four” là “five”.', { img: 'blocks:5' }),
        S(['five', 'ten', 'thirteen', 'thirty']),
        P('Viết bằng chữ: số 13 và số 30.', [[/thirteen/i, 'Số 13 là “thirteen”.'], [/thirty/i, 'Số 30 là “thirty”.']], 'Thirteen and thirty.', 'Hãy nhớ: -teen (13–19) kết thúc rõ ở “teen”; -ty (20, 30, 40…) nhấn ở âm đầu.', { uses: ['thirteen', 'thirty'] })
      ]),

    L('0.3.2', 'Tuổi của bạn và của người khác', 'Tôi có thể hỏi và nói tuổi.', 'chat',
      'Tom, Lan và Minh nói chuyện và so sánh tuổi một cách vui vẻ.',
      [
        I('howold', 'How old are you?', 'Bạn bao nhiêu tuổi?', 'cake_q', 'Với bạn bè và người cùng trang lứa thì ổn; với người lớn tuổi hoặc trong công việc, ta thường không hỏi tuổi.', { key: 'old', sit: 'Một người bạn cùng lớp muốn biết tuổi bạn. Họ hỏi gì?' }),
        I('imyears', 'I’m twenty-five years old.', 'Tôi 25 tuổi.', 'cake', 'Có thể nói gọn: “I’m twenty-five.” Số hai chữ số: hai chục + đơn vị, nối bằng gạch: twenty-five.', { key: 'years', sit: 'Bạn 25 tuổi. Bạn trả lời thế nào?' }),
        I('howoldhe', 'How old is he?', 'Anh ấy bao nhiêu tuổi?', 'he_q', 'Với anh ấy/cô ấy: “How old is he/she?”', { key: 'is' }),
        I('hes30', 'He’s thirty.', 'Anh ấy ba mươi tuổi.', 'he_30', 'Không cần nói “years old”: “He’s thirty.” là đủ.', { sit: 'Minh 30 tuổi. Ai đó hỏi tuổi của Minh.' })
      ],
      [
        D([
          ['Tom', 'How old are you, Lan?', 'Lan, bạn bao nhiêu tuổi?'],
          ['Lan', 'I’m twenty-four. How old are you?', 'Mình 24 tuổi. Còn bạn?'],
          ['Tom', 'I’m twenty-six years old.', 'Mình 26 tuổi.'],
          ['Lan', 'And how old is Minh?', 'Còn Minh bao nhiêu tuổi?'],
          ['Tom', 'He’s thirty.', 'Anh ấy ba mươi tuổi.']
        ], G('Ai lớn tuổi nhất trong ba người?', 'Minh', ['Tom', 'Lan'], 'Minh 30, Tom 26, Lan 24.')),
        PH(['howold', 'imyears', 'howoldhe', 'hes30']),
        Q('Nghe và chọn số tuổi.', '19', ['90', '14'], 'Câu nghe được là “I’m nineteen.” — nhấn ở âm cuối “teen”.', { listen: 'I’m nineteen.' }),
        Q('Hình: một người đàn ông 30 tuổi. Ai đó hỏi “How old is he?” Bạn đáp?', 'He’s thirty.', [['I’m thirty.', 'Bạn đang nói về anh ấy, không phải về bạn.'], ['He’s thirteen.', 'Số này là 13, không phải 30.']], '“He’s” + số tuổi.', { img: 'he_30' }),
        F('I’m twenty-five years ___.', 'old', [], 'Cụm cố định: “years old”.'),
        O('Sắp xếp: “Bạn bao nhiêu tuổi?”', 'How old are you?'),
        S(['How old are you?', 'I’m twenty-five years old.', 'He’s thirty.']),
        P('Viết một câu nói tuổi của bạn (hoặc tuổi bạn muốn dùng để luyện tập).', [[new RegExp('\\b(i\'?m|i am)\\s+' + NUMW, 'i'), 'Dùng I’m + số, ví dụ: I’m twenty-five.']], 'I’m twenty-five years old.', 'Có thể viết số bằng chữ số, ví dụ I’m 25.', { uses: ['imyears'] })
      ]),

    L('0.3.3', 'Số điện thoại', 'Tôi có thể hỏi, đọc và xác nhận số điện thoại.', 'desk',
      'Anna cần số điện thoại của Lan để nhắn lịch học. Hãy nghe cách đọc từng số.',
      [
        I('phoneq', 'What’s your phone number?', 'Số điện thoại của bạn là gì?', 'phone_q', '“Phone number” gồm hai từ.', { key: 'number', sit: 'Bạn cần xin số điện thoại của người đối diện.' }),
        I('mynum', 'My phone number is 0912 345 678.', 'Số điện thoại của tôi là 0912 345 678.', 'phone_num', 'Đọc từng số một và nghỉ giữa các nhóm: zero nine one two, three four five, six seven eight.', { say: 'My phone number is zero nine one two, three four five, six seven eight.', key: 'number' }),
        I('zero', 'zero / oh', 'số 0', 'zero_big', 'Số 0 đọc “zero” hoặc “oh” (giống chữ O) trong số điện thoại.', { say: 'zero. oh.' }),
        I('rightq', 'Is that right?', 'Có đúng không ạ?', 'right_q', 'Dùng để xác nhận lại thông tin vừa nghe.', { sit: 'Bạn vừa nghe một số điện thoại và muốn kiểm tra mình nghe đúng chưa.' })
      ],
      [
        D([
          ['Anna', 'What’s your phone number?', 'Số điện thoại của em là gì?'],
          ['Lan', 'It’s zero nine one two, three four five, six seven eight.', 'Là không chín một hai, ba bốn năm, sáu bảy tám.'],
          ['Anna', 'Zero nine one two, three four five, six seven eight. Is that right?', 'Không chín một hai, ba bốn năm, sáu bảy tám. Có đúng không?'],
          ['Lan', 'Yes, that’s right.', 'Vâng, đúng rồi.']
        ], G('Số điện thoại của Lan kết thúc bằng các số nào?', '678', ['687', '876'], 'Lan đọc “six seven eight” — 678.')),
        PH(['phoneq', 'mynum', 'zero', 'rightq']),
        Q('Nghe và chọn số điện thoại.', '089 456', ['098 465', '089 465'], 'Nghe từng số: zero eight nine, four five six.', { listen: 'zero eight nine, four five six', show: 'zero eight nine, four five six' }),
        Q('Trong “oh seven”, “oh” là số mấy?', '0', ['1', '8'], '“Oh” là cách đọc khác của số 0.'),
        F('What’s your phone ___?', 'number', [], 'Cụm “phone number”.', { img: 'phone_q' }),
        O('Sắp xếp: “Số điện thoại của bạn là gì?”', 'What’s your phone number?'),
        S(['What’s your phone number?', 'Is that right?', 'Yes, that’s right.']),
        P('Anna hỏi “What’s your phone number?” Hãy trả lời bằng một số điện thoại luyện tập (viết bằng chữ số hoặc chữ).', [[/\b(is|it'?s)\b/i, 'Bắt đầu bằng It’s hoặc My phone number is.'], [new RegExp(NUMW + '[\\s,-]*' + NUMW, 'i'), 'Thêm các số của số điện thoại.']], 'It’s zero nine one two, three four five, six seven eight.', 'Khi nói, đọc từng số một và nghỉ giữa các nhóm số.', { uses: ['mynum'] })
      ]),

    L('0.3.4', 'Ngày, tháng và sinh nhật', 'Tôi có thể nói thứ, ngày và ngày sinh của mình.', 'chat',
      'Tom và Lan nói chuyện về sinh nhật. Họ nhận ra sinh nhật của Lan sắp đến!',
      [
        I('whatday', 'What day is it today?', 'Hôm nay là thứ mấy?', 'cal_q', '“Day” ở đây là thứ trong tuần.', { key: 'day', sit: 'Bạn quên hôm nay là thứ mấy.' }),
        I('itsmon', 'It’s Monday.', 'Hôm nay là thứ Hai.', 'cal:mon', 'Tên thứ luôn viết hoa chữ cái đầu: Monday, Tuesday…', { key: 'Monday' }),
        I('tomorrow', 'tomorrow', 'ngày mai', 'cal_tmr', '“Tomorrow” = ngày sau hôm nay.'),
        I('bdayq', 'When is your birthday?', 'Sinh nhật của bạn khi nào?', 'bday_q', '“When” hỏi về thời điểm.', { key: 'birthday', sit: 'Bạn muốn biết ngày sinh nhật của bạn mình.' }),
        I('bdaya', 'It’s on May fifth.', 'Sinh nhật là ngày 5 tháng 5.', 'bday_a', 'Nói tháng trước, ngày sau; ngày dùng số thứ tự: first, second, third, fourth, fifth…', { key: 'fifth', say: 'It’s on May fifth.' })
      ],
      [
        D([
          ['Tom', 'When is your birthday, Lan?', 'Lan, sinh nhật của bạn khi nào?'],
          ['Lan', 'It’s on May fifth.', 'Ngày 5 tháng 5.'],
          ['Tom', 'What day is it today?', 'Hôm nay là thứ mấy?'],
          ['Lan', 'It’s Monday, May fourth.', 'Hôm nay là thứ Hai, ngày 4 tháng 5.'],
          ['Tom', 'Oh! Your birthday is tomorrow!', 'Ồ! Sinh nhật bạn là ngày mai!'],
          ['Lan', 'Yes!', 'Đúng vậy!']
        ], G('Sinh nhật của Lan là khi nào so với hôm nay?', 'Ngày mai', ['Hôm nay', 'Tuần sau'], 'Hôm nay là 4/5, sinh nhật là 5/5 nên là ngày mai.')),
        X('days'),
        X('months'),
        PH(['whatday', 'itsmon', 'tomorrow', 'bdayq', 'bdaya']),
        Q('Hôm nay là thứ Hai. Ngày mai là thứ mấy?', 'Tuesday', ['Sunday', 'Wednesday'], 'Thứ Hai (Monday) → thứ Ba (Tuesday).'),
        Q('Nghe và chọn ngày.', 'Ngày 3 tháng 3', ['Ngày 13 tháng 3', 'Ngày 30 tháng 3'], 'Câu nghe được là “March third” — số thứ tự “third” khác “thirteenth”.', { listen: 'It’s on March third.' }),
        F('What ___ is it today?', 'day', [], 'Hỏi thứ trong tuần: “What day is it today?”'),
        O('Sắp xếp: “Sinh nhật của bạn khi nào?”', 'When is your birthday?'),
        S(['What day is it today?', 'It’s Monday.', 'It’s on May fifth.']),
        P('Viết một câu nói ngày sinh của bạn (hoặc một ngày luyện tập).', [[new RegExp('\\b' + MONTHW + '\\b', 'i'), 'Nhớ nói tháng bằng tên tiếng Anh, ví dụ May.'], [/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|\d+(st|nd|rd|th))\b|\b\d{1,2}\b/i, 'Nói ngày bằng số thứ tự, ví dụ fifth.']], 'My birthday is on May fifth.', 'Nói tháng trước, ngày sau: May fifth.', { uses: ['bdaya'] })
      ]),

    L('0.3.5', 'Giờ giấc', 'Tôi có thể hỏi và nói giờ đúng và rưỡi.', 'club',
      'Lan sắp trễ lớp. Cô hỏi Anna xem bây giờ là mấy giờ và lớp bắt đầu khi nào.',
      [
        I('whattime', 'What time is it?', 'Bây giờ là mấy giờ?', 'clock_q', 'Câu hỏi giờ phổ biến nhất.', { key: 'time', sit: 'Bạn quên mất giờ. Bạn hỏi người bên cạnh thế nào?' }),
        I('oclock', 'It’s seven o’clock.', 'Bây giờ là 7 giờ đúng.', 'clock:7:00', '“O’clock” dùng cho giờ chẵn, đúng.', { key: 'o’clock' }),
        I('halfpast', 'It’s half past seven.', 'Bây giờ là 7 giờ rưỡi.', 'clock:7:30', '“Half past seven” = bảy giờ hơn nửa tiếng = 7:30.', { key: 'half', sit: 'Đồng hồ chỉ 7:30. Bạn nói gì khi được hỏi giờ?' }),
        I('classq', 'What time is the class?', 'Lớp học lúc mấy giờ?', 'class_time', '“What time is…?” hỏi giờ của một sự kiện.', { key: 'class' })
      ],
      [
        D([
          ['Lan', 'Excuse me. What time is it?', 'Xin lỗi. Bây giờ là mấy giờ ạ?'],
          ['Anna', 'It’s half past five.', 'Bây giờ là năm giờ rưỡi.'],
          ['Lan', 'And what time is the class?', 'Vậy lớp học lúc mấy giờ ạ?'],
          ['Anna', 'It’s at six o’clock.', 'Lớp lúc sáu giờ.'],
          ['Lan', 'Thank you!', 'Cảm ơn cô!']
        ], G('Còn bao lâu nữa thì lớp bắt đầu?', '30 phút', ['1 giờ', '10 phút'], 'Bây giờ là 5:30, lớp lúc 6:00 nên còn 30 phút.')),
        PH(['whattime', 'oclock', 'halfpast', 'classq']),
        Q('Đồng hồ chỉ 3:30. Bạn nói gì?', 'It’s half past three.', [['It’s three o’clock.', 'Đó là 3:00 đúng.'], ['It’s half past four.', 'Đó là 4:30.']], '“Half past three” = 3:30.', { img: 'clock:3:30' }),
        M([['clock:7:00', 'It’s seven o’clock.'], ['clock:7:30', 'It’s half past seven.'], ['clock:9:00', 'It’s nine o’clock.'], ['clock:9:30', 'It’s half past nine.']]),
        Q('Nghe và chọn giờ.', '2:30', ['2:00', '3:30'], 'Câu nghe được là “It’s half past two.”', { listen: 'It’s half past two.' }),
        F('It’s half ___ seven.', 'past', ['to', 'at'], '“Half past” = rưỡi.'),
        O('Sắp xếp: “Lớp học lúc mấy giờ?”', 'What time is the class?'),
        S(['What time is it?', 'It’s seven o’clock.', 'It’s half past seven.']),
        P('Lớp của bạn bắt đầu lúc 7 giờ rưỡi. Viết một câu nói giờ lớp học.', [[/\b(half past seven|7:30|seven thirty)\b/i, 'Giờ 7:30 là “half past seven”.']], 'The class is at half past seven.', 'Cũng có thể nói “seven thirty” — cách này cũng rất phổ biến.', { uses: ['halfpast'] })
      ])
  ],
  task: T({
    title: 'Đăng ký lớp học ở quầy',
    goal: 'Điền và nói thông tin cá nhân khi đăng ký.',
    scene: 'desk',
    profile: ['Tên: Minh', 'Tuổi: 24', 'Số điện thoại: 0912 345 678', 'Sinh nhật: 5 tháng 5', 'Lớp học: 6:30 chiều'],
    setup: 'Bạn là Minh. Hãy dùng thẻ thông tin bên dưới để trả lời Anna ở quầy đăng ký. Chú ý các số dễ nhầm: 13/30, 678/687.',
    turns: [
      { npc: 'How old are you?', vi: 'Anna hỏi tuổi bạn.', opts: [ok('I’m twenty-four.', 'Đúng.'), mid('Twenty-four.', 'Hiểu được, nhưng nên nói “I’m twenty-four.”'), bad('I’m forty-two.', 'Hai số này bị đảo: 24 là twenty-four.')] },
      { npc: 'What’s your phone number?', vi: 'Anna hỏi số điện thoại.', opts: [ok('It’s zero nine one two, three four five, six seven eight.', 'Đọc từng số, đúng thứ tự.'), mid('It’s 0912 345 678.', 'Số đúng. Khi nói, hãy đọc từng số một thay vì đọc chữ số.'), bad('It’s zero nine one two, three four five, six eight seven.', 'Hai số cuối bị đảo: phải là 678.')] },
      { npc: 'When is your birthday?', vi: 'Anna hỏi ngày sinh.', opts: [ok('It’s on May fifth.', 'Đúng ngày và tháng.'), bad('It’s on May fifteenth.', '“Fifteenth” là ngày 15, thẻ ghi ngày 5.'), bad('It’s on March fifth.', 'Sai tháng: thẻ ghi tháng 5 (May).')] },
      { npc: 'What time is the class?', vi: 'Anna hỏi bạn về giờ học trên thẻ.', opts: [ok('It’s half past six.', 'Đúng, 6:30.'), bad('It’s half past five.', 'Đó là 5:30, không phải 6:30.'), bad('It’s six o’clock.', 'Đó là 6:00 đúng.')] },
      { npc: 'Is that right? Twenty-four, May fifth, half past six.', vi: 'Anna đọc lại thông tin để xác nhận.', opts: [ok('Yes, that’s right. Thank you!', 'Xác nhận rõ ràng.'), mid('Yes.', 'Đúng, nhưng thêm “that’s right” sẽ tự nhiên hơn.'), bad('No, I’m not.', 'Thông tin Anna nói đều đúng với thẻ.')] }
    ],
    produce: P('Bây giờ viết thông tin của bạn (có thể tưởng tượng): tuổi, số điện thoại và ngày sinh. Viết 3 câu.',
      [[new RegExp('\\b(i\'?m|i am)\\s+' + NUMW, 'i'), 'Thêm câu nói tuổi: I’m twenty-four.'], [/\b(phone|number)\b/i, 'Thêm câu nói số điện thoại: My phone number is…'], [new RegExp('\\b' + MONTHW + '\\b', 'i'), 'Thêm câu nói ngày sinh có tên tháng, ví dụ: My birthday is on May fifth.']],
      'I’m twenty-four. My phone number is 0912 345 678. My birthday is on May fifth.', 'Ba câu ngắn là đủ cho một biểu mẫu.', { minSentences: 3 }),
    can: ['Tôi nghe và nói được số, nhất là 13/30.', 'Tôi nói được tuổi và số điện thoại.', 'Tôi nói được thứ, ngày sinh.', 'Tôi nói được giờ đúng và giờ rưỡi.']
  })
};
