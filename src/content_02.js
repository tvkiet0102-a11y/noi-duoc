/* Chương 0.2 — Tôi là ai? */
CONTENT['0.2'] = {
  story: 'Lan bắt đầu làm quen với nhiều người hơn ở câu lạc bộ: bạn bè, một du khách và cô Anna.',
  lessons: [
    L('0.2.1', 'Tôi, bạn, anh ấy, cô ấy', 'Tôi có thể nói “tôi/bạn/anh ấy/cô ấy là…” và giới thiệu một người bạn.', 'friends_photo',
      'Lan cho cô Anna xem ảnh nhóm bạn ở câu lạc bộ. Cô Anna hỏi từng người là ai.',
      [
        I('im', 'I’m a student.', 'Tôi là học sinh/sinh viên.', 'point_i', '“I’m” = I am. Chỉ dùng với “I”.', { key: 'I’m', sit: 'Bạn nói về chính mình: bạn là học sinh.' }),
        I('youre', 'You’re a teacher.', 'Bạn là giáo viên.', 'point_you', '“You’re” = you are. Dùng khi nói với người đối diện.', { key: 'You’re', sit: 'Bạn nói với cô Anna rằng cô ấy là giáo viên.' }),
        I('hes', 'He’s my friend.', 'Anh ấy là bạn của tôi.', 'point_he', '“He’s” = he is, dùng cho một người nam.', { key: 'He’s', sit: 'Bạn chỉ vào một người bạn nam trong ảnh.' }),
        I('shes', 'She’s my friend.', 'Cô ấy là bạn của tôi.', 'point_she', '“She’s” = she is, dùng cho một người nữ.', { key: 'She’s', sit: 'Bạn chỉ vào một người bạn nữ trong ảnh.' }),
        I('were', 'We’re friends.', 'Chúng tôi là bạn.', 'friends', '“We’re” = we are: tôi và người khác.', { key: 'We’re', sit: 'Bạn nói về mình và một người bạn: hai người là bạn.' })
      ],
      [
        D([
          ['Anna', 'Look at this photo. Who is he?', 'Nhìn bức ảnh này đi. Anh ấy là ai?'],
          ['Lan', 'He’s Minh. He’s my friend.', 'Anh ấy là Minh. Anh ấy là bạn của em.'],
          ['Anna', 'And who is she?', 'Còn cô ấy là ai?'],
          ['Lan', 'She’s Hoa. She’s my friend, too.', 'Cô ấy là Hoa. Cô ấy cũng là bạn của em.'],
          ['Lan', 'We’re friends. I’m a student, and you’re a teacher!', 'Chúng em là bạn. Em là học sinh, còn cô là giáo viên!']
        ], G('Minh và Hoa là ai đối với Lan?', 'Bạn của Lan', ['Giáo viên của Lan', 'Anh chị của Lan'], 'Lan nói “He’s my friend” và “She’s my friend, too”.')),
        PH(['im', 'youre', 'hes', 'shes', 'were']),
        Q('Trong hình là một người đàn ông. Câu nào đúng?', 'He’s my friend.', [['She’s my friend.', '“She” dùng cho nữ, còn hình là nam.'], ['I’m my friend.', '“I’m” là nói về chính bạn.']], '“He” cho nam, “she” cho nữ.', { img: 'point_he' }),
        Q('Bạn nói với cô Anna: “___ a teacher.”', 'You’re', [['I’m', 'Bạn đang nói về cô Anna, không phải về bạn.'], ['He’s', 'Cô Anna là nữ và đang nói chuyện trực tiếp với bạn.']], 'Nói với người đối diện thì dùng “you”.', { img: 'point_you' }),
        M([['point_i', 'I’m a student.'], ['point_you', 'You’re a teacher.'], ['point_he', 'He’s my friend.'], ['point_she', 'She’s my friend.']]),
        O('Sắp xếp: “Chúng tôi là bạn.”', 'We’re friends.'),
        R(['hes', 'shes', 'were']),
        S(['I’m a student.', 'He’s my friend.', 'We’re friends.']),
        P('Giới thiệu một người bạn của bạn bằng một câu với He’s hoặc She’s.', [[/\b(he|she)'?s?\b.*\b(friend|classmate)\b/i, 'Dùng He’s hoặc She’s, ví dụ: She’s my friend.']], 'She’s my friend.', 'Chỉ cần một câu rõ ràng.', { uses: ['hes', 'shes'] })
      ]),

    L('0.2.2', 'Bạn đến từ đâu?', 'Tôi có thể hỏi và nói mình đến từ đâu, trả lời Yes/No.', 'club',
      'Lan gặp Tom, một bạn mới ở câu lạc bộ. Hai người hỏi nhau về quê hương.',
      [
        I('wherefrom', 'Where are you from?', 'Bạn đến từ đâu?', 'where_q', 'Hỏi quê hương hoặc quốc gia gốc của người đó.', { key: 'from', sit: 'Bạn muốn biết bạn mới đến từ nước nào. Bạn hỏi gì?' }),
        I('imfrom', 'I’m from Vietnam.', 'Tôi đến từ Việt Nam.', 'from_vn', 'Thay “Vietnam” bằng tên nước hoặc thành phố của bạn.', { key: 'from', sit: 'Ai đó hỏi bạn đến từ đâu. Bạn trả lời thế nào?' }),
        I('areyou', 'Are you from Da Nang?', 'Bạn đến từ Đà Nẵng phải không?', 'ask_city', 'Đảo “are” lên trước “you” để thành câu hỏi Yes/No.', { key: 'Are', sit: 'Bạn đoán bạn mới đến từ Đà Nẵng và muốn xác nhận.' }),
        I('yesiam', 'Yes, I am.', 'Vâng, đúng vậy.', 'yes_nod', 'Câu trả lời ngắn khẳng định: không lặp lại cả câu.'),
        I('noimnot', 'No, I’m not.', 'Không, không phải.', 'no_shake', 'Câu trả lời ngắn phủ định. Hay nói tiếp thông tin đúng.')
      ],
      [
        D([
          ['Tom', 'Hi, I’m Tom. Where are you from?', 'Chào, mình là Tom. Bạn đến từ đâu?'],
          ['Lan', 'I’m from Vietnam. Where are you from?', 'Mình đến từ Việt Nam. Còn bạn?'],
          ['Tom', 'I’m from Canada. Are you from Hanoi?', 'Mình đến từ Canada. Bạn đến từ Hà Nội à?'],
          ['Lan', 'No, I’m not. I’m from Da Nang.', 'Không. Mình đến từ Đà Nẵng.']
        ], G('Lan đến từ thành phố nào?', 'Đà Nẵng', ['Hà Nội', 'Canada'], 'Lan nói “No, I’m not. I’m from Da Nang.”')),
        PH(['wherefrom', 'imfrom', 'areyou', 'yesiam', 'noimnot']),
        Q('Tom hỏi: “Are you from Canada?” Bạn đến từ Việt Nam. Bạn trả lời thế nào?', 'No, I’m not. I’m from Vietnam.', [['Yes, I am.', 'Bạn không đến từ Canada nên câu trả lời là “No”.'], ['I’m from Canada.', 'Thông tin này không đúng với bạn.']], '“No, I’m not.” rồi nói thông tin đúng.'),
        Q('Nghe và chọn: người nói đến từ đâu?', 'Nhật Bản', ['Hàn Quốc', 'Canada'], 'Câu nghe được là “I’m from Japan.”', { listen: 'I’m from Japan.' }),
        F('Where ___ you from?', 'are', ['is', 'am'], 'Với “you” ta dùng “are”.'),
        O('Sắp xếp: “Bạn đến từ đâu?”', 'Where are you from?'),
        S(['Where are you from?', 'I’m from Vietnam.', 'Yes, I am.']),
        P('Tom hỏi: “Where are you from?” Hãy trả lời bằng quốc gia hoặc thành phố của bạn.', [[/\b(i'?m|i am)\s+from\s+[a-z]+/i, 'Dùng I’m from + nơi bạn đến, ví dụ: I’m from Vietnam.']], 'I’m from Vietnam.', 'Nếu muốn nói rõ hơn, thêm thành phố: I’m from Da Nang, Vietnam.', { uses: ['imfrom'] })
      ]),

    L('0.2.3', 'Ngôn ngữ tôi nói', 'Tôi có thể nói mình nói được ngôn ngữ nào và đang học gì.', 'chat',
      'Sam là du khách, đang tìm cô Anna. Anh hỏi Lan bằng tiếng Anh.',
      [
        I('ispeak', 'I speak Vietnamese.', 'Tôi nói tiếng Việt.', 'speak_vi', 'Sau “I” dùng “speak”, không dùng “am speak”.', { key: 'speak', sit: 'Bạn muốn nói bạn nói được tiếng Việt.' }),
        I('alittle', 'I speak a little English.', 'Tôi nói được một chút tiếng Anh.', 'speak_little', '“A little” = một chút. Giúp người nghe điều chỉnh cách nói.', { key: 'little', sit: 'Bạn chỉ nói được ít tiếng Anh và muốn nói thật.' }),
        I('doyouspeak', 'Do you speak English?', 'Bạn có nói tiếng Anh không?', 'do_speak', 'Câu hỏi quen thuộc khi cần nhờ giúp ở nơi lạ.', { key: 'speak', sit: 'Bạn cần hỏi xem một người có nói được tiếng Anh không.' }),
        I('learning', 'I’m learning English.', 'Tôi đang học tiếng Anh.', 'learning', 'Câu này giúp người khác hiểu vì sao bạn nói chậm.', { key: 'learning', sit: 'Bạn muốn cho người khác biết bạn đang học tiếng Anh.' })
      ],
      [
        D([
          ['Sam', 'Excuse me. Do you speak English?', 'Xin lỗi. Bạn có nói tiếng Anh không?'],
          ['Lan', 'Yes, a little.', 'Có, một chút.'],
          ['Sam', 'Great! I’m learning Vietnamese.', 'Tuyệt! Mình đang học tiếng Việt.'],
          ['Lan', 'Really? I speak Vietnamese, and I’m learning English!', 'Thật sao? Mình nói tiếng Việt và đang học tiếng Anh!']
        ], G('Sam đang học tiếng gì?', 'Tiếng Việt', ['Tiếng Anh', 'Tiếng Pháp'], 'Sam nói “I’m learning Vietnamese.”')),
        PH(['ispeak', 'alittle', 'doyouspeak', 'learning']),
        Q('Câu nào nói đúng “Tôi nói tiếng Việt”?', 'I speak Vietnamese.', [['I’m speak Vietnamese.', 'Sau “speak” không dùng thêm “am/’m”. Chỉ cần: I speak…'], ['I speaks Vietnamese.', 'Với “I” ta dùng “speak”, không phải “speaks”.']], 'I + speak + ngôn ngữ.'),
        Q('Ai đó hỏi “Do you speak English?” Bạn mới học tiếng Anh. Câu nào tự nhiên và trung thực?', 'A little.', [['I’m English.', '“I’m English” nghĩa là “Tôi là người Anh”.'], ['No, I speak.', 'Thiếu thông tin và nghe cụt.']], '“A little” nghĩa là một chút.'),
        F('I ___ Vietnamese.', 'speak', [], 'Dùng “speak” sau “I”.'),
        M([['speak_vi', 'I speak Vietnamese.'], ['speak_little', 'I speak a little English.'], ['do_speak', 'Do you speak English?'], ['learning', 'I’m learning English.']]),
        S(['Do you speak English?', 'I speak a little English.', 'I’m learning English.']),
        P('Viết 2 câu: bạn nói ngôn ngữ nào và bạn đang học gì.', [[/\bi\s+speak\b/i, 'Dùng I speak + ngôn ngữ, ví dụ: I speak Vietnamese.'], [/\b(learning|study|studying)\b/i, 'Thêm câu: I’m learning English.']], 'I speak Vietnamese. I’m learning English.', 'Câu ngắn và rõ giúp người nghe hiểu ngay.', { uses: ['ispeak', 'learning'] })
      ]),

    L('0.2.4', 'Tôi sống ở…', 'Tôi có thể nói nơi mình sống và sống với ai.', 'chat',
      'Anna hỏi Lan về nơi ở. Hãy chú ý sự khác nhau giữa “đến từ” và “đang sống”.',
      [
        I('wherelive', 'Where do you live?', 'Bạn sống ở đâu?', 'where_live', 'Khác với “Where are you from?” (quê gốc).', { key: 'live', sit: 'Bạn muốn biết nơi người kia đang sống.' }),
        I('ilive', 'I live in Hanoi.', 'Tôi sống ở Hà Nội.', 'lives_city', 'Dùng “in” trước tên thành phố.', { key: 'in', sit: 'Bạn sống ở Hà Nội. Ai đó hỏi bạn sống ở đâu.' }),
        I('city', 'city', 'thành phố', 'city', 'Hà Nội, Đà Nẵng, London đều là “city”.'),
        I('withfamily', 'I live with my family.', 'Tôi sống cùng gia đình.', 'with_family', '“With” nghĩa là cùng với.', { key: 'with', sit: 'Bạn muốn nói bạn sống cùng gia đình.' })
      ],
      [
        D([
          ['Anna', 'Where do you live, Lan?', 'Lan, bạn sống ở đâu?'],
          ['Lan', 'I live in Hanoi. It’s a city.', 'Em sống ở Hà Nội. Đó là một thành phố.'],
          ['Anna', 'Do you live with your family?', 'Bạn có sống cùng gia đình không?'],
          ['Lan', 'Yes, I live with my family.', 'Vâng, em sống cùng gia đình.']
        ], G('Lan sống với ai?', 'Gia đình', ['Một mình', 'Bạn bè'], 'Lan nói “I live with my family.”')),
        PH(['wherelive', 'ilive', 'city', 'withfamily']),
        Q('Câu nào hỏi nơi bạn đang SỐNG?', 'Where do you live?', [['Where are you from?', 'Câu này hỏi quê hương hoặc quốc gia gốc của bạn.'], ['What’s your name?', 'Câu này hỏi tên.']], '“Live” là sống.'),
        F('I live ___ Hanoi.', 'in', ['from', 'at'], 'Trước tên thành phố ta dùng “in”.'),
        Q('Bạn sống ở Hà Nội. Ai đó hỏi “Where do you live?” Câu trả lời nào đúng?', 'I live in Hanoi.', [['I live Hanoi.', 'Thiếu “in” trước tên thành phố.'], ['I’m live in Hanoi.', 'Không dùng “’m” trước “live”.']], 'I live in + thành phố.'),
        M([['city', 'city'], ['lives_city', 'I live in Hanoi.'], ['with_family', 'I live with my family.']]),
        O('Sắp xếp: “Tôi sống cùng gia đình.”', 'I live with my family.'),
        S(['Where do you live?', 'I live in Hanoi.', 'I live with my family.']),
        P('Viết 2 câu: bạn sống ở đâu và sống cùng ai.', [[/\bi\s+live\s+in\s+[a-z]+/i, 'Dùng I live in + tên nơi bạn sống.'], [/\bwith\b|\balone\b/i, 'Thêm câu: I live with my family.']], 'I live in Hanoi. I live with my family.', 'Nếu sống một mình có thể nói “I live alone.”', { uses: ['ilive', 'withfamily'] })
      ]),

    L('0.2.5', 'Không phải… và đọc hồ sơ', 'Tôi có thể phủ định, sửa thông tin sai và đọc một hồ sơ ngắn.', 'desk',
      'Anna đọc nhanh danh sách bạn mới và nhầm vài thông tin. Lan nhẹ nhàng sửa lại.',
      [
        I('nott', 'I’m not a teacher.', 'Tôi không phải là giáo viên.', 'not_teacher', 'Thêm “not” sau “am/is/are” để phủ định.', { key: 'not', sit: 'Ai đó nhầm bạn là giáo viên, nhưng bạn là học sinh.' }),
        I('hesnt', 'He isn’t from Japan.', 'Anh ấy không đến từ Nhật Bản.', 'not_from', '“Isn’t” = is not. Có thể sửa tiếp: He’s from Korea.', { key: 'isn’t', sit: 'Ai đó nói Minh đến từ Nhật nhưng không phải vậy.' }),
        I('theyarent', 'They aren’t students.', 'Họ không phải là học sinh.', 'not_students', '“Aren’t” = are not, dùng với “we/you/they”.', { key: 'aren’t' }),
        I('corr', 'No, I’m not. I’m a student.', 'Không, tôi không phải. Tôi là học sinh.', 'correct_me', 'Phủ định rồi sửa lại ngay là cách nói lịch sự và rõ ràng.', { sit: 'Bạn được hỏi “Are you a teacher?” nhưng bạn là học sinh.' })
      ],
      [
        D([
          ['Anna', 'Are you a teacher, Lan?', 'Lan, em là giáo viên à?'],
          ['Lan', 'No, I’m not. I’m a student.', 'Không ạ. Em là học sinh.'],
          ['Anna', 'Is Minh from Japan?', 'Minh đến từ Nhật Bản à?'],
          ['Lan', 'No, he isn’t. He’s from Vietnam.', 'Không ạ. Anh ấy đến từ Việt Nam.']
        ], G('Anna nhầm điều gì?', 'Nghề của Lan và quê của Minh', ['Tuổi của Lan', 'Số điện thoại của Minh'], 'Anna hỏi Lan có phải giáo viên không, và hỏi Minh có đến từ Nhật không.')),
        X('read', {
          title: 'Thư làm quen của Hoa',
          text: 'Hi! I’m Hoa. I’m from Hue, but I live in Hanoi. I’m a student. I speak Vietnamese and a little English. I’m not a teacher. Nice to meet you!',
          vi: 'Xin chào! Mình là Hoa. Mình đến từ Huế nhưng sống ở Hà Nội. Mình là sinh viên. Mình nói tiếng Việt và một chút tiếng Anh. Mình không phải là giáo viên. Rất vui được làm quen!',
          gist: G('Hoa sống ở đâu?', 'Hà Nội', ['Huế', 'Đà Nẵng'], 'Hoa đến từ Huế nhưng đang sống ở Hà Nội — hai thông tin khác nhau.')
        }),
        PH(['nott', 'hesnt', 'theyarent', 'corr']),
        Q('Minh là học sinh. Ai đó nói “Minh is a teacher.” Bạn sửa thế nào?', 'He isn’t a teacher. He’s a student.', [['He isn’t a student.', 'Câu này phủ định điều đúng.'], ['He not a teacher.', 'Thiếu “is” — phải là “isn’t”.']], 'Phủ định rồi nói điều đúng.'),
        F('I’m ___ a teacher.', 'not', ['no', 'don’t'], 'Phủ định với “be” dùng “not”.'),
        O('Sắp xếp: “Anh ấy không đến từ Nhật Bản.”', 'He isn’t from Japan.'),
        Q('Ai đó hỏi “Are you a teacher?” Bạn là học sinh. Câu trả lời đầy đủ nhất?', 'No, I’m not. I’m a student.', [['No.', 'Đúng nhưng cụt, người nghe vẫn chưa biết bạn là gì.'], ['Yes, I’m not.', 'Không dùng “Yes” cùng “not”.']], 'Phủ định rồi sửa lại.'),
        S(['No, I’m not. I’m a student.', 'He isn’t from Japan.']),
        P('Anna hỏi: “Are you a teacher?” Bạn không phải giáo viên. Hãy trả lời và nói bạn là ai.', [[/\bno\b/i, 'Bắt đầu bằng No.'], [/\b(i'?m|i am)\s+not\b/i, 'Thêm “I’m not”.'], [/\b(i'?m|i am)\s+(a|an)\s+[a-z]+/i, 'Nói thêm bạn là gì, ví dụ: I’m a student.']], 'No, I’m not. I’m a student.', 'Câu trả lời đầy đủ giúp người nghe không phải hỏi thêm.', { uses: ['corr', 'nott'] })
      ])
  ],
  task: T({
    title: 'Làm quen và giới thiệu bản thân',
    goal: 'Giới thiệu bản thân bằng 4–6 câu và trả lời câu hỏi cơ bản.',
    scene: 'chat',
    profile: ['Tên: Lan', 'Quê: Đà Nẵng, Việt Nam', 'Đang sống: Hà Nội', 'Ngôn ngữ: tiếng Việt và một chút tiếng Anh', 'Là học sinh, không phải giáo viên'],
    setup: 'Hãy đóng vai Lan theo thẻ thông tin bên dưới. Cô Anna sẽ hỏi bạn vài câu để làm quen. Sau đó bạn tự giới thiệu bản thân thật của mình.',
    turns: [
      { npc: 'Hi! Where are you from?', vi: 'Anna hỏi quê của bạn.', opts: [ok('I’m from Da Nang, Vietnam.', 'Rõ ràng và đúng với thẻ thông tin.'), mid('Vietnam.', 'Hiểu được, nhưng nên nói câu đầy đủ “I’m from…”.'), bad('I’m fine.', 'Anna hỏi quê, không phải sức khỏe.')] },
      { npc: 'Do you speak English?', vi: 'Anna hỏi bạn có nói tiếng Anh không.', opts: [ok('Yes, a little. I’m learning English.', 'Trung thực và giúp người nghe điều chỉnh.'), mid('Yes.', 'Không sai, nhưng thẻ cho thấy bạn nói “a little”.'), bad('I’m English.', 'Câu này nghĩa là “Tôi là người Anh”.')] },
      { npc: 'Where do you live?', vi: 'Anna hỏi nơi bạn đang sống.', opts: [ok('I live in Hanoi.', 'Đúng: I live in + thành phố.'), mid('Hanoi.', 'Hiểu được, nhưng nên nói đầy đủ.'), bad('I live Hanoi.', 'Thiếu “in” trước thành phố.')] },
      { npc: 'Are you a teacher?', vi: 'Anna hỏi nghề của bạn.', opts: [ok('No, I’m not. I’m a student.', 'Phủ định rồi nói điều đúng.'), mid('No.', 'Đúng nhưng cụt.'), bad('Yes, I am.', 'Thẻ cho thấy bạn là học sinh, không phải giáo viên.')] }
    ],
    produce: P('Bây giờ nói về bạn thật sự. Viết 4–6 câu: tên, bạn đến từ đâu, bạn sống ở đâu, bạn nói ngôn ngữ nào.',
      [[/\b(i'?m|i am|my name is)\s+[a-z]+/i, 'Thêm câu nói tên: I’m + tên của bạn.'], [/\bfrom\b/i, 'Thêm câu nói nơi bạn đến từ: I’m from…'], [/\blive\b/i, 'Thêm câu nói nơi bạn sống: I live in…'], [/\bspeak\b/i, 'Thêm câu nói ngôn ngữ: I speak…']],
      'Hello! I’m Lan. I’m from Da Nang, Vietnam. I live in Hanoi. I speak Vietnamese and a little English. Nice to meet you!', 'Mỗi ý một câu ngắn là cách giới thiệu rõ ràng nhất.', { minSentences: 4 }),
    can: ['Tôi nói được tên, quê quán và nơi sống.', 'Tôi nói được ngôn ngữ mình sử dụng.', 'Tôi trả lời được câu hỏi Yes/No và sửa thông tin sai.', 'Tôi giới thiệu bản thân bằng 4–6 câu.']
  })
};
