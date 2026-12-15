/* Chương 0.1 — Âm, chữ cái và chào hỏi */
CONTENT['0.1'] = {
  story: 'Bạn là Lan, vừa đến câu lạc bộ tiếng Anh của khu phố. Cô Anna là người điều phối câu lạc bộ.',
  lessons: [
    L('0.1.1', 'Chào theo thời điểm trong ngày', 'Tôi có thể chào đúng lúc và tạm biệt.', 'morning',
      'Sáng thứ Hai, Lan đến câu lạc bộ và gặp cô Anna ở cửa. Hãy nghe xem hai người nói gì.',
      [
        I('hello', 'Hello', 'Xin chào', 'wave', 'Trung tính, dùng được mọi lúc. Thân mật: “Hi”, “Hey” (với bạn bè, người cùng tuổi).', { sit: 'Bạn gặp một người mới vào buổi trưa và muốn chào. Bạn nói gì?' }),
        I('morning', 'Good morning', 'Chào buổi sáng', 'morning', 'Dùng từ sáng đến khoảng trước 12 giờ trưa.', { key: 'morning', sit: 'Bây giờ là 7 giờ sáng. Bạn chào cô giáo bằng câu nào?' }),
        I('afternoon', 'Good afternoon', 'Chào buổi chiều', 'afternoon', 'Dùng từ sau trưa đến khoảng 5–6 giờ chiều.', { key: 'afternoon', sit: 'Bây giờ là 3 giờ chiều. Bạn chào đồng nghiệp bằng câu nào?' }),
        I('goodbye', 'Goodbye', 'Tạm biệt', 'bye', 'Trung tính, hơi trang trọng. Thân mật: “Bye”, “See you”.', { sit: 'Buổi học kết thúc và bạn rời đi. Bạn nói gì?' })
      ],
      [
        D([
          ['Anna', 'Good morning!', 'Chào buổi sáng!'],
          ['Lan', 'Good morning!', 'Chào buổi sáng!'],
          ['Anna', 'Hello, Lan!', 'Xin chào, Lan!'],
          ['Lan', 'Hello!', 'Xin chào!'],
          ['Anna', 'Goodbye, Lan!', 'Tạm biệt, Lan!'],
          ['Lan', 'Goodbye!', 'Tạm biệt!']
        ], G('Lúc hai người gặp nhau là buổi nào trong ngày?', 'Buổi sáng', ['Buổi chiều', 'Buổi tối'], 'Cả hai nói “Good morning” nên đang là buổi sáng.')),
        PH(['hello', 'morning', 'afternoon', 'goodbye']),
        Q('Bây giờ là 3 giờ chiều. Bạn gặp cô Anna. Bạn nói gì?', 'Good afternoon!', [['Good morning!', 'Buổi sáng mới dùng “Good morning”. Hình bên cho thấy mặt trời đã lên cao.'], ['Goodbye!', 'Bạn mới gặp nhau nên chưa phải lúc tạm biệt.']], '“Afternoon” là buổi chiều.', { img: 'afternoon' }),
        M([['morning', 'Good morning'], ['afternoon', 'Good afternoon'], ['wave', 'Hello'], ['bye', 'Goodbye']]),
        F('Good ___, Anna!', 'morning', ['afternoon', 'goodbye'], 'Trong hình, mặt trời đang lên nên ta dùng “morning”.', { img: 'morning' }),
        Q('Nghe và chọn: người nói đang làm gì?', 'Chào vào buổi chiều', ['Chào vào buổi sáng', 'Tạm biệt'], 'Câu nghe được là “Good afternoon”.', { listen: 'Good afternoon!' }),
        S(['Hello!', 'Good morning!', 'Goodbye!']),
        P('Bạn gặp cô giáo lúc 8 giờ sáng. Viết lời chào bằng tiếng Anh.', [[/good\s*morning/i, 'Lúc 8 giờ sáng ta nói “Good morning”.']], 'Good morning!', 'Chỉ cần đúng cụm là đủ. Dấu chấm than làm lời chào nghe thân thiện hơn.', { uses: ['morning'] })
      ]),

    L('0.1.2', 'Tên chữ cái và đánh vần tên', 'Tôi có thể đánh vần tên mình bằng tiếng Anh.', 'desk',
      'Cô Anna đang ghi danh cho Lan. Cô cần viết đúng tên nên nhờ Lan đánh vần.',
      [
        I('name', 'name', 'tên', 'nametag', 'Đọc là /neɪm/ — nghe giống “nêm” kéo dài.'),
        I('spellq', 'How do you spell your name?', 'Bạn đánh vần tên mình thế nào?', 'spellq', '“Spell” là đọc từng chữ cái của một từ.', { sit: 'Bạn muốn biết cách viết tên của người đối diện. Bạn hỏi gì?', key: 'spell' }),
        I('itsl', 'It’s L-A-N.', 'Tên tôi viết là L-A-N.', 'spellans', 'Đọc tên từng chữ cái, nghỉ nhẹ giữa các chữ.', { sit: 'Người ta hỏi cách đánh vần tên bạn. Bạn bắt đầu câu trả lời thế nào?', key: 'It’s' }),
        I('thankyou', 'Thank you', 'Cảm ơn', 'thanks', 'Câu cảm ơn cơ bản nhất, dùng được mọi lúc. Thân mật: “Thanks”. Bạn sẽ gặp lại ở chương 0.5.')
      ],
      [
        D([
          ['Anna', 'What’s your name?', 'Bạn tên là gì?'],
          ['Lan', 'Lan.', 'Lan ạ.'],
          ['Anna', 'How do you spell your name?', 'Bạn đánh vần tên mình thế nào?'],
          ['Lan', 'It’s L-A-N.', 'Là L-A-N.'],
          ['Anna', 'L-A-N. Thank you!', 'L-A-N. Cảm ơn bạn!']
        ], G('Sau khi biết tên Lan, cô Anna hỏi thêm điều gì?', 'Cách viết tên', ['Tuổi của Lan', 'Số điện thoại của Lan'], 'Cô hỏi “How do you spell your name?” — tức là cách đánh vần tên.')),
        X('alphabet'),
        X('sounds', { pairs: [['B', 'bag', 'bag'], ['P', 'pen', 'pen'], ['K', 'key', 'key'], ['C', 'cup', 'cup'], ['T', 'table', 'table'], ['D', 'door', 'door']] }),
        PH(['name', 'spellq', 'itsl', 'thankyou']),
        Q('Nghe và chọn tên được đánh vần.', 'Minh', ['Mai', 'Nam'], 'Các chữ là M-I-N-H.', { listen: 'M. I. N. H.', show: 'M-I-N-H' }),
        Q('Nghe hai chữ cái. Chữ nào vừa được đọc?', 'J', ['G'], 'J đọc là “jay”, còn G đọc là “jee”. Hai chữ này hay bị nhầm nên hãy nghe kỹ.', { listen: 'jay', show: 'J' }),
        O('Sắp xếp thành câu hỏi: “Bạn đánh vần tên mình thế nào?”', 'How do you spell your name?'),
        P('Viết cách đánh vần tên của bạn, ví dụ: It’s L-A-N.', [[/[a-z]\s*[-–.]\s*[a-z]/i, 'Viết từng chữ cái, cách nhau bằng dấu gạch nối, ví dụ N-A-M.']], 'It’s M-I-N-H.', 'Nếu tên có dấu tiếng Việt, hãy đánh vần theo chữ cái không dấu (ví dụ Hằng → H-A-N-G).', { uses: ['itsl'] })
      ]),

    L('0.1.3', 'Nói tên và làm quen', 'Tôi có thể nói tên và đáp lại khi gặp người mới.', 'club',
      'Anna giới thiệu mình và hỏi tên Lan. Chú ý Lan đáp lại thế nào khi nghe “Nice to meet you”.',
      [
        I('iam', 'I’m Lan.', 'Tôi là Lan.', 'intro', '“I’m” là dạng rút gọn của “I am”. Thay “Lan” bằng tên của bạn.', { key: 'I’m', sit: 'Ai đó hỏi tên bạn. Bạn bắt đầu câu trả lời thế nào?' }),
        I('whatname', 'What’s your name?', 'Bạn tên là gì?', 'whatname', '“What’s” = “What is”.', { key: 'name', sit: 'Bạn muốn biết tên của người mới gặp. Bạn hỏi gì?' }),
        I('nicemeet', 'Nice to meet you.', 'Rất vui được gặp bạn.', 'handshake', 'Hợp khi gặp ai đó lần đầu; lịch sự nhưng không quá cứng. Nói kèm nụ cười và nhìn người kia.', { key: 'meet', sit: 'Người mới gặp nói tên của họ. Bạn nói gì để thể hiện sự vui mừng?' }),
        I('nicetoo', 'Nice to meet you, too.', 'Tôi cũng rất vui được gặp bạn.', 'handshake2', '“Too” nghĩa là “cũng”. Cách đáp khác: “You too.” (ngắn, thân mật), “Pleased to meet you.” (trang trọng hơn).', { key: 'too', sit: 'Ai đó nói “Nice to meet you.” Bạn đáp lại thế nào?' })
      ],
      [
        D([
          ['Anna', 'Hello! I’m Anna. What’s your name?', 'Xin chào! Tôi là Anna. Bạn tên là gì?'],
          ['Lan', 'I’m Lan.', 'Tôi là Lan.'],
          ['Anna', 'Nice to meet you, Lan.', 'Rất vui được gặp bạn, Lan.'],
          ['Lan', 'Nice to meet you, too.', 'Tôi cũng rất vui được gặp cô.']
        ], G('Hai người đang làm gì?', 'Làm quen và nói tên', ['Hỏi đường', 'Gọi món'], 'Họ nói tên và nói “Nice to meet you” — đó là lúc làm quen.')),
        PH(['iam', 'whatname', 'nicemeet', 'nicetoo']),
        OD('Sắp xếp các lượt nói thành một cuộc làm quen.', [['Anna', 'Hello! I’m Anna.'], ['Lan', 'Hi, I’m Lan.'], ['Anna', 'Nice to meet you.'], ['Lan', 'Nice to meet you, too.']], 'Người đầu tiên chào và nói tên, rồi hai bên đáp lại “Nice to meet you”.'),
        Q('Ai đó nói: “Nice to meet you.” Bạn đáp thế nào?', 'Nice to meet you, too.', [['I’m fine.', '“I’m fine” trả lời cho “How are you?”, không phải cho “Nice to meet you”.'], ['Goodbye.', 'Hai bạn vừa gặp nhau nên chưa phải lúc tạm biệt.']], 'Thêm “too” nghĩa là “tôi cũng vậy”.'),
        F('What’s your ___?', 'name', [], 'Câu hỏi tên là “What’s your name?”.', { img: 'whatname' }),
        Q('Ai đó hỏi: “What’s your name?” Câu trả lời nào phù hợp?', 'I’m Lan.', [['I’m fine.', 'Câu đó nói về cảm giác, không phải tên.'], ['Nice to meet you.', 'Câu này lịch sự nhưng chưa trả lời câu hỏi về tên.']], 'Nói “I’m” + tên của bạn.'),
        S(['I’m Lan.', 'What’s your name?', 'Nice to meet you, too.']),
        P('Anna nói: “Hi! I’m Anna. What’s your name?” Hãy trả lời bằng tên của bạn.', [[/\b(i'?m|i am|my name is)\s+[a-z]+/i, 'Bắt đầu bằng I’m và tên của bạn, ví dụ: I’m Lan.']], 'I’m Lan. Nice to meet you.', 'Bạn có thể thêm “Nice to meet you” cho tự nhiên hơn.', { uses: ['iam'] })
      ]),

    L('0.1.4', 'Hỏi thăm và đáp lại', 'Tôi có thể hỏi “How are you?” và trả lời ngắn.', 'chat',
      'Một tuần sau, Lan gặp lại Anna ở câu lạc bộ. Hai người hỏi thăm nhau.',
      [
        I('howru', 'How are you?', 'Bạn khỏe không?', 'howru', 'Người Anh/Mỹ hỏi câu này như một lời chào, trả lời ngắn là đủ. Thân mật hơn: “How’s it going?”.', { sit: 'Một người quen hỏi thăm sức khỏe bạn. Họ nói gì?' }),
        I('fine', 'I’m fine, thanks.', 'Tôi khỏe, cảm ơn.', 'fine', 'Câu trả lời an toàn, trung tính, dùng mọi lúc. Thân mật: “Pretty good, thanks.”, “Not bad.”', { key: 'fine', sit: 'Bạn ổn và muốn trả lời ngắn gọn lịch sự.' }),
        I('great', 'I’m great!', 'Tôi rất khỏe!', 'great', '“Great” mạnh hơn “fine”.', { key: 'great', sit: 'Hôm nay bạn rất vui. Bạn nói gì khi được hỏi thăm?' }),
        I('tired', 'I’m tired.', 'Tôi mệt.', 'tired', '“Tired” = mệt, buồn ngủ.', { key: 'tired', sit: 'Sau một ngày dài bạn rất mệt. Bạn nói gì?' }),
        I('andyou', 'And you?', 'Còn bạn thì sao?', 'andyou', 'Hỏi lại ngắn gọn để cuộc trò chuyện không bị dừng. Thân mật: “How about you?”.', { sit: 'Bạn vừa trả lời xong và muốn hỏi lại người kia.' })
      ],
      [
        D([
          ['Anna', 'Hi, Lan! How are you?', 'Chào Lan! Bạn khỏe không?'],
          ['Lan', 'I’m fine, thanks. And you?', 'Tôi khỏe, cảm ơn. Còn cô thì sao?'],
          ['Anna', 'I’m great, thank you!', 'Tôi rất khỏe, cảm ơn bạn!']
        ], G('Anna cảm thấy thế nào?', 'Rất khỏe', ['Mệt', 'Không khỏe'], 'Anna nói “I’m great” — rất khỏe.')),
        PH(['howru', 'fine', 'great', 'tired', 'andyou']),
        Q('Bạn mệt sau một ngày dài. Ai đó hỏi “How are you?” Bạn nói gì?', 'I’m tired.', [['I’m Lan.', 'Đó là tên, không phải cảm giác.'], ['Nice to meet you.', 'Câu này dùng khi gặp lần đầu.']], '“Tired” là mệt.', { img: 'tired' }),
        M([['fine', 'I’m fine, thanks.'], ['great', 'I’m great!'], ['tired', 'I’m tired.']]),
        OD('Sắp xếp thành cuộc hỏi thăm.', [['Anna', 'Hi, Lan! How are you?'], ['Lan', 'I’m fine, thanks. And you?'], ['Anna', 'I’m great, thank you!']], '“How are you?” đứng trước, câu trả lời có “And you?” ở cuối.'),
        R(['fine', 'great', 'tired']),
        S(['How are you?', 'I’m fine, thanks. And you?', 'I’m tired.']),
        P('Bạn bè hỏi “How are you?” Bạn khỏe và vui. Hãy trả lời rồi hỏi lại.', [[/\b(fine|good|great|ok|okay|happy)\b/i, 'Dùng I’m fine hoặc I’m great để nói bạn ổn.'], [/and you|how about you|what about you/i, 'Nhớ hỏi lại: And you?']], 'I’m great, thanks. And you?', 'Hỏi lại giúp cuộc trò chuyện tiếp tục.', { uses: ['fine', 'andyou'] })
      ]),

    L('0.1.5', 'Chào đón và chia tay', 'Tôi có thể chào đón, chúc và hẹn gặp lại.', 'goodbye',
      'Buổi học kết thúc. Anna và Lan chào nhau ở cửa. Tối hôm đó Lan nhắn tin chúc bạn ngủ ngon.',
      [
        I('welcome', 'Welcome!', 'Chào mừng bạn!', 'welcome', 'Nói khi đón ai đến một nơi. Thân mật có thể thêm “Hey, welcome!”; trang trọng hơn: “Welcome to the club.”', { sit: 'Một người bạn mới đến câu lạc bộ lần đầu. Bạn nói gì để đón họ?' }),
        I('seeyou', 'See you tomorrow.', 'Hẹn mai gặp lại.', 'seeyou', 'Có thể thay “tomorrow” bằng “on Monday”, “later”…', { key: 'tomorrow', sit: 'Bạn sẽ gặp lại bạn mình vào ngày mai. Bạn nói gì khi chia tay?' }),
        I('niceday', 'Have a nice day.', 'Chúc một ngày tốt lành.', 'niceday', 'Dùng khi chia tay vào ban ngày.', { key: 'nice', sit: 'Bạn chia tay một người vào buổi chiều và muốn chúc họ.' }),
        I('youtoo', 'You too!', 'Bạn cũng vậy nhé!', 'youtoo', 'Dùng để đáp lại lời chúc: “Have a nice day.” — “You too!”', { sit: 'Ai đó chúc bạn “Have a nice day!” Bạn đáp lại thế nào?' }),
        I('goodnight', 'Good night.', 'Chúc ngủ ngon. / Chào tạm biệt buổi tối.', 'goodnight', 'Chỉ dùng khi chia tay buổi tối hoặc trước khi đi ngủ, không dùng để chào khi mới gặp.', { key: 'night', sit: 'Đã 10 giờ đêm và bạn sắp đi ngủ. Bạn nhắn gì cho bạn mình?' })
      ],
      [
        D([
          ['Anna', 'Welcome, Lan! Please come in.', 'Chào mừng Lan! Mời vào nhé.'],
          ['Lan', 'Thank you!', 'Cảm ơn cô!'],
          ['Anna', 'See you tomorrow!', 'Hẹn mai gặp lại!'],
          ['Lan', 'See you! Have a nice day.', 'Hẹn gặp! Chúc cô một ngày tốt lành.'],
          ['Anna', 'You too!', 'Cô cũng chúc bạn vậy nhé!']
        ], G('Hai người hẹn gặp lại vào lúc nào?', 'Ngày mai', ['Tối nay', 'Tuần sau'], 'Anna nói “See you tomorrow” — hẹn mai gặp lại.')),
        PH(['welcome', 'seeyou', 'niceday', 'youtoo', 'goodnight']),
        Q('Ai đó nói: “Have a nice day!” Bạn đáp lại thế nào?', 'You too!', [['I’m fine.', 'Đó là đáp lại “How are you?”.'], ['Good night.', 'Bây giờ vẫn là ban ngày.']], '“You too” = bạn cũng vậy.'),
        Q('Đã 10 giờ đêm, bạn nhắn cho bạn trước khi đi ngủ. Câu nào hợp nhất?', 'Good night.', [['Good morning.', 'Đây là câu chào buổi sáng.'], ['Welcome!', 'Câu này dùng để đón người mới đến.']], 'Ban đêm ta nói “Good night”.', { img: 'goodnight' }),
        F('See you ___.', 'tomorrow', ['night', 'morning'], 'Hẹn ngày mai: “See you tomorrow.”', { img: 'seeyou' }),
        R(['welcome', 'seeyou', 'niceday']),
        S(['Welcome!', 'See you tomorrow.', 'Have a nice day.']),
        P('Buổi học kết thúc. Hãy chào tạm biệt và hẹn gặp lại ngày mai.', [[/see you|goodbye|bye/i, 'Dùng See you tomorrow. hoặc Goodbye.'], [/tomorrow/i, 'Thêm “tomorrow” để nói rõ là ngày mai.']], 'Goodbye! See you tomorrow.', 'Có thể thêm “Have a nice day.” cho lịch sự.', { uses: ['seeyou'] })
      ])
  ],
  task: T({
    title: 'Gặp người mới ở câu lạc bộ',
    goal: 'Chào một người mới, nói tên và đánh vần tên.',
    scene: 'club',
    setup: 'Bạn đến câu lạc bộ lúc 9 giờ sáng. Cô Anna đang đứng ở cửa. Hãy đáp lại từng câu để cuộc trò chuyện diễn ra tự nhiên. Bạn có thể thử lại nếu chọn chưa phù hợp.',
    turns: [
      { npc: 'Good morning!', vi: 'Anna chào bạn lúc 9 giờ sáng.', opts: [ok('Good morning!', 'Rất tự nhiên.'), mid('Hello!', 'Được, nhưng lúc sáng “Good morning” hợp hơn.'), bad('Goodbye!', '“Goodbye” là tạm biệt, bạn vừa mới gặp.')] },
      { npc: 'I’m Anna. What’s your name?', vi: 'Anna tự giới thiệu và hỏi tên bạn.', opts: [ok('I’m Lan.', 'Đúng: I’m + tên.'), bad('I’m fine.', 'Đây là nói về cảm giác, chưa nói tên.'), bad('Good night.', 'Đây là lời chào buổi tối.')] },
      { npc: 'Nice to meet you, Lan.', vi: 'Anna nói rất vui được gặp bạn.', opts: [ok('Nice to meet you, too.', 'Đáp đúng.'), mid('Thank you.', 'Không sai nhưng “Nice to meet you, too” tự nhiên hơn.'), bad('Goodbye.', 'Chưa đến lúc tạm biệt.')] },
      { npc: 'How are you?', vi: 'Anna hỏi thăm bạn.', opts: [ok('I’m fine, thanks. And you?', 'Trả lời và hỏi lại — rất tốt.'), mid('I’m fine.', 'Đúng, nhưng nhớ hỏi lại “And you?” để cuộc trò chuyện tiếp tục.'), bad('I’m Lan.', 'Anna hỏi về cảm giác, không hỏi tên.')] },
      { npc: 'I’m great! How do you spell your name?', vi: 'Anna muốn ghi tên bạn vào danh sách.', opts: [ok('It’s L-A-N.', 'Đúng, từng chữ cái.'), bad('It’s Lan.', 'Anna muốn nghe từng chữ cái: L-A-N.'), bad('See you tomorrow.', 'Chưa phải lúc chia tay.')] },
      { npc: 'Thank you, Lan. See you tomorrow!', vi: 'Buổi gặp kết thúc.', opts: [ok('See you! Goodbye!', 'Kết thúc tự nhiên.'), mid('Goodbye!', 'Đúng, có thể thêm “See you!”.'), bad('Good morning!', 'Đây là câu chào lúc gặp, không phải lúc chia tay.')] }
    ],
    produce: P('Bây giờ là bạn thật sự. Viết 3 câu: chào, nói tên của bạn và đánh vần tên đó.',
      [[/\b(hello|hi|good\s+(morning|afternoon|evening))\b/i, 'Thêm một lời chào, ví dụ Hello! hoặc Good morning!'], [/\b(i'?m|i am|my name is)\s+[a-z]+/i, 'Thêm câu nói tên: I’m + tên của bạn.'], [/[a-z]\s*-\s*[a-z]/i, 'Thêm cách đánh vần: It’s N-A-M.']],
      'Hello! I’m Lan. It’s L-A-N.', 'Ba câu ngắn là đủ để làm quen.'),
    can: ['Tôi chào đúng thời điểm trong ngày.', 'Tôi nói được tên và hỏi tên người khác.', 'Tôi đánh vần được tên mình.', 'Tôi hỏi thăm và đáp lại ngắn gọn.']
  })
};
