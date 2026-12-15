/* Chương 0.4 — Đồ vật, người và nơi chốn quanh tôi */
CONTENT['0.4'] = {
  story: 'Lan giúp cô Anna dọn dẹp phòng sinh hoạt của câu lạc bộ. Có rất nhiều đồ vật cần gọi tên và tìm chỗ.',
  lessons: [
    L('0.4.1', 'Đây là gì?', 'Tôi có thể hỏi và gọi tên đồ vật bằng a/an.', 'classroom',
      'Anna cầm từng món đồ lên và hỏi Lan tên của chúng bằng tiếng Anh.',
      [
        I('whatis', 'What is this?', 'Đây là cái gì?', 'what_is', 'Trả lời bằng “It’s a…” hoặc “It’s an…”.', { key: 'What', sit: 'Bạn cầm một vật lạ và hỏi tên của nó.' }),
        I('book', 'a book', 'một quyển sách', 'book', '“A” đứng trước âm phụ âm: a book, a pen.'),
        I('pen', 'a pen', 'một cây bút', 'pen', ''),
        I('bag', 'a bag', 'một cái túi / ba lô', 'bag', ''),
        I('umbrella', 'an umbrella', 'một cái ô / dù', 'umbrella', '“An” đứng trước âm nguyên âm: an umbrella, an apple.')
      ],
      [
        D([
          ['Anna', 'What is this?', 'Đây là cái gì?'],
          ['Lan', 'It’s a book.', 'Đó là một quyển sách.'],
          ['Anna', 'And this?', 'Còn đây?'],
          ['Lan', 'It’s a pen.', 'Đó là một cây bút.'],
          ['Anna', 'And this?', 'Còn đây?'],
          ['Lan', 'It’s an umbrella.', 'Đó là một cái ô.']
        ], G('Món đồ cuối cùng Anna hỏi là gì?', 'Một cái ô', ['Một cái túi', 'Một quyển sách'], 'Lan nói “It’s an umbrella.”')),
        PH(['whatis', 'book', 'pen', 'bag', 'umbrella']),
        F('It’s ___ umbrella.', 'an', ['a'], '“Umbrella” bắt đầu bằng âm nguyên âm /ʌ/ nên dùng “an”.', { img: 'umbrella' }),
        F('It’s ___ pen.', 'a', ['an'], '“Pen” bắt đầu bằng phụ âm /p/ nên dùng “a”.', { img: 'pen' }),
        M([['book', 'a book'], ['pen', 'a pen'], ['bag', 'a bag'], ['umbrella', 'an umbrella']]),
        Q('Nghe và chọn đồ vật.', '@bag|Cái túi', ['@book|Quyển sách', '@pen|Cây bút'], 'Câu nghe được là “It’s a bag.”', { listen: 'It’s a bag.', show: 'It’s a bag.' }),
        R(['book', 'pen', 'bag', 'umbrella']),
        S(['What is this?', 'It’s a book.', 'It’s an umbrella.']),
        P('Chọn một đồ vật quanh bạn và viết: It’s a… hoặc It’s an…', [[/\bit'?s\s+(a|an)\s+[a-z]+/i, 'Viết It’s a/an + tên đồ vật, ví dụ: It’s a pen.']], 'It’s a pen.', 'Nếu chưa biết tên đồ vật bằng tiếng Anh, hãy hỏi: What is this?', { uses: ['book', 'pen'] })
      ]),

    L('0.4.2', 'Gần hay xa, một hay nhiều?', 'Tôi có thể chỉ và nói this, that, these, those.', 'classroom',
      'Lan để quên đồ trong phòng. Anna cầm từng món lên hỏi đó có phải của Lan không.',
      [
        I('this', 'This is my phone.', 'Đây là điện thoại của tôi.', 'this_phone', '“This” = cái này, gần bạn, một vật.', { key: 'This', sit: 'Điện thoại đang nằm ngay trong tay bạn.' }),
        I('that', 'That is my bag.', 'Kia là túi của tôi.', 'that_bag', '“That” = cái kia, xa bạn, một vật.', { key: 'That', sit: 'Cái túi của bạn nằm cuối phòng.' }),
        I('these', 'These are my keys.', 'Đây là chìa khóa của tôi.', 'these_keys', '“These” = những cái này, gần, nhiều vật. Dùng “are”.', { key: 'These', sit: 'Chìa khóa của bạn đang nằm ngay trước mặt.' }),
        I('those', 'Those are books.', 'Kia là những quyển sách.', 'those_books', '“Those” = những cái kia, xa, nhiều vật.', { key: 'Those' })
      ],
      [
        D([
          ['Anna', 'Is this your phone?', 'Đây có phải điện thoại của em không?'],
          ['Lan', 'Yes. This is my phone.', 'Vâng. Đây là điện thoại của em.'],
          ['Anna', 'Is that bag over there yours?', 'Cái túi ở đằng kia có phải của em không?'],
          ['Lan', 'Yes. That is my bag.', 'Vâng. Kia là túi của em.'],
          ['Anna', 'Are these your keys?', 'Đây có phải chìa khóa của em không?'],
          ['Lan', 'Yes. These are my keys.', 'Vâng. Đây là chìa khóa của em.'],
          ['Anna', 'And those books?', 'Còn những quyển sách kia?'],
          ['Lan', 'No. Those are Tom’s books.', 'Không ạ. Đó là sách của Tom.']
        ], G('Món đồ nào KHÔNG phải của Lan?', 'Những quyển sách', ['Điện thoại', 'Chìa khóa'], 'Lan nói “Those are Tom’s books.”')),
        PH(['this', 'that', 'these', 'those']),
        Q('Hình: điện thoại đang ở gần bạn. Câu nào đúng?', 'This is my phone.', [['That is my phone.', '“That” dùng cho vật ở xa.'], ['These are my phone.', '“These are” dùng cho nhiều vật.']], 'Gần + một vật = this.', { img: 'this_phone' }),
        Q('Hình: những quyển sách ở xa bạn. Câu nào đúng?', 'Those are books.', [['This is books.', 'Ở xa và nhiều vật — dùng “those are”.'], ['That are books.', '“That” đi với “is”, không phải “are”.']], 'Xa + nhiều vật = those are.', { img: 'those_books' }),
        F('___ are my keys.', 'These', ['This', 'That'], 'Chìa khóa ở gần và có nhiều chiếc nên dùng “these are”.', { img: 'these_keys' }),
        F('This ___ my phone.', 'is', [], 'Sau “this” ta dùng “is”.'),
        M([['this_phone', 'This is my phone.'], ['that_bag', 'That is my bag.'], ['these_keys', 'These are my keys.'], ['those_books', 'Those are books.']]),
        S(['This is my phone.', 'That is my bag.', 'These are my keys.']),
        P('Chỉ vào một đồ vật gần bạn và viết một câu với This is… hoặc These are…', [[/\b(this\s+is|this's|these\s+are)\b/i, 'Dùng This is… (một vật) hoặc These are… (nhiều vật).']], 'This is my phone.', 'Nếu vật ở xa, dùng That is… / Those are…', { uses: ['this', 'these'] })
      ]),

    L('0.4.3', 'Phòng của tôi', 'Tôi có thể nói trong phòng có gì bằng there is / there are.', 'room_a',
      'Lan gửi ảnh phòng mới của mình cho Anna xem và kể có những gì.',
      [
        I('bed', 'a bed', 'một cái giường', 'bed', ''),
        I('table', 'a table', 'một cái bàn', 'table', ''),
        I('chair', 'a chair', 'một cái ghế', 'chair', 'Số nhiều: two chairs.'),
        I('window', 'a window', 'một cái cửa sổ', 'window', ''),
        I('thereis', 'There is a lamp.', 'Có một cái đèn.', 'there_lamp', '“There is” dùng với một vật.', { key: 'is', sit: 'Trong phòng có một cái đèn và bạn muốn nói điều đó.' }),
        I('thereare', 'There are two chairs.', 'Có hai cái ghế.', 'there_chairs', '“There are” dùng với từ hai vật trở lên.', { key: 'are', sit: 'Trong phòng có hai cái ghế và bạn muốn nói điều đó.' })
      ],
      [
        D([
          ['Anna', 'What’s in your room, Lan?', 'Trong phòng em có gì, Lan?'],
          ['Lan', 'There is a bed and a table.', 'Có một cái giường và một cái bàn.'],
          ['Lan', 'There are two chairs.', 'Có hai cái ghế.'],
          ['Anna', 'Is there a window?', 'Có cửa sổ không?'],
          ['Lan', 'Yes, there is a window and a lamp.', 'Có ạ, có một cửa sổ và một cái đèn.']
        ], G('Phòng của Lan có mấy cái ghế?', '2', ['1', '3'], 'Lan nói “There are two chairs.”')),
        PH(['bed', 'table', 'chair', 'window', 'thereis', 'thereare']),
        Q('Hình phòng có 1 giường, 1 bàn và 2 ghế. Câu nào đúng?', 'There are two chairs.', [['There is two chairs.', 'Có hai vật thì dùng “are”, không dùng “is”.'], ['There are a chair.', '“A chair” là một vật nên dùng “is”.']], 'Một vật = there is; nhiều vật = there are.', { img: 'room_a' }),
        F('There ___ a lamp.', 'is', ['are'], '“A lamp” là một vật nên dùng “is”.', { img: 'there_lamp' }),
        F('There ___ two chairs.', 'are', ['is'], '“Two chairs” là nhiều vật nên dùng “are”.', { img: 'there_chairs' }),
        M([['bed', 'a bed'], ['table', 'a table'], ['chair', 'a chair'], ['window', 'a window']]),
        O('Sắp xếp: “Có một cái cửa sổ.”', 'There is a window.'),
        R(['bed', 'table', 'chair', 'window']),
        S(['There is a bed.', 'There are two chairs.', 'There is a window.']),
        P('Viết 2 câu mô tả phòng của bạn (hoặc phòng trong hình) với There is… và There are…', [[/\bthere\s+(is|are)\b/i, 'Dùng There is… (một vật) hoặc There are… (nhiều vật).']], 'There is a bed. There are two chairs.', 'Nhớ: một vật dùng “is”, nhiều vật dùng “are”.', { minSentences: 2, uses: ['thereis', 'thereare'] })
      ]),

    L('0.4.4', 'Ở đâu? On, in, under', 'Tôi có thể hỏi và nói đồ vật ở đâu.', 'room_b',
      'Lan không tìm thấy chìa khóa. Anna giúp Lan nhìn quanh phòng.',
      [
        I('wheremy', 'Where is my key?', 'Chìa khóa của tôi ở đâu?', 'where_my', 'Thay “key” bằng đồ vật bạn tìm.', { key: 'Where', sit: 'Bạn không tìm thấy chìa khóa và hỏi người bên cạnh.' }),
        I('on', 'on the table', 'ở trên bàn', 'prep:on', '“On” = tiếp xúc ở trên bề mặt.', { key: 'on' }),
        I('in', 'in the bag', 'ở trong túi', 'prep:in', '“In” = bên trong.', { key: 'in' }),
        I('under', 'under the chair', 'ở dưới ghế', 'prep:under', '“Under” = bên dưới.', { key: 'under' })
      ],
      [
        D([
          ['Lan', 'Where is my key?', 'Chìa khóa của em ở đâu?'],
          ['Anna', 'Is it on the table?', 'Nó ở trên bàn à?'],
          ['Lan', 'No, it isn’t.', 'Không ạ.'],
          ['Anna', 'Is it under the chair?', 'Nó ở dưới ghế à?'],
          ['Lan', 'No. Oh, look! It’s in my bag.', 'Không. À, nhìn kìa! Nó ở trong túi em.']
        ], G('Chìa khóa thật sự ở đâu?', 'Trong túi', ['Trên bàn', 'Dưới ghế'], 'Lan nói “It’s in my bag.”')),
        PH(['wheremy', 'on', 'in', 'under']),
        Q('Hình: chìa khóa ở dưới ghế. “Where is the key?”', 'It’s under the chair.', [['It’s on the chair.', 'Chìa khóa ở dưới ghế chứ không ở trên.'], ['It’s in the chair.', 'Hình cho thấy chìa khóa ở dưới ghế.']], '“Under” = bên dưới.', { img: 'prep:under' }),
        Q('Chọn hình đúng với “It’s in the bag.”', '@prep:in|Chìa khóa trong túi', ['@prep:on|Chìa khóa trên bàn', '@prep:under|Chìa khóa dưới ghế'], '“In” = bên trong.'),
        F('It’s ___ the table.', 'on', ['in', 'under'], 'Chìa khóa nằm trên mặt bàn.', { img: 'prep:on' }),
        M([['prep:on', 'on the table'], ['prep:in', 'in the bag'], ['prep:under', 'under the chair']]),
        O('Sắp xếp: “Chìa khóa của tôi ở đâu?”', 'Where is my key?'),
        R(['on', 'in', 'under']),
        S(['Where is my key?', 'It’s on the table.', 'It’s in my bag.']),
        P('Quyển sách của bạn đang ở trên giường. Viết một câu nói nó ở đâu.', [[/\b(on)\s+(the|my)\s+bed\b/i, 'Dùng “on the bed” cho vật nằm trên giường.']], 'It’s on the bed.', 'Nhớ: on = trên mặt, in = trong, under = dưới.', { uses: ['on'] })
      ]),

    L('0.4.5', 'Các nơi quanh tôi', 'Tôi có thể hỏi và nói vị trí các nơi trong một tòa nhà.', 'plan',
      'Một người khách mới đến câu lạc bộ và cần tìm vài nơi. Lan chỉ đường bằng tay.',
      [
        I('bathroom', 'the bathroom', 'nhà vệ sinh / phòng tắm', 'bathroom', 'Ở nơi công cộng, người ta thường hỏi “Where is the bathroom?” để tìm nhà vệ sinh.'),
        I('kitchen', 'the kitchen', 'nhà bếp', 'kitchen', ''),
        I('classroom', 'the classroom', 'lớp học', 'classroom', ''),
        I('wherebath', 'Where is the bathroom?', 'Nhà vệ sinh ở đâu?', 'where_bath', 'Thay “the bathroom” bằng nơi bạn cần tìm.', { key: 'Where', sit: 'Bạn đang ở một nơi lạ và cần đi vệ sinh.' }),
        I('overthere', 'It’s over there.', 'Nó ở đằng kia.', 'over_there', 'Thường đi kèm cử chỉ chỉ tay.', { key: 'over', sit: 'Ai đó hỏi nhà bếp ở đâu và bạn chỉ tay về phía cuối hành lang.' })
      ],
      [
        D([
          ['Tom', 'Excuse me. Where is the classroom?', 'Xin lỗi. Lớp học ở đâu vậy?'],
          ['Lan', 'It’s over there.', 'Ở đằng kia.'],
          ['Tom', 'Thanks! And where is the bathroom?', 'Cảm ơn! Còn nhà vệ sinh ở đâu?'],
          ['Lan', 'It’s over there, too.', 'Cũng ở đằng kia.']
        ], G('Tom muốn tìm những nơi nào?', 'Lớp học và nhà vệ sinh', ['Nhà bếp và cửa ra vào', 'Lớp học và nhà bếp'], 'Tom hỏi “Where is the classroom?” và “Where is the bathroom?”.')),
        PH(['bathroom', 'kitchen', 'classroom', 'wherebath', 'overthere']),
        Q('Bạn cần đi vệ sinh. Hỏi thế nào là đúng?', 'Where is the bathroom?', [['What is the bathroom?', 'Hỏi vị trí dùng “Where”, không phải “What”.'], ['Where are you bathroom?', 'Cấu trúc đúng là “Where is the bathroom?”.']], 'Hỏi vị trí: Where is…?'),
        M([['bathroom', 'the bathroom'], ['kitchen', 'the kitchen'], ['classroom', 'the classroom']]),
        Q('Nghe và chọn: người nói đang hỏi nơi nào?', 'Nhà bếp', ['Nhà vệ sinh', 'Lớp học'], 'Câu nghe được là “Where is the kitchen?”', { listen: 'Where is the kitchen?' }),
        F('Where ___ the kitchen?', 'is', ['are'], '“The kitchen” là một nơi nên dùng “is”.'),
        O('Sắp xếp: “Nó ở đằng kia.”', 'It’s over there.'),
        S(['Where is the bathroom?', 'It’s over there.']),
        P('Hỏi một người bằng tiếng Anh: nhà vệ sinh ở đâu?', [[/where\s+(is|’s|'s)\s+the\s+(bathroom|toilet)/i, 'Dùng cấu trúc Where is the bathroom?']], 'Excuse me. Where is the bathroom?', 'Thêm “Excuse me” ở đầu nghe lịch sự hơn.', { uses: ['wherebath'] })
      ])
  ],
  task: T({
    title: 'Mô tả căn phòng và tìm đồ vật',
    goal: 'Mô tả một căn phòng và tìm một đồ vật theo hướng dẫn.',
    scene: 'room_task',
    setup: 'Nhìn kỹ bức tranh. Minh gọi điện nhờ bạn tìm giúp vài thứ trong phòng. Hãy trả lời đúng theo hình.',
    turns: [
      { npc: 'I can’t find my key. Where is it?', vi: 'Minh nhờ bạn tìm chìa khóa.', opts: [ok('It’s on the table.', 'Đúng: chìa khóa nằm trên bàn.'), bad('It’s under the chair.', 'Dưới ghế là cái túi, không phải chìa khóa.'), bad('It’s in the bag.', 'Chìa khóa không ở trong túi.')] },
      { npc: 'Is my bag in the room?', vi: 'Minh hỏi cái túi có trong phòng không.', opts: [ok('Yes, it is. It’s under the chair.', 'Đúng, và nói rõ vị trí.'), mid('Yes, it is.', 'Đúng nhưng chưa nói cái túi ở đâu.'), bad('No, it isn’t.', 'Cái túi ở dưới ghế trong hình.')] },
      { npc: 'What is on the bed?', vi: 'Minh hỏi trên giường có gì.', opts: [ok('It’s a book.', 'Đúng.'), bad('It’s a pen.', 'Trên giường là một quyển sách.'), bad('It’s an umbrella.', 'Không có cái ô trên giường.')] },
      { npc: 'How many chairs are there?', vi: 'Minh hỏi trong phòng có mấy cái ghế.', opts: [ok('There are two chairs.', 'Đúng: nhiều vật nên dùng “are”.'), bad('There is two chairs.', 'Có hai ghế nên dùng “are”.'), bad('There are three chairs.', 'Trong hình chỉ có hai cái ghế.')] }
    ],
    produce: P('Bây giờ hãy mô tả căn phòng bằng 3 câu. Dùng There is / There are và on, in hoặc under.',
      [[/\bthere\s+(is|are)\b/i, 'Dùng There is… hoặc There are… để nói trong phòng có gì.'], [/\b(on|in|under)\s+(the|a|my)\b/i, 'Thêm một câu nói vị trí: It’s on / in / under the…']],
      'There is a bed. There are two chairs. The key is on the table.', 'Chỉ cần đúng và dễ hiểu.', { minSentences: 3 }),
    can: ['Tôi gọi tên và hỏi tên đồ vật.', 'Tôi phân biệt this/that, these/those.', 'Tôi nói được trong phòng có gì.', 'Tôi nói và hiểu được vị trí on/in/under.']
  })
};
