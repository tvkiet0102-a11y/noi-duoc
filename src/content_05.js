/* Chương 0.5 — Khi cần trợ giúp */
CONTENT['0.5'] = {
  story: 'Lan đến quầy lễ tân của câu lạc bộ để hỏi lịch học. Người lễ tân nói khá nhanh nên Lan cần biết cách nhờ giúp.',
  lessons: [
    L('0.5.1', 'Khi chưa nghe kịp', 'Tôi có thể xin người khác nhắc lại khi chưa hiểu.', 'reception',
      'Lan hỏi lịch lớp học. Nhân viên lễ tân Kim nói rất nhanh và Lan chưa nghe kịp.',
      [
        I('dontund', 'I don’t understand.', 'Tôi không hiểu.', 'dont_understand', 'Cho người nghe biết bạn cần giúp, thay vì im lặng.', { key: 'understand', sit: 'Người kia nói nhanh và bạn không hiểu gì. Bạn nói gì?' }),
        I('repeat', 'Could you repeat that?', 'Bạn có thể nhắc lại được không?', 'repeat', 'Dùng khi bạn chưa nghe rõ hoặc nghe chưa kịp.', { key: 'repeat', sit: 'Bạn muốn người kia nói lại câu vừa rồi một lần nữa.' }),
        I('sorryq', 'Sorry?', 'Xin lỗi, bạn nói gì ạ?', 'sorry_q', 'Dùng khi chưa nghe rõ, lên giọng ở cuối. Ngắn và rất tự nhiên.', { sit: 'Bạn không nghe rõ một câu ngắn. Bạn phản ứng nhanh bằng một từ.' })
      ],
      [
        D([
          ['Kim', 'The class starts at nine on Monday in room twelve.', 'Lớp bắt đầu lúc chín giờ thứ Hai ở phòng mười hai.'],
          ['Lan', 'Sorry?', 'Xin lỗi, chị nói gì ạ?'],
          ['Kim', 'The class starts at nine on Monday.', 'Lớp bắt đầu lúc chín giờ thứ Hai.'],
          ['Lan', 'I don’t understand. Could you repeat that?', 'Em không hiểu. Chị nhắc lại được không ạ?']
        ], G('Lan làm gì khi không nghe kịp?', 'Xin người kia nhắc lại', ['Im lặng và đi ra', 'Đoán rồi trả lời'], 'Lan nói “Sorry?” và “Could you repeat that?”.')),
        PH(['dontund', 'repeat', 'sorryq']),
        Q('Bạn muốn nói “Tôi không hiểu”. Câu nào đúng?', 'I don’t understand.', [['I no understand.', 'Tiếng Anh dùng “don’t” trước động từ: I don’t understand.'], ['I’m not understand.', 'Không dùng “’m not” trước “understand”.']], 'I + don’t + understand.'),
        Q('Người kia nói nhanh và bạn chưa nghe rõ. Câu nào lịch sự để xin nhắc lại?', 'Could you repeat that, please?', [['Repeat!', 'Câu này nghe như ra lệnh.'], ['I repeat.', 'Câu này nghĩa là “tôi nhắc lại”, không phải nhờ họ nhắc lại.']], 'Could you… là cách nhờ lịch sự.'),
        M([['dont_understand', 'I don’t understand.'], ['repeat', 'Could you repeat that?'], ['sorry_q', 'Sorry?']]),
        O('Sắp xếp: “Bạn có thể nhắc lại được không?”', 'Could you repeat that?'),
        R(['dontund', 'repeat', 'sorryq']),
        S(['Sorry?', 'I don’t understand.', 'Could you repeat that?']),
        P('Người lạ nói nhanh và bạn chưa hiểu. Hãy nhờ họ nhắc lại.', [[/could you repeat|can you repeat|sorry\s*\?|pardon/i, 'Dùng Sorry? hoặc Could you repeat that?']], 'Sorry? Could you repeat that, please?', 'Thêm “please” cho lịch sự hơn.', { uses: ['repeat'] })
      ]),

    L('0.5.2', 'Xin nói chậm hơn', 'Tôi có thể nhờ người khác nói chậm hoặc viết ra.', 'reception',
      'Kim nhắc lại nhưng vẫn nhanh. Lan thử nhờ Kim nói chậm và viết ra giấy.',
      [
        I('slowly', 'Please speak slowly.', 'Làm ơn nói chậm.', 'slow', 'Có thể nói gọn: “Slowly, please.”', { key: 'slowly', sit: 'Người kia nói quá nhanh. Bạn nhờ họ nói chậm.' }),
        I('slower', 'A little slower, please.', 'Chậm hơn một chút, làm ơn.', 'slower', '“A little” = một chút.', { key: 'slower' }),
        I('writedown', 'Can you write it down?', 'Bạn có thể viết ra giúp tôi không?', 'write_down', 'Rất hữu ích với số điện thoại, địa chỉ, giờ và tên.', { key: 'write', sit: 'Bạn muốn xem thông tin bằng chữ thay vì chỉ nghe.' })
      ],
      [
        D([
          ['Lan', 'Sorry, I’m learning English. Please speak slowly.', 'Xin lỗi, em đang học tiếng Anh. Làm ơn nói chậm.'],
          ['Kim', 'Of course. The class starts at nine.', 'Tất nhiên. Lớp bắt đầu lúc chín giờ.'],
          ['Lan', 'A little slower, please.', 'Chậm hơn một chút nữa ạ.'],
          ['Kim', 'The class… starts… at nine.', 'Lớp… bắt đầu… lúc chín giờ.'],
          ['Lan', 'Can you write it down, please?', 'Chị viết ra giúp em được không ạ?'],
          ['Kim', 'Sure.', 'Được chứ.']
        ], G('Cuối cùng Lan nhờ Kim làm gì?', 'Viết thông tin ra giấy', ['Nói to hơn', 'Gọi cô Anna'], 'Lan nói “Can you write it down, please?”.')),
        PH(['slowly', 'slower', 'writedown', '0.2.learning']),
        Q('Người nói quá nhanh. Câu nào lịch sự để nhờ nói chậm?', 'Please speak slowly.', [['Speak slowly!', 'Không sai nhưng thiếu “please” nên nghe như ra lệnh.'], ['I speak slowly.', 'Câu này nghĩa là chính bạn nói chậm.']], 'Please + speak slowly.'),
        F('Please speak ___.', 'slowly', [], '“Slowly” là trạng từ của “slow”.', { img: 'slow' }),
        Q('Nghe và chọn: người nói nhờ điều gì?', 'Viết thông tin ra', ['Nói chậm lại', 'Nhắc lại câu vừa rồi'], 'Câu nghe được là “Can you write it down?”', { listen: 'Can you write it down?' }),
        M([['slow', 'Please speak slowly.'], ['write_down', 'Can you write it down?'], ['learning', 'I’m learning English.']]),
        O('Sắp xếp: “Chậm hơn một chút, làm ơn.”', 'A little slower, please.'),
        S(['Please speak slowly.', 'A little slower, please.', 'Can you write it down?']),
        P('Người lạ nói nhanh. Hãy nhờ họ nói chậm và viết ra số phòng.', [[/slow/i, 'Nhờ họ nói chậm: Please speak slowly.'], [/write/i, 'Nhờ họ viết ra: Can you write it down?']], 'Please speak slowly. Can you write it down?', 'Hai câu ngắn giúp người kia hiểu ngay bạn cần gì.', { uses: ['slowly', 'writedown'] })
      ]),

    L('0.5.3', 'Nhờ giúp và trả lời lời nhờ', 'Tôi có thể nhờ giúp, nhận lời và nhờ chờ một chút.', 'reception',
      'Sau khi biết giờ học, Lan cần tìm phòng 12. Cô nhờ Kim giúp.',
      [
        I('canhelp', 'Can you help me?', 'Bạn có thể giúp tôi không?', 'help', 'Câu nhờ giúp chung, dùng trong nhiều tình huống.', { key: 'help', sit: 'Bạn đang gặp khó khăn và cần ai đó giúp.' }),
        I('sure', 'Sure. / Of course.', 'Chắc chắn rồi. / Tất nhiên.', 'sure', 'Hai cách nhận lời nhanh và thân thiện.', { say: 'Sure. Of course.' }),
        I('showme', 'Can you show me?', 'Bạn có thể chỉ cho tôi không?', 'show_me', 'Dùng khi muốn được chỉ đường hoặc chỉ cách làm.', { key: 'show', sit: 'Bạn muốn ai đó chỉ cho bạn thấy cách làm hoặc đường đi.' }),
        I('moment', 'Just a moment, please.', 'Chờ một chút nhé.', 'moment', 'Dùng khi bạn cần thêm thời gian trước khi giúp.', { sit: 'Một người nhờ bạn giúp nhưng bạn đang bận một chút.' })
      ],
      [
        D([
          ['Lan', 'Excuse me. Can you help me?', 'Xin lỗi. Chị giúp em được không ạ?'],
          ['Kim', 'Sure. What do you need?', 'Được chứ. Em cần gì?'],
          ['Lan', 'Where is room twelve? Can you show me?', 'Phòng mười hai ở đâu ạ? Chị chỉ giúp em được không?'],
          ['Kim', 'Of course. Just a moment, please.', 'Tất nhiên. Chờ chị một chút nhé.']
        ], G('Lan cần Kim giúp việc gì?', 'Chỉ phòng 12', ['Viết số điện thoại', 'Nói chậm lại'], 'Lan hỏi “Where is room twelve? Can you show me?”.')),
        PH(['canhelp', 'sure', 'showme', 'moment']),
        Q('Ai đó nhờ: “Can you help me?” Bạn sẵn sàng giúp. Bạn đáp?', 'Sure. What do you need?', [['Help me.', 'Đây là mệnh lệnh, không phải lời đáp.'], ['Thank you.', 'Bạn chưa trả lời lời nhờ giúp.']], '“Sure” = tất nhiên, sẵn lòng.'),
        Q('Ai đó nhờ giúp nhưng bạn đang bận một chút. Bạn nói gì?', 'Just a moment, please.', [['Goodbye.', 'Câu này kết thúc cuộc trò chuyện.'], ['I’m sorry.', 'Câu này xin lỗi, chưa nói bạn sẽ giúp sau một lát.']], 'Cho người kia biết bạn sẽ giúp ngay sau đó.'),
        F('Can you ___ me?', 'help', ['show', 'sorry'], 'Câu nhờ giúp: Can you help me?', { img: 'help' }),
        M([['help', 'Can you help me?'], ['show_me', 'Can you show me?'], ['moment', 'Just a moment, please.']]),
        O('Sắp xếp: “Bạn có thể chỉ cho tôi không?”', 'Can you show me?'),
        S(['Can you help me?', 'Sure.', 'Just a moment, please.']),
        P('Hãy nhờ một người giúp bạn tìm phòng học. Viết 2 câu.', [[/can you (help|show) me|could you (help|show) me/i, 'Dùng Can you help me? hoặc Can you show me?'], [/excuse me|please/i, 'Thêm Excuse me hoặc please cho lịch sự.']], 'Excuse me. Can you show me room twelve?', 'Bắt đầu bằng Excuse me giúp thu hút sự chú ý một cách lịch sự.', { uses: ['canhelp', 'showme'] })
      ]),

    L('0.5.4', 'Cảm ơn, xin lỗi, xin phép', 'Tôi có thể cảm ơn, xin lỗi và xin phép lịch sự.', 'cafe',
      'Trong phòng giải lao, Lan đi qua chỗ Tom và vô tình làm đổ cốc nước của anh.',
      [
        I('thanksalot', 'Thank you very much.', 'Cảm ơn bạn rất nhiều.', 'thanks2', 'Mạnh hơn “Thank you”. Có thể nói “Thanks a lot.”', { key: 'very', sit: 'Ai đó giúp bạn rất nhiều. Bạn muốn cảm ơn thật lòng.' }),
        I('welcome2', 'You’re welcome.', 'Không có gì.', 'welcome_r', 'Dùng để đáp lại lời cảm ơn.', { key: 'welcome', sit: 'Ai đó vừa cảm ơn bạn. Bạn đáp lại thế nào?' }),
        I('sorry', 'I’m sorry.', 'Tôi xin lỗi.', 'sorry', 'Dùng khi bạn làm sai hoặc gây phiền cho ai đó.', { key: 'sorry', sit: 'Bạn vô tình làm đổ nước của người khác.' }),
        I('noprob', 'No problem.', 'Không sao đâu.', 'noprob', 'Đáp lại lời xin lỗi hoặc cảm ơn một cách thoải mái.', { key: 'problem', sit: 'Ai đó xin lỗi bạn vì một lỗi nhỏ. Bạn muốn nói không sao.' }),
        I('excuse', 'Excuse me.', 'Xin lỗi (cho tôi đi qua / hỏi một chút).', 'excuse', 'Dùng khi gọi sự chú ý hoặc xin đi qua. Khác “I’m sorry” (xin lỗi vì lỗi).', { key: 'Excuse', sit: 'Bạn muốn đi qua một lối hẹp có người đứng.' })
      ],
      [
        D([
          ['Lan', 'Excuse me.', 'Xin phép cho tôi đi qua.'],
          ['Tom', 'Sure.', 'Được chứ.'],
          ['Lan', 'Oh no! I’m sorry! Your cup!', 'Ôi không! Tôi xin lỗi! Cốc của bạn!'],
          ['Tom', 'No problem.', 'Không sao đâu.'],
          ['Lan', 'Here is a new one.', 'Đây là một cốc mới.'],
          ['Tom', 'Thank you very much!', 'Cảm ơn bạn rất nhiều!'],
          ['Lan', 'You’re welcome.', 'Không có gì.']
        ], G('Vì sao Lan xin lỗi?', 'Làm đổ cốc của Tom', ['Đến muộn', 'Quên tên Tom'], 'Lan nói “I’m sorry! Your cup!”.')),
        PH(['thanksalot', 'welcome2', 'sorry', 'noprob', 'excuse']),
        Q('Ai đó cảm ơn bạn. Bạn đáp lại thế nào?', 'You’re welcome.', [['I’m sorry.', 'Bạn không làm điều gì sai.'], ['Excuse me.', 'Câu này dùng để xin đi qua hoặc gọi sự chú ý.']], '“You’re welcome” là lời đáp chuẩn cho “Thank you”.'),
        Q('Bạn muốn đi qua một lối hẹp có người đứng. Bạn nói gì?', 'Excuse me.', [['I’m sorry.', 'Dùng khi bạn đã làm lỗi, không phải khi xin đi qua.'], ['You’re welcome.', 'Đây là lời đáp cho “Thank you”.']], '“Excuse me” = xin phép cho tôi đi qua.'),
        Q('Bạn vô tình đạp vào chân người khác. Bạn nói gì?', 'I’m sorry.', [['No problem.', 'Đây là lời đáp khi người khác xin lỗi bạn.'], ['Thank you.', 'Chưa xin lỗi nên chưa phù hợp.']], '“I’m sorry” khi làm lỗi.'),
        F('You’re ___.', 'welcome', [], 'Đáp lại “Thank you”: You’re welcome.', { img: 'welcome_r' }),
        M([['thanks2', 'Thank you very much.'], ['welcome_r', 'You’re welcome.'], ['sorry', 'I’m sorry.'], ['noprob', 'No problem.']]),
        S(['I’m sorry.', 'No problem.', 'Thank you very much.']),
        P('Bạn làm đổ cốc nước của bạn. Hãy xin lỗi và nói bạn sẽ đưa cái mới.', [[/sorry/i, 'Bắt đầu bằng I’m sorry.']], 'I’m sorry! Here is a new one.', 'Xin lỗi ngay và đề nghị giúp đỡ là cách xử lý tốt.', { uses: ['sorry'] })
      ]),

    L('0.5.5', 'Hướng dẫn đơn giản trong lớp', 'Tôi có thể hiểu và nói những mệnh lệnh đơn giản.', 'classroom',
      'Cô Anna bắt đầu buổi học. Cô đưa ra vài chỉ dẫn ngắn mà học viên cần hiểu ngay.',
      [
        I('sitdown', 'Please sit down.', 'Mời ngồi xuống.', 'sit', 'Mệnh lệnh lịch sự: thêm “please” ở đầu hoặc cuối.', { key: 'sit' }),
        I('openbook', 'Open your book.', 'Hãy mở sách ra.', 'open_book', 'Mệnh lệnh bắt đầu bằng động từ, không cần chủ ngữ.', { key: 'Open' }),
        I('repeatafter', 'Repeat after me.', 'Hãy lặp lại theo tôi.', 'repeat_after', 'Rất hay gặp trong lớp học.', { key: 'Repeat' }),
        I('waithere', 'Please wait here.', 'Xin chờ ở đây.', 'wait', 'Dùng khi muốn ai đó chờ tại chỗ.', { key: 'wait', sit: 'Bạn muốn khách chờ ở ngay chỗ họ đang đứng.' })
      ],
      [
        D([
          ['Anna', 'Good morning, everyone. Please sit down.', 'Chào buổi sáng cả lớp. Mời các bạn ngồi xuống.'],
          ['Anna', 'Open your book, please.', 'Xin hãy mở sách ra.'],
          ['Anna', 'Repeat after me: Where is the bathroom?', 'Hãy lặp lại theo cô: Nhà vệ sinh ở đâu?'],
          ['Lan', 'Where is the bathroom?', 'Nhà vệ sinh ở đâu?'],
          ['Anna', 'Good! Now, please wait here.', 'Tốt! Bây giờ, xin hãy chờ ở đây.']
        ], G('Cô Anna bảo cả lớp làm gì đầu tiên?', 'Ngồi xuống', ['Mở sách', 'Chờ ở ngoài'], 'Cô nói “Please sit down” đầu tiên.')),
        PH(['sitdown', 'openbook', 'repeatafter', 'waithere']),
        Q('Cô giáo nói: “Open your book.” Bạn làm gì?', 'Mở sách ra', ['Ngồi xuống', 'Đọc theo cô'], '“Open” = mở.'),
        Q('Bạn muốn khách đứng chờ ở yên tại chỗ. Bạn nói gì?', 'Please wait here.', [['Please sit down.', 'Câu này bảo ngồi xuống, không phải chờ.'], ['Repeat after me.', 'Câu này bảo lặp lại theo.']], 'Wait = chờ.'),
        F('Open ___ book.', 'your', ['you', 'my'], 'Với người nghe, ta dùng “your”.'),
        M([['sit', 'Please sit down.'], ['open_book', 'Open your book.'], ['repeat_after', 'Repeat after me.'], ['wait', 'Please wait here.']]),
        O('Sắp xếp: “Hãy lặp lại theo tôi.”', 'Repeat after me.'),
        R(['sitdown', 'openbook', 'repeatafter', 'waithere']),
        S(['Please sit down.', 'Open your book.', 'Repeat after me.']),
        P('Bạn là giáo viên. Hãy yêu cầu cả lớp mở sách và lặp lại theo bạn.', [[/\bopen\b/i, 'Thêm câu: Open your book.'], [/repeat/i, 'Thêm câu: Repeat after me.']], 'Open your book. Repeat after me.', 'Mệnh lệnh ngắn rất tự nhiên trong lớp học.', { uses: ['openbook', 'repeatafter'] })
      ])
  ],
  task: T({
    title: 'Chưa hiểu thông tin ở quầy',
    goal: 'Hoàn thành một cuộc trao đổi ngắn khi chưa hiểu thông tin.',
    scene: 'reception',
    setup: 'Kim nói rất nhanh về giờ học. Bạn chưa hiểu. Hãy dùng các cách nhờ giúp vừa học để lấy được thông tin: ngày, giờ và số phòng.',
    turns: [
      { npc: 'The class is on Tuesday at ten in room twenty.', vi: 'Kim nói rất nhanh, bạn chưa nghe kịp.', opts: [ok('Sorry? Could you repeat that, please?', 'Rõ ràng và lịch sự.'), mid('Sorry?', 'Được, nhưng nói thêm “Could you repeat that?” sẽ rõ hơn.'), bad('Thank you. Goodbye.', 'Bạn chưa có thông tin mà đã kết thúc rồi.')] },
      { npc: 'The class is on Tuesday at ten in room twenty.', vi: 'Kim nhắc lại nhưng vẫn nhanh.', opts: [ok('I’m sorry, I’m learning English. Please speak slowly.', 'Giải thích và nhờ nói chậm — rất tốt.'), mid('I don’t understand.', 'Đúng, nhưng nhờ thêm “Please speak slowly” sẽ giúp hơn.'), bad('Yes, I understand.', 'Bạn vẫn chưa hiểu.')] },
      { npc: 'OK. The class… is on… Tuesday. At… ten. In room… twenty.', vi: 'Kim nói chậm hơn. Bạn muốn giữ lại thông tin.', opts: [ok('Can you write it down, please?', 'Cách tốt nhất để không quên ngày, giờ, số phòng.'), mid('Thank you.', 'Lịch sự, nhưng bạn có thể nhờ viết ra để chắc chắn.'), bad('Where is the bathroom?', 'Đây không phải điều bạn cần lúc này.')] },
      { npc: 'Sure. Here you are.', vi: 'Kim đưa cho bạn tờ giấy.', opts: [ok('Thank you very much.', 'Lời cảm ơn phù hợp.'), mid('Thanks.', 'Cũng được, “Thank you very much” sẽ nồng ấm hơn.'), bad('I’m sorry.', 'Bạn không làm gì sai, nên nói cảm ơn.')] },
      { npc: 'You’re welcome. Do you understand now?', vi: 'Kim hỏi bạn đã hiểu chưa.', opts: [ok('Yes. Tuesday at ten, room twenty. Is that right?', 'Nhắc lại để xác nhận thông tin — rất hiệu quả.'), mid('Yes.', 'Đúng, nhưng nhắc lại thông tin giúp chắc chắn hơn.'), bad('No problem.', 'Đây là câu đáp lại lời xin lỗi, không trả lời câu hỏi.')] }
    ],
    produce: P('Bây giờ viết cho tình huống của bạn: một người nói nhanh và bạn chưa hiểu. Nhờ họ nhắc lại chậm hơn và cảm ơn họ.',
      [[/repeat|sorry|pardon/i, 'Nhờ họ nhắc lại: Could you repeat that?'], [/slow/i, 'Nhờ nói chậm: Please speak slowly.'], [/thank/i, 'Thêm lời cảm ơn: Thank you.']],
      'Sorry, could you repeat that? Please speak slowly. Thank you!', 'Ba câu ngắn đủ để xử lý tình huống.', { minSentences: 2 }),
    can: ['Tôi xin người khác nhắc lại.', 'Tôi nhờ người khác nói chậm hoặc viết ra.', 'Tôi nhờ giúp và đáp lại lời nhờ.', 'Tôi cảm ơn và xin lỗi lịch sự.']
  })
};
