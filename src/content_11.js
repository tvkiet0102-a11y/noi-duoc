/* Chương 1.1 — Gặp gỡ và giới thiệu */
CONTENT['1.1'] = {
  story: 'Cuối tuần, câu lạc bộ tổ chức buổi giao lưu ngôn ngữ. Lan gặp Ben, Sara và nhiều người mới.',
  lessons: [
    L('1.1.1', 'Công việc và việc học', 'Tôi có thể hỏi và nói về công việc hoặc việc học.', 'party',
      'Lan đến buổi giao lưu và ngồi cạnh Ben. Hai người hỏi nhau về công việc.',
      [
        I('whatdoyoudo', 'What do you do?', 'Bạn làm nghề gì? / Bạn đi làm hay đi học?', 'job_q', 'Không hỏi “bạn đang làm gì lúc này”, mà hỏi nghề nghiệp hoặc việc chính của bạn.', { key: 'do', sit: 'Bạn muốn biết người mới quen làm nghề gì.' }),
        I('student', 'I’m a student.', 'Tôi là học sinh / sinh viên.', 'student', 'Nói nghề: I’m a/an + nghề.', { key: 'student', sit: 'Bạn đang đi học. Ai đó hỏi “What do you do?”' }),
        I('nurse', 'I’m a nurse.', 'Tôi là y tá.', 'nurse', ''),
        I('teacher', 'I’m a teacher.', 'Tôi là giáo viên.', 'teacher', ''),
        I('office', 'I work in an office.', 'Tôi làm việc ở văn phòng.', 'office', '“Work in” + nơi làm việc.', { key: 'work', sit: 'Bạn làm việc trong một văn phòng và muốn nói điều đó.' }),
        I('studyuni', 'I study at university.', 'Tôi học ở trường đại học.', 'university', '“Study at” + trường.', { key: 'study' })
      ],
      [
        D([
          ['Ben', 'Hi, I’m Ben. What do you do?', 'Chào, mình là Ben. Bạn làm nghề gì?'],
          ['Lan', 'I’m a student. I study at university. What do you do?', 'Mình là sinh viên. Mình học ở đại học. Còn bạn làm nghề gì?'],
          ['Ben', 'I’m a nurse.', 'Mình là y tá.'],
          ['Lan', 'Nice! And your friend Sara?', 'Hay quá! Còn bạn của bạn, Sara?'],
          ['Ben', 'She works in an office.', 'Cô ấy làm việc ở văn phòng.']
        ], G('Ben làm nghề gì?', 'Y tá', ['Sinh viên', 'Giáo viên'], 'Ben nói “I’m a nurse.”')),
        PH(['whatdoyoudo', 'student', 'nurse', 'teacher', 'office', 'studyuni']),
        Q('“What do you do?” hỏi điều gì?', 'Bạn làm nghề gì (hoặc học gì)?', [['Bạn đang làm gì ngay lúc này?', 'Muốn hỏi việc đang làm lúc này, ta nói “What are you doing?”.'], ['Bạn thích làm gì?', 'Muốn hỏi sở thích, ta nói “What do you like to do?”.']], 'Hỏi nghề nghiệp hoặc việc chính.'),
        Q('Bạn là học sinh. Ai đó hỏi “What do you do?” Bạn đáp?', 'I’m a student.', [['I do a student.', 'Không lặp “do” trong câu trả lời, hãy nói I’m a…'], ['I’m student.', 'Thiếu “a” trước tên nghề: I’m a student.']], 'I’m + a/an + nghề.'),
        F('I’m ___ nurse.', 'a', ['an'], '“Nurse” bắt đầu bằng âm phụ âm /n/.', { img: 'nurse' }),
        F('I work ___ an office.', 'in', ['at', 'on'], '“Work in” + nơi làm việc là cấu trúc quen thuộc.', { img: 'office' }),
        M([['nurse', 'I’m a nurse.'], ['teacher', 'I’m a teacher.'], ['office', 'I work in an office.'], ['university', 'I study at university.']]),
        O('Sắp xếp: “Bạn làm nghề gì?”', 'What do you do?'),
        S(['What do you do?', 'I’m a student.', 'I work in an office.']),
        P('Ai đó hỏi “What do you do?” Hãy trả lời về chính bạn.', [[/\bi('?m| am)\s+(a|an)\s+[a-z]+|\bi\s+(work|study)\b/i, 'Dùng I’m a… hoặc I work in… / I study at…']], 'I’m a student. I study at university.', 'Có thể thêm nơi làm việc/học để người nghe biết rõ hơn.', { uses: ['student', 'whatdoyoudo'] })
      ]),

    L('1.1.2', 'Hỏi bằng Where, What, Who, Why', 'Tôi có thể hỏi và trả lời các câu hỏi Wh- thông dụng về công việc và việc học.', 'party',
      'Sara đến bàn của Lan và hỏi nhiều câu. Hãy để ý từ đầu câu: nó cho biết người ta muốn biết điều gì.',
      [
        I('wherework', 'Where do you work?', 'Bạn làm việc ở đâu?', 'work_where', 'Where → hỏi nơi chốn.', { key: 'Where', sit: 'Bạn muốn biết nơi làm việc của một người.' }),
        I('wherestudy', 'Where do you study?', 'Bạn học ở đâu?', 'study_where', ''),
        I('whatstudy', 'What do you study?', 'Bạn học ngành gì?', 'what_study', 'What → hỏi sự vật, nội dung.', { key: 'What' }),
        I('whoteacher', 'Who is your teacher?', 'Giáo viên của bạn là ai?', 'teacher_who', 'Who → hỏi người.', { key: 'Who' }),
        I('whylearn', 'Why are you learning English?', 'Vì sao bạn học tiếng Anh?', 'why_learn', 'Why → hỏi lý do.', { key: 'Why', sit: 'Bạn muốn biết lý do người khác học tiếng Anh.' }),
        I('because', 'Because I need it for work.', 'Vì tôi cần nó cho công việc.', 'because_work', '“Because” + lý do. Có thể thay phần sau: …I like it / …I want to travel.', { key: 'Because', sit: 'Ai đó hỏi vì sao bạn học tiếng Anh. Bạn học vì cần cho công việc.' })
      ],
      [
        D([
          ['Sara', 'Hi! Where do you study?', 'Chào! Bạn học ở đâu?'],
          ['Lan', 'I study at Hanoi University.', 'Mình học ở Đại học Hà Nội.'],
          ['Sara', 'What do you study?', 'Bạn học ngành gì?'],
          ['Lan', 'I study business.', 'Mình học kinh doanh.'],
          ['Sara', 'Why are you learning English?', 'Vì sao bạn học tiếng Anh?'],
          ['Lan', 'Because I need it for work.', 'Vì mình cần nó cho công việc.']
        ], G('Vì sao Lan học tiếng Anh?', 'Vì cần cho công việc', ['Vì thích du lịch', 'Vì bạn bè rủ'], 'Lan nói “Because I need it for work.”')),
        PH(['wherework', 'wherestudy', 'whatstudy', 'whoteacher', 'whylearn', 'because']),
        F('___ do you study? — At Hanoi University.', 'Where', ['What', 'Why'], 'Câu trả lời là một nơi chốn nên câu hỏi dùng “Where”.'),
        F('___ do you study? — I study business.', 'What', ['Where', 'Who'], 'Câu trả lời là một môn/ngành nên câu hỏi dùng “What”.'),
        F('___ are you learning English? — Because I like it.', 'Why', ['Where', 'What'], 'Câu trả lời bắt đầu bằng “Because” nên câu hỏi dùng “Why”.'),
        M([['Bạn làm việc ở đâu?', 'Where do you work?'], ['Giáo viên của bạn là ai?', 'Who is your teacher?'], ['Bạn học ngành gì?', 'What do you study?'], ['Vì sao bạn học tiếng Anh?', 'Why are you learning English?']], 'Nối nghĩa tiếng Việt với câu hỏi'),
        Q('Nghe và chọn: người nói đang hỏi điều gì?', 'Nơi làm việc', ['Lý do học tiếng Anh', 'Tên giáo viên'], 'Câu nghe được là “Where do you work?”', { listen: 'Where do you work?' }),
        O('Sắp xếp: “Vì sao bạn học tiếng Anh?”', 'Why are you learning English?'),
        S(['Where do you study?', 'What do you study?', 'Because I need it for work.']),
        P('Sara hỏi: “Why are you learning English?” Hãy trả lời bằng lý do thật của bạn.', [[/\bbecause\b/i, 'Bắt đầu bằng Because… để nói lý do.']], 'Because I need it for work.', 'Có thể thay phần sau: Because I like it. / Because I want to travel.', { uses: ['because'] })
      ]),

    L('1.1.3', 'Quốc tịch và thành phố', 'Tôi có thể hỏi và nói quốc tịch, thành phố mình sống.', 'party',
      'Ben và Lan hỏi nhau về quốc tịch và thành phố. Chú ý “Vietnam” và “Vietnamese” khác nhau.',
      [
        I('nationalityq', 'What’s your nationality?', 'Quốc tịch của bạn là gì?', 'passport', '“Nationality” là quốc tịch.', { key: 'nationality', sit: 'Bạn muốn biết quốc tịch của người đối diện.' }),
        I('vietnamese', 'I’m Vietnamese.', 'Tôi là người Việt Nam.', 'passport_vn', '“Vietnam” là tên nước; “Vietnamese” là quốc tịch/ngôn ngữ. Luôn viết hoa.', { key: 'Vietnamese', sit: 'Ai đó hỏi quốc tịch của bạn.' }),
        I('british', 'I’m British.', 'Tôi là người Anh.', null, 'Nước: the UK. Quốc tịch: British. Tương tự: Japanese, American, Korean…'),
        I('whichcity', 'Which city do you live in?', 'Bạn sống ở thành phố nào?', 'city_q', '“Which” hỏi lựa chọn trong một nhóm.', { key: 'Which', sit: 'Bạn muốn biết người kia sống ở thành phố nào.' }),
        I('hcmc', 'I live in Ho Chi Minh City.', 'Tôi sống ở Thành phố Hồ Chí Minh.', 'lives_city', '“Live in” + thành phố.', { key: 'in' })
      ],
      [
        D([
          ['Ben', 'What’s your nationality?', 'Quốc tịch của bạn là gì?'],
          ['Lan', 'I’m Vietnamese. What about you?', 'Mình là người Việt Nam. Còn bạn?'],
          ['Ben', 'I’m British.', 'Mình là người Anh.'],
          ['Lan', 'Which city do you live in?', 'Bạn sống ở thành phố nào?'],
          ['Ben', 'I live in London. And you?', 'Mình sống ở London. Còn bạn?'],
          ['Lan', 'I live in Ho Chi Minh City.', 'Mình sống ở Thành phố Hồ Chí Minh.']
        ], G('Ben sống ở đâu?', 'London', ['Hà Nội', 'Thành phố Hồ Chí Minh'], 'Ben nói “I live in London.”')),
        PH(['nationalityq', 'vietnamese', 'british', 'whichcity', 'hcmc']),
        F('I’m from Vietnam. I’m ___.', 'Vietnamese', ['Vietnam'], 'Sau “I’m” nói quốc tịch: Vietnamese, không phải tên nước.'),
        Q('Câu nào hỏi QUỐC TỊCH?', 'What’s your nationality?', [['Where do you live?', 'Câu này hỏi nơi bạn sống.'], ['What’s your name?', 'Câu này hỏi tên.']], '“Nationality” là quốc tịch.'),
        Q('Nghe và chọn quốc tịch.', 'Người Anh', ['Người Nhật', 'Người Việt'], 'Câu nghe được là “I’m British.”', { listen: 'I’m British.' }),
        F('Which ___ do you live in?', 'city', [], '“Which city…?” = thành phố nào.'),
        M([['Quốc tịch của bạn là gì?', 'What’s your nationality?'], ['Bạn sống ở thành phố nào?', 'Which city do you live in?'], ['Tôi là người Việt Nam.', 'I’m Vietnamese.']], 'Nối nghĩa tiếng Việt với câu tiếng Anh'),
        O('Sắp xếp: “Bạn sống ở thành phố nào?”', 'Which city do you live in?'),
        S(['What’s your nationality?', 'I’m Vietnamese.', 'I live in Ho Chi Minh City.']),
        P('Viết 2 câu: quốc tịch của bạn và thành phố bạn sống.', [[/\bi('?m| am)\s+[a-z]+/i, 'Nói quốc tịch: I’m Vietnamese.'], [/\blive\s+in\s+[a-z]+/i, 'Nói thành phố: I live in…']], 'I’m Vietnamese. I live in Hanoi.', 'Nhớ viết hoa chữ cái đầu của quốc tịch.', { minSentences: 2, uses: ['vietnamese', 'hcmc'] })
      ]),

    L('1.1.4', 'Giữ cho cuộc trò chuyện đi tiếp', 'Tôi có thể phản hồi ngắn và hỏi lại để cuộc trò chuyện không bị dừng.', 'chat',
      'Sara và Lan nói chuyện về việc học. Lan nhận ra: chỉ trả lời thôi thì cuộc trò chuyện sẽ dừng. Cô học thêm những câu phản hồi ngắn.',
      [
        I('whatabout', 'What about you?', 'Còn bạn thì sao?', 'aboutyou', 'Hỏi lại sau khi trả lời.', { key: 'about', sit: 'Bạn vừa trả lời xong và muốn hỏi lại người kia.' }),
        I('metoo', 'Me too.', 'Mình cũng vậy.', 'metoo', 'Rất thân mật; dùng khi bạn có cùng điều giống người nói. Với người lạ hoặc trang trọng hơn: “So do I.”', { key: 'too', sit: 'Bạn bè nói họ thích cà phê. Bạn cũng thích.' }),
        I('really', 'Really?', 'Thật sao?', 'really', 'Thể hiện ngạc nhiên hoặc quan tâm. Lên giọng ở cuối.', { sit: 'Bạn nghe một điều khiến bạn ngạc nhiên.' }),
        I('interesting', 'That sounds interesting.', 'Nghe thú vị đấy.', 'interesting', 'Cho người nói biết bạn quan tâm.'),
        I('isee', 'Oh, I see.', 'À, mình hiểu rồi.', 'isee', 'Dùng khi bạn vừa hiểu ra một điều.', { sit: 'Ai đó giải thích điều bạn chưa hiểu và bạn vừa hiểu.' })
      ],
      [
        D([
          ['Sara', 'I’m learning Japanese, too.', 'Mình cũng đang học tiếng Nhật.'],
          ['Lan', 'Really? That sounds interesting!', 'Thật sao? Nghe thú vị đấy!'],
          ['Sara', 'I study at night. What about you?', 'Mình học buổi tối. Còn bạn?'],
          ['Lan', 'I study in the morning.', 'Mình học buổi sáng.'],
          ['Sara', 'Oh, I see. I like the morning, too.', 'À, mình hiểu rồi. Mình cũng thích buổi sáng.'],
          ['Lan', 'Me too!', 'Mình cũng vậy!']
        ], G('Lan thường học vào lúc nào?', 'Buổi sáng', ['Buổi tối', 'Giữa trưa'], 'Lan nói “I study in the morning.”')),
        PH(['whatabout', 'metoo', 'really', 'interesting', 'isee']),
        Q('Bạn của bạn nói: “I love coffee.” Bạn cũng thích cà phê. Bạn nói gì?', 'Me too!', [['Really?', 'Câu này thể hiện ngạc nhiên, không phải “mình cũng vậy”.'], ['Oh, I see.', 'Câu này dùng khi vừa hiểu ra một điều.']], '“Me too” = mình cũng vậy.'),
        Q('Ai đó nói: “I study at midnight!” Bạn rất ngạc nhiên. Bạn nói gì?', 'Really?', [['Me too.', 'Chỉ nói thế khi bạn cũng làm như vậy.'], ['What about you?', 'Câu này hỏi lại, chưa thể hiện ngạc nhiên.']], '“Really?” cho thấy bạn ngạc nhiên và muốn nghe thêm.'),
        Q('Người kia vừa giải thích cách đi đến câu lạc bộ và bạn đã hiểu. Bạn nói gì?', 'Oh, I see.', [['Me too.', 'Bạn không có cùng điều với họ.'], ['Really?', 'Bạn không ngạc nhiên, bạn chỉ vừa hiểu ra.']], '“I see” = tôi hiểu rồi.'),
        F('Me ___!', 'too', [], '“Me too” là câu cố định.'),
        M([['aboutyou', 'What about you?'], ['metoo', 'Me too.'], ['really', 'Really?'], ['isee', 'Oh, I see.']]),
        O('Sắp xếp: “Còn bạn thì sao?”', 'What about you?'),
        S(['Really?', 'Me too.', 'What about you?']),
        P('Sara nói: “I live in Hanoi. What about you?” Hãy trả lời và thêm một phản hồi hoặc câu hỏi để giữ cuộc trò chuyện.', [[/\b(i live|i'?m from|i come from)\b/i, 'Trả lời câu hỏi: I live in…'], [/what about you|and you|really|me too|that sounds|how about you/i, 'Thêm một câu phản hồi hoặc hỏi lại: Really? / And you?']], 'I live in Da Nang. Really? That sounds interesting! What about you?', 'Một câu trả lời + một câu hỏi lại là công thức giúp cuộc trò chuyện đi tiếp.', { uses: ['whatabout'] })
      ]),

    L('1.1.5', 'Bắt chuyện với người lạ', 'Tôi có thể mở đầu cuộc trò chuyện và kết thúc lịch sự.', 'party',
      'Lan thấy Ben ngồi một mình. Cô muốn bắt chuyện nhưng chưa biết mở lời thế nào.',
      [
        I('seatfree', 'Is this seat free?', 'Chỗ này còn trống không?', 'seat_free', 'Cách mở lời tự nhiên, lịch sự với người lạ. Với bạn bè có thể chỉ nói “Mind if I sit here?”.', { key: 'free', sit: 'Bạn muốn ngồi cạnh một người lạ. Bạn hỏi gì?' }),
        I('joinyou', 'Can I join you?', 'Mình ngồi cùng được không?', 'join', 'Hỏi để cùng ngồi hoặc tham gia; thân mật, hợp với người cùng tuổi hoặc cùng nhóm.', { key: 'join' }),
        I('newhere', 'Are you new here?', 'Bạn mới đến đây à?', 'new_here', 'Gợi chuyện: người kia có thể kể từ khi nào họ đến.', { key: 'new', sit: 'Bạn thấy một người lạ trông như lần đầu đến đây.' }),
        I('knowanna', 'How do you know Anna?', 'Bạn quen cô Anna như thế nào?', 'know_anna', 'Câu hỏi quen thuộc ở các buổi gặp mặt.', { key: 'know' }),
        I('nicetalking', 'It was nice talking to you.', 'Rất vui được trò chuyện với bạn.', 'nice_talking', 'Dùng khi KẾT THÚC cuộc trò chuyện. Khác “Nice to meet you” (khi mới gặp). Thân mật hơn: “Good talking to you.”', { key: 'talking', sit: 'Cuộc trò chuyện sắp kết thúc và bạn phải đi.' })
      ],
      [
        D([
          ['Lan', 'Excuse me. Is this seat free?', 'Xin lỗi. Chỗ này còn trống không?'],
          ['Ben', 'Yes, it is. Please sit down.', 'Còn trống. Mời bạn ngồi.'],
          ['Lan', 'Thanks. Are you new here?', 'Cảm ơn. Bạn mới đến đây à?'],
          ['Ben', 'Yes, it’s my first time. How do you know Anna?', 'Vâng, đây là lần đầu của mình. Bạn quen cô Anna như thế nào?'],
          ['Lan', 'She’s my English teacher.', 'Cô ấy là giáo viên tiếng Anh của mình.'],
          ['Ben', 'I have to go now. It was nice talking to you.', 'Mình phải đi bây giờ. Rất vui được nói chuyện với bạn.'],
          ['Lan', 'You too!', 'Mình cũng vậy!']
        ], G('Ben có phải lần đầu đến câu lạc bộ không?', 'Đúng, đây là lần đầu', ['Không, anh ấy đến nhiều lần rồi', 'Không rõ'], 'Ben nói “Yes, it’s my first time.”')),
        PH(['seatfree', 'joinyou', 'newhere', 'knowanna', 'nicetalking']),
        Q('Bạn muốn ngồi vào ghế trống cạnh một người lạ. Bạn hỏi gì?', 'Is this seat free?', [['Where is this seat?', 'Câu này hỏi vị trí của ghế, không xin phép ngồi.'], ['What is this seat?', 'Câu này hỏi ghế là cái gì.']], 'Hỏi xem chỗ có trống không.'),
        Q('Cuộc trò chuyện kết thúc và bạn phải đi. Bạn nói gì?', 'It was nice talking to you.', [['Nice to meet you.', 'Câu này dùng khi mới gặp, không phải lúc kết thúc.'], ['Are you new here?', 'Đây là câu để mở chuyện.']], '“Was” cho thấy cuộc trò chuyện đã xong.'),
        F('How do you ___ Anna?', 'know', [], 'Cụm “How do you know…?”'),
        OD('Sắp xếp thành một cuộc bắt chuyện.', [['Lan', 'Excuse me. Is this seat free?'], ['Ben', 'Yes, it is. Please sit down.'], ['Lan', 'Thanks. Are you new here?'], ['Ben', 'Yes, it’s my first time.']], 'Mở lời bằng câu hỏi nhỏ, rồi hỏi tiếp.'),
        S(['Is this seat free?', 'Are you new here?', 'It was nice talking to you.']),
        P('Bắt chuyện với một người lạ: hỏi xem chỗ có trống không, rồi hỏi họ có phải mới đến không.', [[/seat.*free|can i (sit|join)/i, 'Hỏi chỗ ngồi: Is this seat free?'], [/new here|new\?/i, 'Hỏi tiếp: Are you new here?']], 'Excuse me. Is this seat free? Are you new here?', 'Hai câu hỏi nhỏ đủ để bắt đầu một cuộc trò chuyện.', { uses: ['seatfree', 'newhere'] })
      ])
  ],
  task: T({
    title: 'Bắt chuyện và duy trì ít nhất 5 lượt nói',
    goal: 'Bắt đầu một cuộc trò chuyện và duy trì ít nhất 5 lượt nói.',
    scene: 'party',
    minTurns: 5,
    profile: ['Bạn là Lan', 'Sinh viên, học ở Đại học Hà Nội', 'Học tiếng Anh vì cần cho công việc', 'Người đối diện: Ben, y tá, người Anh'],
    setup: 'Bạn thấy Ben ngồi một mình. Hãy mở lời, trả lời, hỏi lại và kết thúc lịch sự. Cuộc trò chuyện cần ít nhất 5 lượt nói của bạn.',
    turns: [
      { npc: '(Ben đang ngồi một mình.)', vi: 'Bạn muốn bắt chuyện với Ben.', opts: [ok('Excuse me. Is this seat free?', 'Mở lời tự nhiên.'), mid('Hello.', 'Được, nhưng thêm một câu hỏi sẽ giúp trò chuyện bắt đầu.'), bad('Goodbye.', 'Đây là lời chia tay, bạn mới bắt đầu.')] },
      { npc: 'Yes, it is. Please sit down. I’m Ben.', vi: 'Ben mời bạn ngồi và nói tên.', opts: [ok('Thanks. I’m Lan. Nice to meet you.', 'Cảm ơn, nói tên và chào — rất tốt.'), mid('Thanks.', 'Lịch sự, nhưng nên nói tên của bạn nữa.'), bad('I’m fine.', 'Ben không hỏi thăm sức khỏe.')] },
      { npc: 'Nice to meet you, too. What do you do?', vi: 'Ben hỏi nghề của bạn.', opts: [ok('I’m a student. What about you?', 'Trả lời và hỏi lại.'), mid('I’m a student.', 'Đúng, nhưng thêm “What about you?” để giữ cuộc trò chuyện.'), bad('I’m from Vietnam.', 'Ben hỏi nghề, không hỏi quê.')] },
      { npc: 'I’m a nurse. Where do you study?', vi: 'Ben hỏi bạn học ở đâu.', opts: [ok('I study at Hanoi University.', 'Đúng với thông tin của bạn.'), bad('I work in an office.', 'Bạn là sinh viên nên câu này không đúng.'), bad('It’s over there.', 'Câu này trả lời câu hỏi về vị trí.')] },
      { npc: 'Oh, I see. Why are you learning English?', vi: 'Ben hỏi lý do bạn học tiếng Anh.', opts: [ok('Because I need it for work.', 'Lý do rõ ràng.'), mid('Work.', 'Hiểu được, nhưng câu đầy đủ sẽ tự nhiên hơn.'), bad('I’m learning at night.', 'Không trả lời câu hỏi “Why”.')] },
      { npc: 'That sounds interesting! Sorry, I have to go now.', vi: 'Ben phải đi.', opts: [ok('It was nice talking to you. See you!', 'Kết thúc lịch sự.'), mid('Goodbye.', 'Đúng, nhưng “It was nice talking to you” ấm áp hơn.'), bad('Nice to meet you.', 'Câu này dùng khi mới gặp, không phải khi kết thúc.')] }
    ],
    produce: P('Bây giờ viết 3 câu hỏi bạn có thể hỏi một người mới quen để giữ cuộc trò chuyện.',
      [[/\?[\s\S]*\?/, 'Hãy viết ít nhất 2 câu hỏi, mỗi câu kết thúc bằng dấu ?'], [/\b(what|where|who|why|how|which|are you|do you)\b/i, 'Dùng từ để hỏi như What, Where, Why…']],
      'Where do you work? What do you study? What about you?', 'Hỏi thêm một câu là cách tốt nhất để cuộc trò chuyện đi tiếp.', { minSentences: 2 }),
    can: ['Tôi bắt chuyện được với người lạ.', 'Tôi hỏi và nói được nghề nghiệp, nơi học, quốc tịch.', 'Tôi hỏi lại và phản hồi để giữ cuộc trò chuyện.', 'Tôi kết thúc cuộc trò chuyện lịch sự.']
  })
};

/* Chương 1.2 — Gia đình và bạn bè */
CONTENT['1.2'] = {
  story: 'Lan mời Anna đến nhà chơi. Cô giới thiệu gia đình, bạn bè và kể về từng người.',
  lessons: [
    L('1.2.1', 'Các thành viên trong gia đình', 'Tôi có thể gọi tên người thân trong gia đình.', 'family_photo',
      'Lan cho Anna xem ảnh gia đình. Anna hỏi từng người là ai.',
      [
        I('mother', 'mother', 'mẹ', 'fam:mother', 'Thân mật: mom (Mỹ), mum (Anh).'),
        I('father', 'father', 'bố / ba', 'fam:father', 'Thân mật: dad.'),
        I('sister', 'sister', 'chị / em gái', 'fam:sister', 'Tiếng Anh không phân biệt chị và em. Nói rõ: older sister, younger sister.'),
        I('brother', 'brother', 'anh / em trai', 'fam:brother', 'Tương tự: older brother, younger brother.'),
        I('grandmother', 'grandmother', 'bà', 'fam:grandmother', 'Thân mật: grandma. Không phân biệt bà nội/bà ngoại.'),
        I('grandfather', 'grandfather', 'ông', 'fam:grandfather', 'Thân mật: grandpa.')
      ],
      [
        D([
          ['Anna', 'Is this your family?', 'Đây là gia đình em à?'],
          ['Lan', 'Yes. This is my mother, and this is my father.', 'Vâng. Đây là mẹ em, và đây là bố em.'],
          ['Anna', 'Who is that girl?', 'Cô gái kia là ai?'],
          ['Lan', 'She’s my sister. And that boy is my brother.', 'Đó là chị em. Và cậu bé kia là em trai em.'],
          ['Anna', 'And the old man and woman?', 'Còn ông bà này?'],
          ['Lan', 'They’re my grandfather and grandmother.', 'Họ là ông và bà của em.']
        ], G('Cô gái trong ảnh là ai của Lan?', 'Chị hoặc em gái', ['Mẹ', 'Bạn thân'], 'Lan nói “She’s my sister.”')),
        PH(['mother', 'father', 'sister', 'brother', 'grandmother', 'grandfather']),
        Q('Hình khoanh người này (bà). Đó là ai của bạn?', 'grandmother', ['mother', 'sister'], 'Người ở hàng trên cùng, phụ nữ lớn tuổi = bà.', { img: 'fam:grandmother' }),
        M([['fam:mother', 'mother'], ['fam:father', 'father'], ['fam:sister', 'sister'], ['fam:brother', 'brother'], ['fam:grandmother', 'grandmother'], ['fam:grandfather', 'grandfather']]),
        Q('Mẹ của mẹ bạn là ai của bạn?', 'grandmother', ['sister', 'mother'], 'Mẹ của bố hoặc mẹ bạn là bà (grandmother).'),
        F('This is my ___ . (người đàn ông là bố bạn)', 'father', ['mother', 'brother'], 'Bố = father.'),
        O('Sắp xếp: “Cô ấy là chị/em gái của tôi.”', 'She’s my sister.'),
        R(['mother', 'father', 'sister', 'brother', 'grandmother', 'grandfather']),
        S(['This is my mother.', 'She’s my sister.', 'They’re my grandfather and grandmother.']),
        P('Nói về 2 người trong gia đình bạn. Dùng This is my… hoặc She’s/He’s my…', [[/\b(this is|that is|that's|she'?s|he'?s)\s+my\s+[a-z]+/i, 'Dùng This is my… / She’s my… / He’s my…']], 'This is my mother. He’s my brother.', 'Mỗi câu một người là đủ rõ ràng.', { uses: ['mother', 'brother'] })
      ]),

    L('1.2.2', 'Anh chị em và con cái', 'Tôi có thể nói mình hoặc người khác có bao nhiêu anh chị em, con cái.', 'chat',
      'Ben và Lan nói về anh chị em của mình. Hãy chú ý “have” đổi thành “has” với anh ấy, cô ấy.',
      [
        I('sibq', 'Do you have any brothers or sisters?', 'Bạn có anh chị em không?', 'sib_q', 'Câu hỏi thân thiện khi làm quen.', { key: 'have', sit: 'Bạn muốn biết một người có anh chị em hay không.' }),
        I('onebro', 'I have one brother and one sister.', 'Tôi có một anh/em trai và một chị/em gái.', 'two_sibs', '“I have” + số lượng + người.', { key: 'have', sit: 'Bạn có một em trai và một chị gái.' }),
        I('hastwo', 'She has two children.', 'Cô ấy có hai đứa con.', 'two_kids', 'Với he/she: have → has.', { key: 'has', sit: 'Bạn nói về cô bạn có hai con.' }),
        I('onlychild', 'I’m an only child.', 'Tôi là con một.', 'only_child', '“Only child” = không có anh chị em.', { key: 'only' }),
        I('donthave', 'I don’t have any brothers or sisters.', 'Tôi không có anh chị em nào.', 'no_sibs', '“Don’t have any” = không có… nào.', { key: 'any' })
      ],
      [
        D([
          ['Ben', 'Do you have any brothers or sisters, Lan?', 'Lan, bạn có anh chị em không?'],
          ['Lan', 'Yes, I have one brother and one sister. Do you have any?', 'Có, mình có một em trai và một chị gái. Còn bạn?'],
          ['Ben', 'No, I’m an only child.', 'Không, mình là con một.'],
          ['Lan', 'And your friend Sara?', 'Còn Sara, bạn của bạn?'],
          ['Ben', 'She has two children.', 'Cô ấy có hai đứa con.']
        ], G('Ben có anh chị em không?', 'Không, anh ấy là con một', ['Có một em trai', 'Có hai chị gái'], 'Ben nói “I’m an only child.”')),
        PH(['sibq', 'onebro', 'hastwo', 'onlychild', 'donthave']),
        F('She ___ two children.', 'has', ['have'], 'Với she/he/it, “have” đổi thành “has”.', { img: 'two_kids' }),
        F('I ___ one brother.', 'have', ['has'], 'Với I, ta dùng “have”.'),
        Q('Câu nào đúng?', 'He has a sister.', [['He have a sister.', 'Với “he”, dùng “has”.'], ['He has a sisters.', 'Sau “a” dùng danh từ số ít: a sister.']], 'He/She + has.'),
        Q('Nghe và chọn: người nói có mấy anh chị em?', 'Hai', ['Một', 'Không có'], 'Câu nghe được là “I have two sisters.”', { listen: 'I have two sisters.' }),
        M([['sib_q', 'Do you have any brothers or sisters?'], ['two_kids', 'She has two children.'], ['only_child', 'I’m an only child.']]),
        O('Sắp xếp: “Cô ấy có hai đứa con.”', 'She has two children.'),
        S(['Do you have any brothers or sisters?', 'I have one brother.', 'She has two children.']),
        P('Hãy nói về anh chị em của bạn (hoặc nói bạn là con một).', [[/\bi\s+have\b|only child|don'?t have/i, 'Dùng I have… hoặc I’m an only child.']], 'I have one brother and one sister.', 'Nhớ: với I dùng have, với she/he dùng has.', { uses: ['onebro'] })
      ]),

    L('1.2.3', 'Giới thiệu người thân và bạn bè', 'Tôi có thể giới thiệu một người với người khác.', 'club',
      'Lan giới thiệu chị Mai và bạn thân Nam với cô Anna.',
      [
        I('thisismy', 'This is my sister, Mai.', 'Đây là chị gái mình, Mai.', 'intro_sister', 'Dùng “This is…” để giới thiệu một người đang đứng cạnh bạn.', { key: 'This', sit: 'Chị gái bạn đứng cạnh bạn và bạn giới thiệu chị với cô Anna.' }),
        I('meetmy', 'Meet my friend, Nam.', 'Hãy gặp bạn mình, Nam.', 'meet_friend', 'Cách khác để giới thiệu, thân mật hơn.', { key: 'Meet' }),
        I('hisname', 'His name is Nam.', 'Tên anh ấy là Nam.', 'his_name', '“His” = của anh ấy.', { key: 'His' }),
        I('hername', 'Her name is Mai.', 'Tên chị ấy là Mai.', 'her_name', '“Her” = của cô ấy.', { key: 'Her' }),
        I('bestfriend', 'He’s my best friend.', 'Anh ấy là bạn thân nhất của mình.', 'best_friend', '“Best friend” = bạn thân nhất.', { key: 'best' })
      ],
      [
        D([
          ['Lan', 'Anna, this is my sister, Mai.', 'Cô Anna, đây là chị gái em, Mai.'],
          ['Anna', 'Nice to meet you, Mai.', 'Rất vui được gặp em, Mai.'],
          ['Mai', 'Nice to meet you, too.', 'Em cũng rất vui được gặp cô.'],
          ['Lan', 'And meet my friend, Nam. He’s my best friend.', 'Và đây là bạn em, Nam. Anh ấy là bạn thân nhất của em.'],
          ['Nam', 'Hi! Nice to meet you.', 'Xin chào! Rất vui được gặp cô.']
        ], G('Nam là ai đối với Lan?', 'Bạn thân nhất', ['Anh trai', 'Giáo viên'], 'Lan nói “He’s my best friend.”')),
        X('poss'),
        PH(['thisismy', 'meetmy', 'hisname', 'hername', 'bestfriend']),
        F('She’s my sister. ___ name is Mai.', 'Her', ['His', 'My'], 'Nói về một người nữ dùng “her”.'),
        F('He’s my friend. ___ name is Nam.', 'His', ['Her', 'Your'], 'Nói về một người nam dùng “his”.'),
        M([['I', 'my'], ['you', 'your'], ['he', 'his'], ['she', 'her']], 'Nối đại từ với tính từ sở hữu'),
        Q('Bạn muốn giới thiệu bạn thân tên Nam với cô giáo. Câu nào tự nhiên?', 'Meet my friend, Nam.', [['I’m my friend, Nam.', '“I’m” là nói về chính bạn.'], ['He is meet Nam.', 'Cấu trúc “Meet my friend, Nam.” là một câu mệnh lệnh ngắn.']], 'Meet + người.'),
        O('Sắp xếp: “Tên chị ấy là Mai.”', 'Her name is Mai.'),
        S(['This is my sister, Mai.', 'Meet my friend, Nam.', 'He’s my best friend.']),
        P('Giới thiệu một người bạn của bạn: nói tên và quan hệ (2 câu).', [[/\b(this is|meet)\s+my\s+[a-z]+/i, 'Dùng This is my… hoặc Meet my…'], [/\b(his|her)\s+name\s+is\s+[a-z]+/i, 'Thêm tên: His/Her name is…']], 'This is my friend. His name is Nam.', 'Nhớ chọn his (nam) hoặc her (nữ).', { uses: ['thisismy', 'hisname'] })
      ]),

    L('1.2.4', 'Mô tả ngoại hình', 'Tôi có thể mô tả chiều cao, tóc và kính của một người.', 'family_photo',
      'Anna không biết ai là chị Mai trong ảnh. Lan mô tả chị ấy.',
      [
        I('tall', 'tall', 'cao', 'ppl:tall', ''),
        I('short', 'short', 'thấp', 'ppl:short', 'Cũng dùng cho tóc ngắn: short hair.'),
        I('longhair', 'long hair', 'tóc dài', 'ppl:long', 'Nói: She has long hair.'),
        I('shorthair', 'short hair', 'tóc ngắn', 'ppl:shorthair', 'Nói: He has short hair.'),
        I('glasses', 'glasses', 'kính (đeo mắt)', 'ppl:glasses', 'Luôn ở dạng số nhiều: glasses. Nói: She wears glasses.')
      ],
      [
        D([
          ['Anna', 'Which one is your sister?', 'Ai là chị gái của em?'],
          ['Lan', 'She’s tall, and she has long hair.', 'Chị ấy cao và có tóc dài.'],
          ['Anna', 'Is she the woman with glasses?', 'Chị ấy là người đeo kính phải không?'],
          ['Lan', 'Yes, she is.', 'Vâng đúng ạ.'],
          ['Anna', 'And your brother?', 'Còn em trai em?'],
          ['Lan', 'He’s short, and he has short hair.', 'Cậu ấy thấp, và có tóc ngắn.']
        ], G('Chị gái của Lan trông thế nào?', 'Cao, tóc dài, đeo kính', ['Thấp, tóc ngắn', 'Cao, tóc ngắn, không đeo kính'], 'Lan nói chị cao, tóc dài và Anna xác nhận chị đeo kính.')),
        PH(['tall', 'short', 'longhair', 'shorthair', 'glasses']),
        Q('Hình bên mô tả người nào?', 'She’s tall and she has long hair.', [['She’s short and she has short hair.', 'Người trong hình cao và có tóc dài.'], ['He’s tall and he has glasses.', 'Người trong hình là nữ và không đeo kính.']], 'Chú ý chiều cao và tóc trong hình.', { img: 'ppl:tall,long' }),
        F('She has long ___.', 'hair', [], '“Long hair” = tóc dài.'),
        M([['ppl:tall', 'tall'], ['ppl:short', 'short'], ['ppl:long', 'long hair'], ['ppl:shorthair', 'short hair'], ['ppl:glasses', 'glasses']]),
        O('Sắp xếp: “Anh ấy có tóc ngắn.”', 'He has short hair.'),
        R(['tall', 'short', 'longhair', 'shorthair', 'glasses']),
        S(['She’s tall.', 'She has long hair.', 'He wears glasses.']),
        P('Mô tả một người bạn bằng 2 câu: chiều cao và tóc (hoặc kính).', [[/\b(tall|short)\b/i, 'Nói chiều cao: tall hoặc short.'], [/\bhair\b|\bglasses\b/i, 'Thêm tóc hoặc kính: has long hair / wears glasses.']], 'She’s tall. She has long hair.', 'Nhớ dùng has (không phải have) cho he/she.', { minSentences: 2 })
      ]),

    L('1.2.5', 'Tính cách của một người', 'Tôi có thể dùng tính từ để nói về tính cách.', 'chat',
      'Anna hỏi Lan: “Chị em là người thế nào?” Lan cần những từ chỉ tính cách.',
      [
        I('friendly', 'friendly', 'thân thiện', 'trait:friendly', '“She’s friendly” = cô ấy dễ gần, thân thiện.'),
        I('funny', 'funny', 'hài hước', 'trait:funny', 'Cô ấy làm mọi người cười.'),
        I('shy', 'shy', 'nhút nhát, ngại ngùng', 'trait:shy', ''),
        I('kind', 'kind', 'tốt bụng', 'trait:kind', 'Hay giúp đỡ người khác.'),
        I('quiet', 'quiet', 'ít nói, trầm lặng', 'trait:quiet', 'Cũng có nghĩa “yên tĩnh”.'),
        I('hardworking', 'hard-working', 'chăm chỉ', 'trait:hardworking', '')
      ],
      [
        D([
          ['Anna', 'What’s your sister like?', 'Chị gái em là người thế nào?'],
          ['Lan', 'She’s friendly and kind. She helps everyone.', 'Chị ấy thân thiện và tốt bụng. Chị giúp mọi người.'],
          ['Anna', 'And your brother?', 'Còn em trai em?'],
          ['Lan', 'He’s quiet and a little shy. But he’s funny at home!', 'Cậu ấy ít nói và hơi nhút nhát. Nhưng ở nhà cậu ấy rất hài hước!']
        ], G('Em trai của Lan là người thế nào?', 'Ít nói, hơi nhút nhát nhưng hài hước ở nhà', ['Thân thiện và tốt bụng', 'Chăm chỉ và nghiêm túc'], 'Lan nói “He’s quiet and a little shy. But he’s funny at home!”')),
        PH(['friendly', 'funny', 'shy', 'kind', 'quiet', 'hardworking']),
        M([['trait:friendly', 'friendly'], ['trait:funny', 'funny'], ['trait:shy', 'shy'], ['trait:kind', 'kind'], ['trait:quiet', 'quiet'], ['trait:hardworking', 'hard-working']]),
        Q('Một người luôn giúp bạn mang đồ nặng. Bạn nói người đó là…', 'kind', ['shy', 'funny'], '“Kind” = tốt bụng, hay giúp đỡ.'),
        Q('Một người hay nói đùa làm cả lớp cười. Người đó…', 'funny', ['quiet', 'hard-working'], '“Funny” = hài hước.'),
        F('She’s very ___. She works hard every day.', 'hard-working', ['shy', 'quiet'], '“Hard-working” = chăm chỉ.'),
        O('Sắp xếp: “Cô ấy thân thiện.”', 'She’s friendly.'),
        R(['friendly', 'funny', 'shy', 'kind', 'quiet', 'hardworking']),
        S(['She’s friendly.', 'He’s quiet and shy.', 'She’s kind and funny.']),
        P('Dùng 2 tính từ để mô tả một người bạn của bạn.', [[/\b(friendly|funny|shy|kind|quiet|hard-?working)\b.*\b(friendly|funny|shy|kind|quiet|hard-?working)\b/i, 'Dùng 2 tính từ, ví dụ: She’s friendly and kind.']], 'He’s friendly and funny.', 'Nối hai tính từ bằng “and”.', { uses: ['friendly', 'kind'] })
      ])
  ],
  task: T({
    title: 'Giới thiệu chị Mai và trả lời câu hỏi',
    goal: 'Giới thiệu một người thân hoặc bạn bè và trả lời câu hỏi về người đó.',
    scene: 'photo_mai',
    profile: ['Mai: chị gái của bạn', '28 tuổi', 'Cao, tóc dài, đeo kính', 'Thân thiện và tốt bụng', 'Là y tá (không phải sinh viên)'],
    setup: 'Cô Anna nhìn ảnh gia đình và hỏi về chị Mai. Hãy trả lời đúng theo thẻ thông tin và hình.',
    turns: [
      { npc: 'Who is this in the photo?', vi: 'Anna hỏi người trong ảnh là ai.', opts: [ok('She’s my sister, Mai.', 'Rõ ràng và có tên.'), mid('Mai.', 'Hiểu được nhưng nên nói đầy đủ quan hệ.'), bad('She’s my mother.', 'Thẻ ghi Mai là chị gái bạn.')] },
      { npc: 'How old is she?', vi: 'Anna hỏi tuổi chị Mai.', opts: [ok('She’s twenty-eight.', 'Đúng, 28 tuổi.'), bad('She’s eighteen.', 'Hai số bị nhầm: 28 là twenty-eight.'), bad('I’m twenty-eight.', 'Bạn đang nói về chị Mai, dùng “She’s”.')] },
      { npc: 'Is she tall?', vi: 'Anna hỏi về chiều cao của chị.', opts: [ok('Yes, she is. She has long hair and glasses.', 'Trả lời và bổ sung chi tiết đúng với hình.'), mid('Yes, she is.', 'Đúng, bạn có thể nói thêm tóc dài và kính.'), bad('No, she isn’t. She’s short.', 'Chị Mai cao.')] },
      { npc: 'Is she friendly?', vi: 'Anna hỏi về tính cách.', opts: [ok('Yes, she’s friendly and kind.', 'Đúng với thẻ thông tin.'), mid('Yes.', 'Đúng, nhưng thêm tính từ sẽ rõ hơn.'), bad('No, she’s shy and quiet.', 'Thẻ cho biết chị Mai thân thiện và tốt bụng.')] },
      { npc: 'Is she a student?', vi: 'Anna hỏi nghề của chị Mai.', opts: [ok('No, she isn’t. She’s a nurse.', 'Phủ định rồi nói điều đúng.'), mid('No.', 'Đúng nhưng cụt.'), bad('Yes, she is.', 'Thẻ ghi chị Mai là y tá.')] }
    ],
    produce: P('Bây giờ nói về một người thân hoặc bạn bè thật của bạn: 4–5 câu (quan hệ, tuổi, ngoại hình, tính cách).',
      [[/\b(this is|he'?s|she'?s)\s+my\s+[a-z]+|\bmy\s+[a-z]+\s+is\b/i, 'Nói quan hệ: This is my… / She’s my…'], [/\b(tall|short|hair|glasses)\b/i, 'Thêm ngoại hình: tall, short hair, glasses…'], [/\b(friendly|funny|shy|kind|quiet|hard-?working)\b/i, 'Thêm tính cách: friendly, kind…']],
      'This is my sister, Mai. She’s twenty-eight. She’s tall and she has long hair. She’s friendly and kind.', 'Bốn câu ngắn là đủ để giới thiệu rõ ràng.', { minSentences: 4 }),
    can: ['Tôi gọi tên các thành viên trong gia đình.', 'Tôi nói được số anh chị em, con cái.', 'Tôi giới thiệu một người với người khác.', 'Tôi mô tả ngoại hình và tính cách cơ bản.']
  })
};
