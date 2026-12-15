/* Chương 1.5 — Nhà cửa, địa điểm và hỏi đường; 1.6 — Sở thích, khả năng và lời mời */
CONTENT['1.5'] = {
  story: 'Lan mới chuyển sang một khu phố mới. Cô cần tả nhà mình cho bạn, tìm hiệu thuốc, ngân hàng và hỏi đường mà không bị lạc.',
  lessons: [
    L('1.5.1', 'Phòng và đồ đạc trong nhà', 'Tôi có thể nói nhà tôi có những phòng và đồ đạc gì.', 'c15a',
      'Lan gọi điện cho Mai và tả căn hộ mới. Mai hỏi từng phòng có gì, nên Lan dùng nhiều “There is…” và “There are…”.',
      [
        I('thereis', 'There is a sofa in the living room.', 'Trong phòng khách có một chiếc sofa.', 'i15_thereis', '“There is” + danh từ số ít. Viết tắt: There’s.', { key: 'There is', sit: 'Bạn tả phòng khách của mình có một chiếc sofa.' }),
        I('thereare', 'There are two bedrooms.', 'Có hai phòng ngủ.', 'i15_thereare', '“There are” + danh từ số nhiều (two bedrooms).', { key: 'There are', sit: 'Căn hộ của bạn có hai phòng ngủ.' }),
        I('isthereabalcony', 'Is there a balcony?', 'Có ban công không?', 'i15_isthereabalcony', 'Hỏi bằng “Is there…?” (số ít) hoặc “Are there…?” (số nhiều). Trả lời: Yes, there is. / No, there isn’t.', { key: 'balcony' }),
        I('smallkitchen', 'The kitchen is small, but it’s bright.', 'Nhà bếp nhỏ nhưng sáng sủa.', 'i15_smallkitchen', '“But” nối hai ý trái nhau. “Bright” = sáng, nhiều ánh sáng.', { key: 'but' }),
        I('onthefloor', 'The lamp is next to the bed.', 'Cái đèn ở cạnh giường.', 'i15_onthefloor', '“Next to” = bên cạnh. Chỉ vị trí đồ vật rất hay dùng khi tả phòng.', { key: 'next to', sit: 'Bạn nói cái đèn nằm cạnh giường.' })
      ],
      [
        D([
          ['Mai', 'So, how is your new flat?', 'Căn hộ mới của bạn thế nào?'],
          ['Lan', 'It’s nice! There are two bedrooms and a small kitchen.', 'Đẹp lắm! Có hai phòng ngủ và một nhà bếp nhỏ.'],
          ['Mai', 'Is there a balcony?', 'Có ban công không?'],
          ['Lan', 'Yes, there is. There’s a table and two chairs on it.', 'Có. Trên đó có một cái bàn và hai cái ghế.'],
          ['Mai', 'And the living room?', 'Còn phòng khách?'],
          ['Lan', 'There’s a sofa and a TV. The lamp is next to the sofa.', 'Có sofa và TV. Cái đèn ở cạnh sofa.']
        ], G('Căn hộ của Lan có mấy phòng ngủ?', 'Hai', ['Một', 'Ba'], 'Lan nói “There are two bedrooms.”')),
        PH(['thereis', 'thereare', 'isthereabalcony', 'smallkitchen', 'onthefloor']),
        F('There ___ two bedrooms.', 'are', ['is', 'am'], '“Bedrooms” là số nhiều, nên dùng “There are”.'),
        F('There ___ a sofa in the living room.', 'is', ['are', 'be'], '“A sofa” là số ít, nên dùng “There is”.'),
        Q('Bạn muốn biết nhà có ban công không. Câu nào đúng?', 'Is there a balcony?', [['Are there a balcony?', '“A balcony” là số ít, cần “Is there”.'], ['There is a balcony?', 'Có thể hiểu, nhưng câu hỏi chuẩn là “Is there…?”.']], '“Is there + số ít?”, “Are there + số nhiều?”'),
        Q('Nghe và chọn: Cái đèn ở đâu?', 'Cạnh sofa', ['Trên bàn', 'Dưới giường'], 'Lan nói “The lamp is next to the sofa.”', { listen: 'The lamp is next to the sofa.' }),
        O('Sắp xếp: “Có hai phòng ngủ.”', 'There are two bedrooms.'),
        S(['There are two bedrooms.', 'Is there a balcony?', 'The lamp is next to the sofa.']),
        P('Viết 2 câu tả phòng của bạn (có thể tưởng tượng): một câu với “There is…” và một câu với “There are…”.', [[/\bthere\s*(is|['’]s)\s+(a|an|one)\b/i, 'Viết một câu với There is a/an…'], [/\bthere\s+are\s+\w+/i, 'Viết một câu với There are + số nhiều.']], 'There is a bed in my room. There are two chairs.', 'Dùng “There is” cho một vật và “There are” cho nhiều vật.', { uses: ['thereis', 'thereare'] })
      ]),

    L('1.5.2', 'Địa điểm trong thành phố', 'Tôi có thể nói một nơi ở gần đâu và cạnh những gì.', 'c15b',
      'Một du khách hỏi Lan nhà thuốc và ngân hàng ở đâu. Lan trả lời bằng cách nói chúng nằm cạnh hoặc đối diện nơi nào.',
      [
        I('isthereabank', 'Is there a bank near here?', 'Gần đây có ngân hàng không?', 'i15_isthereabank', '“Near here” = gần đây. Câu hỏi quen thuộc khi cần tìm nơi nào đó.', { key: 'near', sit: 'Bạn cần tìm ngân hàng và hỏi người địa phương.' }),
        I('nextto', 'The pharmacy is next to the bank.', 'Hiệu thuốc ở cạnh ngân hàng.', 'i15_nextto', '“Next to” = ngay bên cạnh. Tương tự: beside.', { key: 'next to' }),
        I('opposite', 'The station is opposite the park.', 'Nhà ga ở đối diện công viên.', 'i15_opposite', '“Opposite” (Anh) hoặc “across from” (Mỹ) = đối diện.', { key: 'opposite', sit: 'Bạn nói nhà ga nằm đối diện công viên.' }),
        I('between', 'The cafe is between the bank and the school.', 'Quán cà phê nằm giữa ngân hàng và trường học.', 'i15_between', '“Between A and B” = ở giữa A và B (chỉ hai vật).', { key: 'between' }),
        I('onthecorner', 'It’s on the corner.', 'Nó ở góc đường.', 'i15_onthecorner', '“On the corner” = ở góc phố. Dễ nhận ra, nên rất hữu ích khi chỉ đường.', { key: 'corner' })
      ],
      [
        D([
          ['Tourist', 'Excuse me. Is there a pharmacy near here?', 'Xin lỗi. Gần đây có hiệu thuốc không?'],
          ['Lan', 'Yes, there is. It’s next to the bank.', 'Có ạ. Nó ở cạnh ngân hàng.'],
          ['Tourist', 'Where’s the bank?', 'Ngân hàng ở đâu ạ?'],
          ['Lan', 'It’s on the corner, opposite the station.', 'Nó ở góc đường, đối diện nhà ga.'],
          ['Tourist', 'And is there a cafe near here?', 'Gần đây có quán cà phê không?'],
          ['Lan', 'Yes, there’s one between the bank and the school.', 'Có, có một quán nằm giữa ngân hàng và trường học.']
        ], G('Hiệu thuốc nằm ở đâu?', 'Cạnh ngân hàng', ['Đối diện nhà ga', 'Giữa ngân hàng và trường'], 'Lan nói “It’s next to the bank.”')),
        PH(['isthereabank', 'nextto', 'opposite', 'between', 'onthecorner']),
        M([['Cạnh', 'next to'], ['Đối diện', 'opposite'], ['Ở giữa hai nơi', 'between'], ['Ở góc đường', 'on the corner']], 'Nối cụm chỉ vị trí với nghĩa.'),
        Q('Nhà ga ở đối diện công viên. Bạn nói thế nào?', 'The station is opposite the park.', [['The station is next the park.', 'Cần “next to”, và câu này cũng không nói đối diện.'], ['The station is between the park.', '“Between” cần hai vật: between A and B.']], '“Opposite” = đối diện.'),
        F('The cafe is ___ the bank and the school.', 'between', ['opposite', 'on'], 'Quán nằm giữa hai nơi nên dùng “between … and …”.'),
        Q('Nghe và chọn vị trí ngân hàng.', 'Ở góc đường, đối diện nhà ga', ['Cạnh trường học', 'Giữa quán cà phê và công viên'], 'Lan nói “It’s on the corner, opposite the station.”', { listen: 'It’s on the corner, opposite the station.' }),
        OD('Sắp xếp thành đoạn hỏi nơi chốn.', [['Tourist', 'Is there a bank near here?'], ['Lan', 'Yes, there is.'], ['Tourist', 'Where is it?'], ['Lan', 'It’s next to the pharmacy.']], 'Hỏi có hay không trước, rồi hỏi vị trí cụ thể.'),
        O('Sắp xếp: “Gần đây có hiệu thuốc không?”', 'Is there a pharmacy near here?'),
        P('Viết 2 câu: hỏi gần đây có một nơi nào đó không và nói một nơi khác nằm cạnh/đối diện đâu.', [[/\bis\s+there\s+(a|an)\s+\w+.*\?/i, 'Hỏi: Is there a … near here?'], [/\b(next to|opposite|between|on the corner|across from)\b/i, 'Nói vị trí: next to / opposite / between…']], 'Is there a cafe near here? The bank is next to the pharmacy.', 'Hãy chọn nơi có thật gần bạn để nhớ lâu hơn.', { uses: ['isthereabank', 'nextto'] })
      ]),

    L('1.5.3', 'Hỏi đường', 'Tôi có thể hỏi đường đến một nơi và hỏi xa hay gần.', 'c15a',
      'Lan phải đến nhà ga nhưng bị lạc. Cô xin lỗi một người đi đường và hỏi đường.',
      [
        I('excuseme', 'Excuse me, how do I get to the station?', 'Xin lỗi, làm sao để đến nhà ga ạ?', 'i15_excuseme', 'Mở lời bằng “Excuse me” để thu hút sự chú ý một cách lịch sự.', { key: 'get to', sit: 'Bạn lạc đường và muốn hỏi cách đến nhà ga.' }),
        I('wheresthe', 'Where is the post office?', 'Bưu điện ở đâu ạ?', 'i15_wheresthe', 'Cách hỏi ngắn khi chỉ cần biết vị trí.', { key: 'Where' }),
        I('isitfar', 'Is it far from here?', 'Chỗ đó có xa không?', 'i15_isitfar', '“Far” = xa. Trả lời: No, it’s close. / Yes, it’s about ten minutes by bus.', { key: 'far', sit: 'Bạn muốn biết nơi đó có xa không.' }),
        I('howlongfoot', 'How long does it take on foot?', 'Đi bộ mất bao lâu?', 'i15_howlongfoot', '“On foot” = đi bộ. Có thể hỏi “by bus”, “by car” tương tự.', { key: 'foot' }),
        I('showmap', 'Can you show me on the map?', 'Bạn chỉ giúp tôi trên bản đồ được không?', 'i15_showmap', 'Hữu ích khi chưa hiểu lời chỉ đường. Dùng “Could you…” cũng lịch sự.', { key: 'map', sit: 'Bạn chưa hiểu lời chỉ đường và muốn xem trên bản đồ.' })
      ],
      [
        D([
          ['Lan', 'Excuse me, how do I get to the station?', 'Xin lỗi, làm sao để đến nhà ga ạ?'],
          ['Man', 'The station? It’s not far from here.', 'Nhà ga à? Không xa đây đâu.'],
          ['Lan', 'How long does it take on foot?', 'Đi bộ mất bao lâu ạ?'],
          ['Man', 'About ten minutes. Or you can take a bus.', 'Khoảng mười phút. Hoặc bạn có thể đi xe buýt.'],
          ['Lan', 'Can you show me on the map?', 'Bạn chỉ giúp tôi trên bản đồ được không?'],
          ['Man', 'Sure. We’re here, and the station is here.', 'Được chứ. Chúng ta ở đây, còn nhà ga ở đây.']
        ], G('Đi bộ đến nhà ga mất bao lâu?', 'Khoảng 10 phút', ['Khoảng 2 phút', 'Khoảng 30 phút'], 'Người đàn ông nói “About ten minutes.”')),
        PH(['excuseme', 'wheresthe', 'isitfar', 'howlongfoot', 'showmap']),
        Q('Bạn muốn hỏi đường đến nhà ga một cách lịch sự. Bạn nói gì?', 'Excuse me, how do I get to the station?', [['Where station?', 'Hiểu được nhưng quá cộc, nên nói trọn câu.'], ['I am the station.', 'Câu này sai nghĩa. Bạn muốn hỏi cách đến nhà ga.']], 'Mở đầu bằng “Excuse me”, rồi hỏi trọn câu.'),
        F('How ___ does it take on foot?', 'long', ['far', 'often'], '“How long” hỏi khoảng thời gian.'),
        Q('Nghe và chọn: nhà ga có xa không?', 'Không xa', ['Rất xa', 'Không biết'], 'Người đàn ông nói “It’s not far from here.”', { listen: 'The station? It’s not far from here.' }),
        O('Sắp xếp: “Chỗ đó có xa không?”', 'Is it far from here?'),
        OD('Sắp xếp thành đoạn hỏi đường.', [['Lan', 'Excuse me. Where is the post office?'], ['Man', 'It’s on Green Street.'], ['Lan', 'Is it far?'], ['Man', 'No, about five minutes.']], 'Hỏi vị trí rồi hỏi xa hay gần.'),
        S(['Excuse me, how do I get to the station?', 'Is it far from here?', 'Can you show me on the map?']),
        P('Bạn đang ở một thành phố lạ. Viết 2 câu: hỏi đường đến một nơi và hỏi nơi đó có xa không.', [[/\b(how do i get to|where is|where['’]?s)\s+\w+/i, 'Hỏi đường: How do I get to…? hoặc Where is…?'], [/\b(is it far|how far|how long)\b/i, 'Hỏi xa gần: Is it far? / How long does it take?']], 'Excuse me, how do I get to the museum? Is it far from here?', 'Luôn mở đầu bằng “Excuse me” khi hỏi người lạ.', { uses: ['excuseme', 'isitfar'] })
      ]),

    L('1.5.4', 'Hiểu và nói chỉ dẫn', 'Tôi có thể hiểu các chỉ dẫn ngắn như rẽ trái, rẽ phải, đi thẳng.', 'c15b',
      'Một người bạn gọi điện hỏi Lan đường từ câu lạc bộ đến nhà thuốc. Lan hướng dẫn từng bước ngắn.',
      [
        I('gostraight', 'Go straight for two blocks.', 'Đi thẳng hai dãy nhà.', 'i15_gostraight', '“Block” = một dãy nhà giữa hai ngã tư. “Go straight” = đi thẳng.', { key: 'straight', sit: 'Bạn chỉ người khác đi thẳng hai dãy nhà.' }),
        I('turnleft', 'Turn left at the traffic lights.', 'Rẽ trái ở chỗ đèn giao thông.', 'i15_turnleft', '“Turn left/right” + “at + địa điểm”. Mỹ cũng nói “stoplight”.', { key: 'left', sit: 'Bạn chỉ người khác rẽ trái ở đèn giao thông.' }),
        I('turnright', 'Turn right after the bank.', 'Rẽ phải sau ngân hàng.', 'i15_turnright', '“After” = sau khi đi qua. “Before” = trước khi tới.', { key: 'right' }),
        I('onyourleft', 'It’s on your left.', 'Nó ở bên trái bạn.', 'i15_onyourleft', 'Nói khi nơi đó đã sắp tới. Tương tự: on your right.', { key: 'left' }),
        I('secondstreet', 'Take the second street on the right.', 'Đi vào con đường thứ hai bên phải.', 'i15_secondstreet', '“Take the second street” = đi vào con đường thứ hai. Dùng số thứ tự: first, second, third.', { key: 'second' })
      ],
      [
        D([
          ['Ben', 'Lan, how do I get to the pharmacy from the club?', 'Lan ơi, từ câu lạc bộ đến hiệu thuốc đi thế nào?'],
          ['Lan', 'Go straight for two blocks.', 'Đi thẳng hai dãy nhà.'],
          ['Ben', 'OK. Then?', 'Được. Rồi sao nữa?'],
          ['Lan', 'Turn left at the traffic lights.', 'Rẽ trái ở chỗ đèn giao thông.'],
          ['Ben', 'Left at the lights. And then?', 'Trái ở chỗ đèn. Rồi sao nữa?'],
          ['Lan', 'The pharmacy is on your right, next to the bank.', 'Hiệu thuốc ở bên phải bạn, cạnh ngân hàng.']
        ], G('Đến đèn giao thông thì Ben phải làm gì?', 'Rẽ trái', ['Rẽ phải', 'Đi thẳng tiếp'], 'Lan nói “Turn left at the traffic lights.”')),
        PH(['gostraight', 'turnleft', 'turnright', 'onyourleft', 'secondstreet']),
        M([['Đi thẳng', 'Go straight.'], ['Rẽ trái', 'Turn left.'], ['Rẽ phải', 'Turn right.'], ['Ở bên trái bạn', 'It’s on your left.']], 'Nối hướng đi với câu tiếng Anh.'),
        OD('Sắp xếp các bước chỉ đường theo thứ tự.', [['Lan', 'Go straight for two blocks.'], ['Lan', 'Turn left at the traffic lights.'], ['Lan', 'The pharmacy is on your right.']], 'Chỉ đường theo thứ tự bạn sẽ đi: đi thẳng, rẽ, rồi nói nơi ở đâu.'),
        Q('Nghe và chọn hướng cần rẽ.', 'Rẽ phải', ['Rẽ trái', 'Đi thẳng'], 'Câu nghe được là “Turn right after the bank.”', { listen: 'Turn right after the bank.' }),
        F('Turn ___ at the traffic lights.', 'left', ['straight', 'down'], '“Turn left” = rẽ trái. “Straight” dùng với “go”.'),
        Q('Nhà thuốc nằm ở phía bạn đang cần nhìn bên phải. Bạn nói gì?', 'It’s on your right.', [['It’s on your left.', 'Left là bên trái, ngược với tình huống.'], ['It’s on the right of you.', 'Cách nói tự nhiên là “on your right”.']], '“On your left/right” = ở bên trái/phải bạn.'),
        S(['Go straight for two blocks.', 'Turn left at the traffic lights.', 'It’s on your right.']),
        P('Viết 2 câu chỉ đường từ chỗ bạn ở đến một nơi gần đó (có thể tưởng tượng): đi thẳng bao xa và rẽ hướng nào.', [[/\bgo\s+straight\b/i, 'Dùng Go straight…'], [/\bturn\s+(left|right)\b/i, 'Dùng Turn left / Turn right…']], 'Go straight for one block. Turn left at the corner.', 'Mỗi bước một câu ngắn giúp người nghe dễ nhớ.', { uses: ['gostraight', 'turnleft'] })
      ]),

    L('1.5.5', 'Nhắc lại và xác nhận đã hiểu', 'Tôi có thể nhắc lại chỉ dẫn để xác nhận mình đã hiểu và xin nói lại khi chưa rõ.', 'c15a',
      'Lan nghe chỉ dẫn từ một người lạ. Cô vừa nhắc lại từng bước vừa hỏi lại những chỗ chưa chắc.',
      [
        I('sointhat', 'So I go straight, then turn left. Is that right?', 'Vậy tôi đi thẳng rồi rẽ trái, đúng không ạ?', 'i15_sointhat', 'Nhắc lại bằng lời của mình để chắc bạn hiểu đúng. “Is that right?” = đúng không?', { key: 'right', sit: 'Bạn muốn nhắc lại chỉ dẫn để xác nhận.' }),
        I('sayagain', 'Sorry, could you say that again?', 'Xin lỗi, bạn nói lại được không?', 'i15_sayagain', 'Dùng khi chưa nghe kịp. Bạn đã học câu tương tự ở chương 0.5.', { key: 'again', sit: 'Bạn chưa nghe kịp chỉ dẫn và muốn nghe lại.' }),
        I('imlost', 'I think I’m lost.', 'Tôi nghĩ là tôi bị lạc rồi.', 'i15_imlost', '“Lost” = bị lạc. “I think” làm câu nghe nhẹ nhàng hơn.', { key: 'lost' }),
        I('veryhelpful', 'Thanks a lot, that’s very helpful.', 'Cảm ơn nhiều, bạn giúp tôi nhiều lắm.', 'i15_veryhelpful', 'Cảm ơn kèm lý do nghe chân thành hơn “Thank you” ngắn.', { key: 'helpful' }),
        I('cantmiss', 'You can’t miss it.', 'Bạn sẽ thấy ngay thôi.', 'i15_cantmiss', 'Người chỉ đường hay nói câu này khi nơi đó dễ nhận ra. “Can’t miss” = không thể bỏ lỡ.', { key: 'miss' })
      ],
      [
        D([
          ['Lan', 'Excuse me. I think I’m lost. Where is the library?', 'Xin lỗi. Tôi nghĩ là tôi bị lạc. Thư viện ở đâu ạ?'],
          ['Woman', 'Go straight, then turn right at the cafe.', 'Đi thẳng, rồi rẽ phải ở chỗ quán cà phê.'],
          ['Lan', 'Sorry, could you say that again?', 'Xin lỗi, bạn nói lại được không?'],
          ['Woman', 'Go straight. Then turn right at the cafe.', 'Đi thẳng. Rồi rẽ phải ở chỗ quán cà phê.'],
          ['Lan', 'So I go straight, then turn right at the cafe. Is that right?', 'Vậy tôi đi thẳng rồi rẽ phải ở quán cà phê, đúng không ạ?'],
          ['Woman', 'Yes. The library is on your left. You can’t miss it.', 'Đúng rồi. Thư viện ở bên trái bạn. Bạn sẽ thấy ngay thôi.']
        ], G('Lan rẽ ở đâu?', 'Ở chỗ quán cà phê', ['Ở chỗ ngân hàng', 'Ở chỗ đèn giao thông'], 'Người phụ nữ nói “turn right at the cafe”.')),
        PH(['sointhat', 'sayagain', 'imlost', 'veryhelpful', 'cantmiss']),
        Q('Bạn chưa nghe kịp chỉ dẫn. Bạn nói gì?', 'Sorry, could you say that again?', [['Thank you very much.', 'Bạn chưa hiểu, nên chưa phải lúc cảm ơn.'], ['I know the way.', 'Câu này nói bạn đã biết đường, nhưng bạn chưa nghe rõ.']], 'Xin nói lại thay vì đoán sẽ an toàn hơn.'),
        Q('Chỉ dẫn là: “Go straight, then turn left.” Câu nhắc lại nào đúng?', 'So I go straight, then turn left. Is that right?', [['So I turn left, then go straight. Is that right?', 'Thứ tự bị đảo: phải đi thẳng trước, rẽ trái sau.'], ['So I go straight, then turn right. Is that right?', 'Hướng rẽ sai: chỉ dẫn là left (trái).']], 'Nhắc lại đúng thứ tự và đúng hướng.'),
        OD('Sắp xếp thành cuộc xác nhận chỉ dẫn.', [['Woman', 'Go straight, then turn left.'], ['Lan', 'So I go straight, then turn left. Is that right?'], ['Woman', 'Yes, that’s right.'], ['Lan', 'Thanks a lot, that’s very helpful.']], 'Nhắc lại → được xác nhận → cảm ơn.'),
        Q('Nghe và chọn nơi Lan phải rẽ phải.', 'Ở quán cà phê', ['Ở ngân hàng', 'Ở trường'], 'Chỉ dẫn là “turn right at the cafe”.', { listen: 'Go straight, then turn right at the cafe.' }),
        F('Sorry, could you say that ___?', 'again', ['yes', 'now'], '“Say that again” = nói lại.'),
        S(['I think I’m lost.', 'So I go straight, then turn left. Is that right?', 'Thanks a lot, that’s very helpful.']),
        P('Người lạ nói: “Go straight, then turn left at the bank.” Viết câu nhắc lại để xác nhận và một câu cảm ơn.', [[/\bso\b.*\bgo\s+straight\b.*\bturn\s+left\b/i, 'Nhắc lại: So I go straight, then turn left at the bank.'], [/\b(thanks|thank you)\b/i, 'Thêm lời cảm ơn.']], 'So I go straight, then turn left at the bank. Is that right? Thanks a lot!', 'Nhắc lại bằng lời của bạn là cách kiểm tra mình đã hiểu.', { uses: ['sointhat', 'veryhelpful'] })
      ])
  ],
  task: T({
    title: 'Hỏi đường đến hiệu thuốc',
    goal: 'Hỏi đường, nghe chỉ dẫn và nhắc lại điểm đến.',
    scene: 'c15b',
    profile: ['Bạn đang ở: trước câu lạc bộ', 'Bạn cần đến: hiệu thuốc', 'Chỉ dẫn sắp nghe: đi thẳng 2 dãy nhà, rẽ trái ở đèn giao thông, hiệu thuốc ở bên phải, cạnh ngân hàng', 'Bạn đi bộ'],
    setup: 'Bạn dừng một người đi đường để hỏi đường. Hãy chọn câu bạn nói ở mỗi bước. Thẻ thông tin cho biết chỉ dẫn mà bạn sẽ nghe.',
    turns: [
      { npc: 'Hi. Can I help you?', vi: 'Một người đi đường hỏi bạn cần giúp gì.', opts: [ok('Excuse me, how do I get to the pharmacy?', 'Lịch sự và rõ nơi bạn cần đến.'), mid('Pharmacy where?', 'Hiểu được nhưng quá cộc.'), bad('I am the pharmacy.', 'Câu này sai nghĩa; bạn muốn hỏi đường đến hiệu thuốc.')] },
      { npc: 'The pharmacy? Go straight for two blocks, then turn left at the traffic lights.', vi: 'Người đó chỉ đường. Bạn muốn nhắc lại để chắc.', opts: [ok('So I go straight for two blocks, then turn left at the lights. Is that right?', 'Nhắc lại đúng thứ tự và đúng hướng.'), bad('So I turn right at the lights. Is that right?', 'Người đó nói rẽ trái, không phải rẽ phải.'), mid('Straight, left. OK?', 'Hiểu được nhưng chưa đủ chi tiết như số dãy nhà.')] },
      { npc: 'Yes, that’s right. The pharmacy is on your right, next to the bank.', vi: 'Người đó xác nhận và nói thêm vị trí hiệu thuốc.', opts: [ok('On my right, next to the bank. Great. Is it far?', 'Nhắc lại điểm đến và hỏi thêm một điều.'), mid('OK.', 'Được, nhưng nhắc lại điểm đến sẽ chắc chắn hơn.'), bad('It’s on my left, opposite the station.', 'Chỉ dẫn là bên phải, cạnh ngân hàng.')] },
      { npc: 'No, it’s not far. About five minutes on foot.', vi: 'Người đó trả lời xa gần. Bạn hỏi thêm cách nhận ra nơi đó.', opts: [ok('Thanks. How will I know it? Is there a sign?', 'Hỏi cách nhận ra nơi đó bằng câu rõ ràng.'), mid('How know it?', 'Hiểu được nhưng thiếu động từ trợ “will”.'), bad('I don’t want to go.', 'Không phù hợp: bạn đang cần đến hiệu thuốc.')] },
      { npc: 'It has a green sign. You can’t miss it.', vi: 'Người đó trả lời và kết thúc cuộc trò chuyện.', opts: [ok('Thanks a lot, that’s very helpful!', 'Cảm ơn cụ thể và lịch sự.'), mid('OK. Bye.', 'Ổn, nhưng nên cảm ơn.'), bad('You are wrong.', 'Người đó đang giúp bạn, câu này không phù hợp.')] }
    ],
    produce: P('Viết 3–4 câu: hỏi đường đến một nơi, nhắc lại chỉ dẫn “Go straight, then turn left” để xác nhận và cảm ơn.',
      [[/\b(how do i get to|where is|where['’]?s)\s+\w+/i, 'Hỏi đường: How do I get to…?'], [/\bso\b.*\bgo\s+straight\b.*\bturn\s+left\b/i, 'Nhắc lại: So I go straight, then turn left.'], [/\b(thanks|thank you)\b/i, 'Thêm lời cảm ơn: Thanks a lot!']],
      'Excuse me, how do I get to the pharmacy? So I go straight, then turn left. Is that right? Thanks a lot!', 'Hỏi, nhắc lại, cảm ơn: ba bước giúp bạn chắc đường.', { minSentences: 3 }),
    can: ['Tôi tả được nhà có những phòng và đồ đạc gì.', 'Tôi nói được một nơi ở cạnh, đối diện hoặc giữa những nơi nào.', 'Tôi hỏi được đường và hỏi xa hay gần.', 'Tôi hiểu các chỉ dẫn ngắn như đi thẳng, rẽ trái, rẽ phải.', 'Tôi nhắc lại chỉ dẫn để xác nhận đã hiểu.']
  })
};

CONTENT['1.6'] = {
  story: 'Cuối tuần tới câu lạc bộ tổ chức một buổi picnic. Lan muốn rủ bạn bè và cần nói về sở thích, khả năng của mình trước khi lên kế hoạch.',
  lessons: [
    L('1.6.1', 'Tôi thích làm gì', 'Tôi có thể nói mình thích và không thích hoạt động nào.', 'c16a',
      'Ở câu lạc bộ, Sara hỏi mọi người lúc rảnh thích làm gì. Chú ý động từ nào đi sau “like” và “love”.',
      [
        I('ilikecooking', 'I like cooking.', 'Tôi thích nấu ăn.', 'i16_ilikecooking', '“Like/love” + V-ing: like cooking, love reading. Cũng có thể nói “like to cook”.', { key: 'cooking', sit: 'Bạn muốn nói mình thích nấu ăn.' }),
        I('ilovereading', 'I love reading on weekends.', 'Tôi rất thích đọc sách vào cuối tuần.', 'i16_ilovereading', '“Love” mạnh hơn “like”. Mạnh nhất thường là “I really love…”.', { key: 'love' }),
        I('dontlike', 'I don’t like running.', 'Tôi không thích chạy bộ.', 'i16_dontlike', 'Phủ định: don’t like + V-ing. Nói nhẹ hơn: “I’m not a big fan of running.”', { key: 'don’t like', sit: 'Bạn không thích chạy bộ.' }),
        I('whatdoyoulike', 'What do you like doing?', 'Bạn thích làm gì?', 'i16_whatdoyoulike', 'Hỏi sở thích lúc rảnh. Cũng có thể hỏi “What do you do in your free time?”.', { key: 'like', sit: 'Bạn muốn hỏi một người mới quen thích làm gì.' }),
        I('interested', 'I’m interested in photography.', 'Tôi quan tâm đến nhiếp ảnh.', 'i16_interested', '“Interested in” + danh từ hoặc V-ing. Hợp khi nói về sở thích nghiêm túc hơn.', { key: 'interested' })
      ],
      [
        D([
          ['Sara', 'What do you like doing in your free time, Lan?', 'Lúc rảnh bạn thích làm gì, Lan?'],
          ['Lan', 'I like cooking, and I love reading on weekends.', 'Mình thích nấu ăn, và rất thích đọc sách vào cuối tuần.'],
          ['Sara', 'Do you like running?', 'Bạn có thích chạy bộ không?'],
          ['Lan', 'No, I don’t like running. I like walking.', 'Không, mình không thích chạy bộ. Mình thích đi bộ.'],
          ['Sara', 'I’m interested in photography. I take photos every weekend.', 'Mình quan tâm đến nhiếp ảnh. Cuối tuần nào mình cũng chụp ảnh.'],
          ['Lan', 'That sounds fun!', 'Nghe vui quá!']
        ], G('Lan không thích làm gì?', 'Chạy bộ', ['Nấu ăn', 'Đọc sách'], 'Lan nói “I don’t like running.”')),
        PH(['ilikecooking', 'ilovereading', 'dontlike', 'whatdoyoulike', 'interested']),
        Q('Bạn thích nấu ăn. Câu nào đúng?', 'I like cooking.', [['I like cook.', 'Sau “like” cần V-ing (cooking) hoặc to-V (to cook).'], ['I like cooked.', 'Không dùng dạng quá khứ ở đây.']], '“Like + V-ing” nói về sở thích.'),
        F('I love ___ on weekends. (read)', 'reading', [], 'Sau “love” dùng V-ing: reading.'),
        M([['Tôi thích nấu ăn.', 'I like cooking.'], ['Tôi không thích chạy bộ.', 'I don’t like running.'], ['Bạn thích làm gì?', 'What do you like doing?'], ['Tôi quan tâm đến nhiếp ảnh.', 'I’m interested in photography.']], 'Nối nghĩa tiếng Việt với câu tiếng Anh.'),
        Q('Nghe và chọn: Sara quan tâm đến điều gì?', 'Nhiếp ảnh', ['Nấu ăn', 'Chạy bộ'], 'Sara nói “I’m interested in photography.”', { listen: 'I’m interested in photography. I take photos every weekend.' }),
        O('Sắp xếp: “Bạn thích làm gì?”', 'What do you like doing?'),
        P('Viết 3 câu về sở thích của bạn: hai điều bạn thích và một điều bạn không thích.', [[/\bi\s+(really\s+)?(like|love|enjoy)\s+\w+ing\b/i, 'Dùng I like / I love + V-ing.'], [/\bi\s+(don['’]?t|do not)\s+(like|enjoy)\s+\w+/i, 'Thêm một điều bạn không thích: I don’t like…']], 'I like cooking. I love reading. I don’t like running.', 'Sau like/love thường dùng V-ing.', { minSentences: 3, uses: ['ilikecooking', 'dontlike'] })
      ]),

    L('1.6.2', 'Tôi làm được gì', 'Tôi có thể nói mình làm được và không làm được những việc nào.', 'c16b',
      'Ban tổ chức picnic cần người biết chơi nhạc và nấu ăn. Mọi người lần lượt nói mình làm được gì.',
      [
        I('ican', 'I can play the guitar.', 'Tôi chơi được đàn guitar.', 'i16_ican', '“Can” + động từ nguyên mẫu. Với nhạc cụ dùng “play the guitar”.', { key: 'can', sit: 'Bạn muốn nói mình biết chơi guitar.' }),
        I('icant', 'I can’t swim very well.', 'Tôi bơi không giỏi lắm.', 'i16_icant', '“Can’t” = cannot. “Not very well” làm câu bớt thẳng.', { key: 'can’t', sit: 'Bạn bơi không tốt.' }),
        I('canyou', 'Can you cook?', 'Bạn nấu ăn được không?', 'i16_canyou', 'Hỏi khả năng. Trả lời: Yes, I can. / No, I can’t.', { key: 'Can you' }),
        I('goodat', 'I’m good at drawing.', 'Tôi vẽ giỏi.', 'i16_goodat', '“Good at” + V-ing/danh từ = giỏi việc gì.', { key: 'good at', sit: 'Bạn muốn nói mình vẽ rất giỏi.' }),
        I('notgoodat', 'I’m not very good at sports.', 'Tôi không giỏi thể thao lắm.', 'i16_notgoodat', 'Cách nói nhẹ nhàng thay cho “I’m bad at sports.”', { key: 'not very good' })
      ],
      [
        D([
          ['Anna', 'We need a few things for the picnic. Can anyone play the guitar?', 'Chúng ta cần vài thứ cho buổi picnic. Có ai chơi được guitar không?'],
          ['Tom', 'I can play the guitar, but I can’t sing.', 'Mình chơi được guitar nhưng không hát được.'],
          ['Anna', 'That’s fine! Lan, can you cook?', 'Không sao! Lan, bạn nấu ăn được không?'],
          ['Lan', 'Yes, I can. I’m good at making noodles.', 'Được. Mình nấu mì rất giỏi.'],
          ['Anna', 'And Sara, can you swim?', 'Còn Sara, bạn bơi được không?'],
          ['Sara', 'Not very well. I’m not very good at sports.', 'Không giỏi lắm. Mình không giỏi thể thao lắm.']
        ], G('Tom làm được gì?', 'Chơi guitar nhưng không hát', ['Hát nhưng không chơi guitar', 'Nấu mì'], 'Tom nói “I can play the guitar, but I can’t sing.”')),
        PH(['ican', 'icant', 'canyou', 'goodat', 'notgoodat']),
        Q('Bạn không biết bơi. Câu nào đúng?', 'I can’t swim.', [['I not can swim.', '“Not” không đứng trước “can”; dùng can’t hoặc cannot.'], ['I can’t swimming.', 'Sau can/can’t dùng động từ nguyên mẫu: swim.']], '“Can’t + động từ nguyên mẫu”.'),
        F('I’m good ___ drawing.', 'at', ['in', 'on'], 'Cụm cố định: good at + V-ing.'),
        OD('Sắp xếp thành cuộc hỏi khả năng.', [['Anna', 'Can you cook?'], ['Lan', 'Yes, I can.'], ['Anna', 'What can you cook?'], ['Lan', 'I can make noodles.']], 'Hỏi có/không rồi hỏi tiếp chi tiết.'),
        Q('Nghe và chọn điều Tom không làm được.', 'Hát', ['Chơi guitar', 'Nấu ăn'], 'Tom nói “I can’t sing.”', { listen: 'I can play the guitar, but I can’t sing.' }),
        O('Sắp xếp: “Tôi bơi không giỏi lắm.”', 'I can’t swim very well.'),
        S(['I can play the guitar.', 'I can’t swim very well.', 'I’m good at drawing.']),
        P('Viết 3 câu về khả năng của bạn: hai điều bạn làm được và một điều bạn không làm được.', [[/\bi\s+can\s+\w+/i, 'Dùng I can + động từ nguyên mẫu.'], [/\bi\s+(can['’]?t|cannot)\s+\w+/i, 'Thêm một điều không làm được: I can’t…']], 'I can cook. I can ride a bike. I can’t play the piano.', 'Nói thật khả năng của bạn thì dễ nhớ hơn.', { minSentences: 3, uses: ['ican', 'icant'] })
      ]),

    L('1.6.3', 'Kế hoạch cuối tuần', 'Tôi có thể nói và hỏi về kế hoạch sắp tới của mình.', 'c16a',
      'Thứ Sáu, Lan và Tom nói về cuối tuần. Họ đều có kế hoạch gần, nên họ dùng “be going to”.',
      [
        I('goingto', 'I’m going to visit my grandparents.', 'Tôi sẽ đi thăm ông bà.', 'i16_goingto', '“Be going to” + động từ nguyên mẫu: kế hoạch bạn đã dự định.', { key: 'going to', sit: 'Cuối tuần bạn dự định thăm ông bà.' }),
        I('whatareyou', 'What are you going to do on Saturday?', 'Thứ Bảy bạn sẽ làm gì?', 'i16_whatareyou', 'Hỏi kế hoạch: What are you going to do…? Trả lời bằng I’m going to…', { key: 'going to', sit: 'Bạn muốn hỏi bạn mình sẽ làm gì vào thứ Bảy.' }),
        I('notgoing', 'I’m not going to work on Sunday.', 'Chủ nhật tôi sẽ không đi làm.', 'i16_notgoing', 'Phủ định: be not going to (I’m not going to…).', { key: 'not going' }),
        I('weregoing', 'We’re going to have a picnic.', 'Chúng tôi sẽ đi picnic.', 'i16_weregoing', '“We’re” = we are. “Have a picnic” = đi dã ngoại ăn ngoài trời.', { key: 'picnic', sit: 'Bạn nói cả nhóm sẽ đi picnic.' }),
        I('areyougoing', 'Are you going to come?', 'Bạn sẽ đến chứ?', 'i16_areyougoing', 'Câu hỏi Yes/No: Are you going to…? Trả lời: Yes, I am. / No, I’m not.', { key: 'come' })
      ],
      [
        D([
          ['Tom', 'What are you going to do this weekend, Lan?', 'Cuối tuần này bạn sẽ làm gì, Lan?'],
          ['Lan', 'I’m going to visit my grandparents on Saturday.', 'Mình sẽ đi thăm ông bà vào thứ Bảy.'],
          ['Tom', 'And on Sunday?', 'Còn Chủ nhật?'],
          ['Lan', 'We’re going to have a picnic at the club. Are you going to come?', 'Chúng mình sẽ đi picnic ở câu lạc bộ. Bạn sẽ đến chứ?'],
          ['Tom', 'Yes, I am. I’m not going to work on Sunday.', 'Có chứ. Chủ nhật mình sẽ không đi làm.'],
          ['Lan', 'Great!', 'Tuyệt!']
        ], G('Lan sẽ đi thăm ông bà khi nào?', 'Thứ Bảy', ['Thứ Sáu', 'Chủ nhật'], 'Lan nói “on Saturday”. Chủ nhật là picnic.')),
        PH(['goingto', 'whatareyou', 'notgoing', 'weregoing', 'areyougoing']),
        F('I’m going ___ visit my grandparents.', 'to', ['for', 'at'], 'Cấu trúc: be going to + động từ nguyên mẫu.'),
        Q('Bạn muốn hỏi kế hoạch của bạn mình vào thứ Bảy. Câu nào đúng?', 'What are you going to do on Saturday?', [['What you going to do on Saturday?', 'Thiếu “are”: What are you going to…?'], ['What do you going to do on Saturday?', '“Do” không đi cùng “going to”; dùng “are”.']], 'Be going to dùng “am/is/are”.'),
        O('Sắp xếp: “Chúng tôi sẽ đi picnic.”', 'We’re going to have a picnic.'),
        Q('Nghe và chọn: Tom có đi làm Chủ nhật không?', 'Không', ['Có', 'Chưa biết'], 'Tom nói “I’m not going to work on Sunday.”', { listen: 'I’m not going to work on Sunday.' }),
        M([['Kế hoạch tương lai', 'I’m going to…'], ['Phủ định kế hoạch', 'I’m not going to…'], ['Hỏi kế hoạch', 'Are you going to…?'], ['Trả lời có', 'Yes, I am.']], 'Nối chức năng với mẫu câu.'),
        P('Viết 2 câu về kế hoạch cuối tuần của bạn: một việc bạn sẽ làm và một việc bạn sẽ không làm.', [[/\bi['’]?m\s+going\s+to\s+\w+/i, 'Dùng I’m going to + động từ.'], [/\b(i['’]?m\s+not|i\s+am\s+not)\s+going\s+to\s+\w+/i, 'Thêm một câu phủ định: I’m not going to…']], 'I’m going to see a film. I’m not going to work on Sunday.', 'Dùng thời gian rõ ràng như “this weekend” sẽ dễ hiểu hơn.', { uses: ['goingto', 'notgoing'] })
      ]),

    L('1.6.4', 'Đưa và đáp lời mời', 'Tôi có thể mời ai đó tham gia, chấp nhận hoặc từ chối nhẹ nhàng.', 'c16b',
      'Lan muốn mời Mai đi picnic. Cô học cách mời, cách nhận lời và cách từ chối mà vẫn giữ không khí thân thiện.',
      [
        I('wouldyoulike', 'Would you like to come to our picnic?', 'Bạn có muốn đến buổi picnic của chúng mình không?', 'i16_wouldyoulike', '“Would you like to…?” là lời mời lịch sự. Thân mật hơn: “Do you want to…?”.', { key: 'Would you like', sit: 'Bạn muốn mời bạn đi picnic.' }),
        I('sounds', 'That sounds great!', 'Nghe tuyệt quá!', 'i16_sounds', 'Phản hồi tích cực với một đề nghị. “Sounds” + tính từ: sounds fun, sounds good.', { key: 'sounds' }),
        I('idlove', 'I’d love to!', 'Mình rất muốn!', 'i16_idlove', 'Nhận lời nhiệt tình. “I’d love to” đứng một mình rất tự nhiên.', { key: 'love', sit: 'Bạn muốn nhận lời mời đi picnic một cách nhiệt tình.' }),
        I('imsorry', 'I’d love to, but I can’t. I’m busy that day.', 'Mình rất muốn nhưng không đi được. Hôm đó mình bận.', 'i16_imsorry', 'Từ chối nhẹ nhàng: nói thích, nói “but”, rồi nêu lý do ngắn.', { key: 'but', sit: 'Bạn không thể đi vì hôm đó bận, nhưng vẫn muốn lịch sự.' }),
        I('maybenext', 'Maybe next time!', 'Có lẽ lần sau nhé!', 'i16_maybenext', 'Giữ cho cuộc trò chuyện thân thiện sau khi từ chối. Thân mật.', { key: 'next time' })
      ],
      [
        D([
          ['Lan', 'Mai, would you like to come to our picnic on Sunday?', 'Mai, bạn có muốn đến buổi picnic của chúng mình vào Chủ nhật không?'],
          ['Mai', 'That sounds great! Where is it?', 'Nghe tuyệt quá! Ở đâu vậy?'],
          ['Lan', 'In the park near the club. At ten o’clock.', 'Ở công viên gần câu lạc bộ. Lúc 10 giờ.'],
          ['Mai', 'Oh, I’d love to, but I can’t. I’m busy on Sunday morning.', 'Ồ, mình rất muốn nhưng không đi được. Sáng Chủ nhật mình bận.'],
          ['Lan', 'That’s OK. Maybe next time!', 'Không sao. Có lẽ lần sau nhé!'],
          ['Mai', 'Definitely. Have fun!', 'Chắc chắn rồi. Chúc các bạn vui!']
        ], G('Vì sao Mai không đi được?', 'Cô ấy bận vào sáng Chủ nhật', ['Cô ấy không thích picnic', 'Cô ấy chưa biết địa điểm'], 'Mai nói “I’m busy on Sunday morning.”')),
        PH(['wouldyoulike', 'sounds', 'idlove', 'imsorry', 'maybenext']),
        Q('Bạn được mời đi picnic và bạn rất muốn đi. Bạn nói gì?', 'I’d love to!', [['No, thanks.', 'Đây là lời từ chối, ngược với tình huống.'], ['Maybe.', 'Câu này không rõ ràng, người mời khó biết bạn có đi không.']], '“I’d love to!” là nhận lời nhiệt tình.'),
        Q('Bạn bận và không thể đi. Câu nào nhẹ nhàng nhất?', 'I’d love to, but I can’t. I’m busy that day.', [['No. I don’t want to go.', 'Câu này thẳng, dễ làm người mời buồn.'], ['I can’t.', 'Quá cộc. Thêm lời cảm ơn hoặc lý do sẽ lịch sự hơn.']], 'Nói thích → “but” → lý do ngắn.'),
        OD('Sắp xếp thành cuộc mời và từ chối nhẹ.', [['Lan', 'Would you like to come to our picnic?'], ['Mai', 'I’d love to, but I can’t.'], ['Lan', 'That’s OK. Maybe next time!'], ['Mai', 'Definitely!']], 'Mời → từ chối kèm lời tiếc → giữ không khí thân thiện.'),
        Q('Nghe và chọn: buổi picnic bắt đầu lúc nào?', '10 giờ', ['11 giờ', '2 giờ'], 'Lan nói “At ten o’clock.”', { listen: 'In the park near the club. At ten o’clock.' }),
        F('Would you ___ to come?', 'like', ['want', 'can'], '“Would you like to…?” là cấu trúc lời mời lịch sự.'),
        S(['Would you like to come to our picnic?', 'That sounds great!', 'I’d love to, but I can’t.']),
        P('Bạn mời một người bạn đi xem phim vào thứ Bảy. Viết 2 câu: lời mời và cách người bạn đó nhận lời hoặc từ chối nhẹ nhàng.', [[/\bwould you like to\b|\bdo you want to\b|\bhow about\b/i, 'Mời bằng Would you like to…?'], [/\b(i['’]?d love to|that sounds|sounds (great|good|fun)|sorry|can['’]?t|but)\b/i, 'Thêm lời đáp: I’d love to! hoặc I’d love to, but I can’t.']], 'Would you like to see a film on Saturday? I’d love to!', 'Dù nhận hay từ chối, một câu ngắn thân thiện là đủ.', { uses: ['wouldyoulike', 'idlove'] })
      ]),

    L('1.6.5', 'Chốt thời gian và địa điểm', 'Tôi có thể thống nhất thời gian, địa điểm và việc mỗi người mang theo.', 'c16a',
      'Nhóm đã đồng ý đi picnic. Lan nhắn tin chốt giờ giấc, nơi gặp và phân công ai mang gì.',
      [
        I('wheremeet', 'Where shall we meet?', 'Chúng ta gặp nhau ở đâu nhỉ?', 'i16_wheremeet', '“Shall we…?” là cách đề nghị hoặc hỏi ý kiến cả nhóm, thân thiện.', { key: 'meet', sit: 'Bạn hỏi cả nhóm sẽ gặp nhau ở đâu.' }),
        I('letsmeet', 'Let’s meet at the park gate at ten.', 'Mình gặp nhau ở cổng công viên lúc 10 giờ nhé.', 'i16_letsmeet', '“Let’s” = let us, dùng để đề nghị cùng làm gì.', { key: 'Let’s', sit: 'Bạn đề nghị gặp nhau ở cổng công viên lúc 10 giờ.' }),
        I('howabout', 'How about ten thirty?', 'Mười giờ rưỡi thì sao?', 'i16_howabout', '“How about…?” đề nghị một lựa chọn khác. Bạn đã gặp “What about…?” ở 1.3.', { key: 'How about' }),
        I('cantmakeit', 'Sorry, I can’t make it at ten.', 'Xin lỗi, mười giờ mình không đến được.', 'i16_cantmakeit', '“Make it” = đến được/tham dự được. Nói rõ thời điểm bạn không đến được.', { key: 'make it', sit: 'Bạn không đến được lúc 10 giờ.' }),
        I('canyoubring', 'Can you bring some water?', 'Bạn mang giúp ít nước được không?', 'i16_canyoubring', '“Bring” = mang đến. Nhờ cụ thể giúp mọi người chuẩn bị đủ.', { key: 'bring', sit: 'Bạn nhờ bạn mang nước đến buổi picnic.' })
      ],
      [
        D([
          ['Lan', 'Where shall we meet on Sunday?', 'Chủ nhật chúng ta gặp nhau ở đâu nhỉ?'],
          ['Tom', 'Let’s meet at the park gate at ten.', 'Mình gặp nhau ở cổng công viên lúc 10 giờ nhé.'],
          ['Sara', 'Sorry, I can’t make it at ten. How about ten thirty?', 'Xin lỗi, mười giờ mình không đến được. Mười giờ rưỡi thì sao?'],
          ['Lan', 'Ten thirty is fine. Can you bring some water, Sara?', 'Mười giờ rưỡi được. Sara, bạn mang giúp ít nước được không?'],
          ['Sara', 'Sure. I can bring water and fruit.', 'Được. Mình mang được nước và trái cây.'],
          ['Tom', 'Great. I’ll bring my guitar.', 'Tuyệt. Mình sẽ mang đàn guitar.']
        ], G('Mọi người thống nhất gặp lúc mấy giờ?', '10:30', ['10:00', '11:00'], 'Sara đề nghị “ten thirty” và Lan đồng ý.')),
        PH(['wheremeet', 'letsmeet', 'howabout', 'cantmakeit', 'canyoubring']),
        Q('Bạn không đến được lúc 10 giờ và muốn đề nghị 10 giờ rưỡi. Bạn nói gì?', 'Sorry, I can’t make it at ten. How about ten thirty?', [['No ten. Ten thirty.', 'Hiểu được nhưng quá cộc, nên nói trọn câu.'], ['I don’t like ten o’clock.', 'Câu này nói về sở thích, không giải thích bạn bận.']], 'Nói lý do ngắn rồi đề nghị giờ khác.'),
        F('___ meet at the park gate.', 'Let’s', ['Let', 'We’re'], '“Let’s + động từ nguyên mẫu” dùng để rủ cùng làm.'),
        OD('Sắp xếp thành cuộc chốt giờ gặp.', [['Lan', 'Where shall we meet?'], ['Tom', 'Let’s meet at the park gate.'], ['Lan', 'What time?'], ['Tom', 'At ten.']], 'Hỏi ở đâu, trả lời, hỏi giờ, trả lời.'),
        Q('Nghe và chọn việc Sara sẽ mang.', 'Nước và trái cây', ['Đàn guitar', 'Bánh mì'], 'Sara nói “I can bring water and fruit.”', { listen: 'Sure. I can bring water and fruit.' }),
        O('Sắp xếp: “Bạn mang giúp ít nước được không?”', 'Can you bring some water?'),
        S(['Where shall we meet?', 'Let’s meet at the park gate at ten.', 'How about ten thirty?']),
        P('Viết 3 câu để chốt kế hoạch với một người bạn: nơi gặp, giờ gặp và việc bạn nhờ họ mang theo.', [[/\b(let['’]?s meet|where shall we meet|we can meet|meet at)\b/i, 'Chốt nơi gặp: Let’s meet at…'], [/\b(at|about)\s+(\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)/i, 'Nói giờ: at ten / at 10:30'], [/\b(bring|take)\b/i, 'Nhờ mang theo: Can you bring…?']], 'Let’s meet at the park gate at ten. Can you bring some water? See you there!', 'Nơi – giờ – việc cần mang: ba ý là đủ cho một kế hoạch.', { minSentences: 3, uses: ['letsmeet', 'canyoubring'] })
      ])
  ],
  task: T({
    title: 'Mời bạn đi picnic và chốt kế hoạch',
    goal: 'Mời một người tham gia hoạt động và thống nhất thời gian, địa điểm.',
    scene: 'c16b',
    profile: ['Hoạt động: picnic ở công viên gần câu lạc bộ', 'Ngày: Chủ nhật', 'Giờ: 10 giờ sáng', 'Gặp ở: cổng công viên', 'Bạn muốn nhờ Sara mang: nước'],
    setup: 'Bạn đang nói chuyện với Sara. Hãy dùng thẻ thông tin để mời Sara và thống nhất kế hoạch.',
    turns: [
      { npc: 'Hi! What are you going to do this weekend?', vi: 'Sara hỏi kế hoạch cuối tuần của bạn.', opts: [ok('I’m going to have a picnic in the park on Sunday. Would you like to come?', 'Nêu kế hoạch và mời luôn trong một câu.'), mid('Picnic. You come?', 'Hiểu được nhưng chưa lịch sự.'), bad('I’m going to have a picnic on Saturday.', 'Thẻ ghi picnic vào Chủ nhật.')] },
      { npc: 'That sounds great! What time is it?', vi: 'Sara hỏi giờ.', opts: [ok('It’s at ten o’clock in the morning.', 'Đúng giờ trên thẻ.'), bad('It’s at two o’clock in the afternoon.', 'Thẻ ghi 10 giờ sáng.'), mid('Ten.', 'Đủ ý nhưng nên nói trọn câu.')] },
      { npc: 'Oh, I’m busy until eleven on Sunday. Could we meet at eleven thirty?', vi: 'Sara đề nghị giờ khác.', opts: [ok('No problem. Let’s meet at eleven thirty, then.', 'Linh hoạt và chốt lại rõ ràng.'), mid('OK.', 'Được nhưng nên nói lại giờ để chắc chắn.'), bad('No. You must come at ten.', 'Câu này nghe ép buộc, không phù hợp lời mời.')] },
      { npc: 'Where shall we meet?', vi: 'Sara hỏi nơi gặp.', opts: [ok('Let’s meet at the park gate.', 'Đúng nơi trên thẻ.'), bad('Let’s meet at the station.', 'Thẻ ghi cổng công viên.'), mid('Park.', 'Hiểu được nhưng nên nói “at the park gate”.')] },
      { npc: 'Should I bring anything?', vi: 'Sara hỏi cần mang gì.', opts: [ok('Yes, could you bring some water, please?', 'Nhờ đúng việc trên thẻ, lịch sự.'), mid('Water.', 'Hiểu được nhưng thiếu lịch sự.'), bad('No, I don’t like water.', 'Không đúng ý của bạn trong thẻ.')] }
    ],
    produce: P('Viết 3–4 câu nhắn tin cho một người bạn: mời đi một hoạt động, nói thời gian, nơi gặp và nhờ mang một thứ.',
      [[/\b(would you like to|do you want to|are you free)\b/i, 'Mời bằng Would you like to…?'], [/\b(let['’]?s meet|meet at|shall we meet)\b/i, 'Chốt nơi gặp: Let’s meet at…'], [/\b(bring|take)\b/i, 'Nhờ mang theo: Could you bring…?']],
      'Would you like to come to our picnic on Sunday? Let’s meet at the park gate at ten. Could you bring some water?', 'Lời mời, nơi gặp, việc cần mang: đủ cho một tin nhắn rõ ràng.', { minSentences: 3 }),
    can: ['Tôi nói được mình thích và không thích điều gì.', 'Tôi nói được mình làm được và không làm được việc gì.', 'Tôi nói được kế hoạch sắp tới bằng be going to.', 'Tôi mời, nhận lời hoặc từ chối nhẹ nhàng được.', 'Tôi chốt được thời gian, địa điểm và việc mang theo.']
  })
};
