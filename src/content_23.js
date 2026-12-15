/* A2: 2.6 So sánh và lựa chọn · 2.7 Giải quyết vấn đề và làm rõ thông tin */
CONTENT['2.6'] = {
  story: 'Lan cần mua một chiếc điện thoại mới và chọn nơi ở cho đợt công tác. Cô so sánh các lựa chọn và giải thích vì sao chọn cái này thay vì cái kia.',
  lessons: [
    L('2.6.1', 'So sánh hơn', 'Tôi có thể so sánh hai thứ bằng tính từ ngắn và dài.', 'c26a',
      'Lan và Tom đứng trước hai chiếc điện thoại. Họ so sánh giá, kích thước và pin.',
      [
        I('cheaper', 'This phone is cheaper than that one.', 'Chiếc này rẻ hơn chiếc kia.', 'i26_cheaper', 'Tính từ ngắn + -er + than: cheaper, smaller, faster.', { key: 'cheaper', sit: 'Bạn so sánh giá hai điện thoại: chiếc này rẻ hơn.' }),
        I('bigger', 'The other one is bigger and heavier.', 'Chiếc còn lại to hơn và nặng hơn.', 'i26_bigger', 'Gấp đôi phụ âm: big → bigger. Đổi y → ier: heavy → heavier.', { key: 'bigger' }),
        I('moreexp', 'It’s more expensive, but the camera is better.', 'Nó đắt hơn nhưng camera tốt hơn.', 'i26_moreexp', 'Tính từ dài dùng more + tính từ. “Good → better” là bất quy tắc.', { key: 'better', sit: 'Bạn nói chiếc này đắt hơn nhưng camera tốt hơn.' }),
        I('asgood', 'The battery isn’t as good as the old one.', 'Pin không tốt bằng cái cũ.', 'i26_asgood', '“Not as … as” = không … bằng.', { key: 'as good as' }),
        I('whichis', 'Which one is better for you?', 'Chiếc nào hợp với bạn hơn?', 'i26_whichis', 'Hỏi lựa chọn: Which one…?', { key: 'Which one' })
      ],
      [
        D([
          ['Lan', 'This phone is cheaper than that one, but it’s smaller.', 'Chiếc này rẻ hơn chiếc kia nhưng nhỏ hơn.'],
          ['Tom', 'The other one is bigger and heavier. And the camera is better.', 'Chiếc còn lại to hơn và nặng hơn. Và camera tốt hơn.'],
          ['Lan', 'Is it more expensive?', 'Nó đắt hơn à?'],
          ['Tom', 'Yes, but the battery is as good as the old one.', 'Ừ, nhưng pin tốt bằng cái cũ.'],
          ['Lan', 'Hmm. Which one is better for me?', 'Hừm. Chiếc nào hợp với mình hơn?'],
          ['Tom', 'You take lots of photos, so maybe the bigger one.', 'Bạn chụp nhiều ảnh nên có lẽ chiếc to hơn.']
        ], G('Chiếc nào có camera tốt hơn?', 'Chiếc to hơn, đắt hơn', ['Chiếc rẻ hơn', 'Cả hai như nhau'], 'Tom nói “the other one is bigger… the camera is better”.')),
        PH(['cheaper', 'bigger', 'moreexp', 'asgood', 'whichis']),
        F('This phone is ___ than that one. (cheap)', 'cheaper', [], 'Tính từ ngắn thêm -er.'),
        F('It’s ___ expensive than the old one.', 'more', ['most', 'very'], 'Tính từ dài dùng more.'),
        M([['good', 'better'], ['big', 'bigger'], ['heavy', 'heavier'], ['expensive', 'more expensive']], 'Nối tính từ với dạng so sánh hơn.'),
        Q('Nghe và chọn: chiếc nào nặng hơn?', 'Chiếc còn lại', ['Chiếc rẻ hơn', 'Cả hai như nhau'], 'Tom nói “The other one is bigger and heavier.”', { listen: 'The other one is bigger and heavier.' }),
        O('Sắp xếp: “Pin không tốt bằng cái cũ.”', 'The battery isn’t as good as the old one.'),
        P('Viết 3 câu so sánh hai thứ bạn biết (điện thoại, quán cà phê, phương tiện…) bằng so sánh hơn.', [[/\b\w+er\s+than\b/i, 'So sánh tính từ ngắn: cheaper than / bigger than.'], [/\bmore\s+\w+\s+than\b/i, 'So sánh tính từ dài: more expensive than.'], [/\b(better|worse)\b/i, 'Thêm better/worse.']], 'The bus is cheaper than the taxi. The taxi is more comfortable than the bus. The taxi is better for a long trip.', 'Ngắn: -er; dài: more.', { minSentences: 3, uses: ['cheaper', 'moreexp'] })
      ]),

    L('2.6.2', 'So sánh nhất và chọn tốt nhất', 'Tôi có thể nói đâu là lựa chọn tốt nhất, rẻ nhất, nhanh nhất.', 'c26b',
      'Mai giúp Lan chọn khách sạn cho đợt công tác. Họ xem ba khách sạn và chọn cái hợp nhất.',
      [
        I('cheapest', 'Hotel A is the cheapest.', 'Khách sạn A rẻ nhất.', 'i26_cheapest', 'Tính từ ngắn: the + -est (the cheapest, the biggest).', { key: 'cheapest', sit: 'Bạn nói khách sạn A rẻ nhất.' }),
        I('mostcomfy', 'Hotel B is the most comfortable.', 'Khách sạn B thoải mái nhất.', 'i26_mostcomfy', 'Tính từ dài: the most + tính từ.', { key: 'most' }),
        I('closest', 'Hotel C is the closest to the station.', 'Khách sạn C gần ga nhất.', 'i26_closest', '“The closest to + nơi”.', { key: 'closest' }),
        I('bestoption', 'The best option is Hotel B.', 'Lựa chọn tốt nhất là khách sạn B.', 'i26_bestoption', '“Good → the best”, “bad → the worst”.', { key: 'best option', sit: 'Bạn nói lựa chọn tốt nhất là khách sạn B.' }),
        I('inmyopinion', 'In my opinion, it’s the best value.', 'Theo mình, nó đáng tiền nhất.', 'i26_inmyopinion', '“In my opinion” = theo ý kiến của tôi. “Value” = giá trị so với giá tiền.', { key: 'opinion' })
      ],
      [
        D([
          ['Mai', 'Let’s compare. Hotel A is the cheapest.', 'Mình so sánh nhé. Khách sạn A rẻ nhất.'],
          ['Lan', 'But Hotel C is the closest to the station.', 'Nhưng khách sạn C gần ga nhất.'],
          ['Mai', 'And Hotel B is the most comfortable.', 'Và khách sạn B thoải mái nhất.'],
          ['Lan', 'So which is the best option?', 'Vậy cái nào là lựa chọn tốt nhất?'],
          ['Mai', 'In my opinion, Hotel B is the best value.', 'Theo mình, khách sạn B đáng tiền nhất.'],
          ['Lan', 'I agree. Let’s book it.', 'Mình đồng ý. Đặt nhé.']
        ], G('Họ chọn khách sạn nào?', 'B', ['A', 'C'], 'Lan nói “I agree. Let’s book it.” sau khi Mai chọn B.')),
        PH(['cheapest', 'mostcomfy', 'closest', 'bestoption', 'inmyopinion']),
        F('Hotel A is the ___. (cheap)', 'cheapest', [], 'Tính từ ngắn: the + -est.'),
        F('Hotel B is the ___ comfortable.', 'most', ['more', 'much'], 'Tính từ dài: the most + tính từ.'),
        Q('Nghe và chọn khách sạn gần ga nhất.', 'Khách sạn C', ['Khách sạn A', 'Khách sạn B'], 'Câu nghe được là “Hotel C is the closest to the station.”', { listen: 'But Hotel C is the closest to the station.' }),
        M([['rẻ nhất', 'the cheapest'], ['thoải mái nhất', 'the most comfortable'], ['tốt nhất', 'the best'], ['tệ nhất', 'the worst']], 'Nối cụm so sánh nhất với nghĩa.'),
        OD('Sắp xếp thành cuộc chọn khách sạn.', [['Mai', 'Hotel A is the cheapest.'], ['Lan', 'But Hotel B is more comfortable.'], ['Mai', 'Which is the best option?'], ['Lan', 'In my opinion, Hotel B.']], 'So sánh → hỏi → nêu ý kiến.'),
        O('Sắp xếp: “Theo mình, nó đáng tiền nhất.”', 'In my opinion, it’s the best value.'),
        P('Viết 3 câu so sánh ba lựa chọn (quán ăn, phương tiện, khách sạn…) bằng so sánh nhất và nêu lựa chọn của bạn.', [[/\bthe\s+\w+est\b|\bthe most\s+\w+\b|\bthe (best|worst)\b/i, 'So sánh nhất: the cheapest / the most comfortable / the best.'], [/\b(i think|in my opinion|i would choose|i['’]?d choose|let['’]?s (take|choose|book))\b/i, 'Nêu lựa chọn: In my opinion… / I’d choose…']], 'The bus is the cheapest. The taxi is the fastest. In my opinion, the bus is the best option.', 'Nêu lựa chọn cuối cùng với “In my opinion”.', { minSentences: 3, uses: ['cheapest', 'bestoption'] })
      ]),

    L('2.6.3', 'Quá và đủ', 'Tôi có thể nói thứ gì quá đắt, quá xa hoặc đủ tốt.', 'c26a',
      'Lan xem một căn phòng thuê. Cô cân nhắc: có quá nhỏ không, có đủ gần chỗ làm không?',
      [
        I('toosmall', 'This room is too small for two people.', 'Căn phòng này quá nhỏ cho hai người.', 'i26_toosmall', '“Too + tính từ” = quá (mức không tốt).', { key: 'too', sit: 'Bạn nói căn phòng quá nhỏ cho hai người.' }),
        I('toofar', 'It’s too far from my office.', 'Nó quá xa văn phòng của tôi.', 'i26_toofar', '“Too far from…” = quá xa so với…', { key: 'far' }),
        I('bigenough', 'The kitchen is big enough for me.', 'Nhà bếp đủ rộng cho tôi.', 'i26_bigenough', '“Tính từ + enough” = đủ… Đứng sau tính từ.', { key: 'enough', sit: 'Bạn nói nhà bếp đủ rộng cho bạn.' }),
        I('notcheapenough', 'It isn’t cheap enough.', 'Nó chưa đủ rẻ.', 'i26_notcheapenough', 'Phủ định: not + tính từ + enough.', { key: 'isn’t' }),
        I('enoughspace', 'There isn’t enough space for a desk.', 'Không đủ chỗ cho bàn làm việc.', 'i26_enoughspace', '“Enough + danh từ” (enough space, enough money): enough đứng trước danh từ.', { key: 'enough space' })
      ],
      [
        D([
          ['Landlord', 'This is the room. It’s fifty dollars a week.', 'Đây là căn phòng. Năm mươi đô một tuần.'],
          ['Lan', 'Hmm. It’s too small for two people.', 'Hừm. Nó quá nhỏ cho hai người.'],
          ['Landlord', 'It’s big enough for one, and there’s a nice kitchen.', 'Đủ rộng cho một người và có nhà bếp đẹp.'],
          ['Lan', 'The kitchen is big enough for me. But there isn’t enough space for a desk.', 'Nhà bếp đủ rộng cho mình. Nhưng không đủ chỗ cho bàn làm việc.'],
          ['Landlord', 'I see. Do you need a desk?', 'Tôi hiểu. Bạn cần bàn làm việc à?'],
          ['Lan', 'Yes. And it’s too far from my office.', 'Có. Và nó quá xa văn phòng của mình.']
        ], G('Vì sao Lan chưa chọn phòng này?', 'Thiếu chỗ đặt bàn và quá xa văn phòng', ['Giá quá cao', 'Không có nhà bếp'], 'Lan nói “no enough space for a desk… too far from my office”.')),
        PH(['toosmall', 'toofar', 'bigenough', 'notcheapenough', 'enoughspace']),
        Q('Căn phòng quá nhỏ cho hai người. Câu nào đúng?', 'It’s too small for two people.', [['It’s very small enough for two people.', '“Very” và “enough” không đi chung như vậy.'], ['It’s small too for two people.', '“Too” đứng trước tính từ.']], 'Too + tính từ.'),
        F('The kitchen is big ___ for me.', 'enough', ['too', 'very'], '“Tính từ + enough”.'),
        F('There isn’t ___ space for a desk.', 'enough', [], '“Enough + danh từ”.'),
        Q('Nghe và chọn giá thuê.', '50 đô một tuần', ['15 đô một tuần', '500 đô một tuần'], 'Chủ nhà nói “fifty dollars a week”.', { listen: 'This is the room. It’s fifty dollars a week.' }),
        M([['quá nhỏ', 'too small'], ['đủ lớn', 'big enough'], ['chưa đủ rẻ', 'not cheap enough'], ['không đủ chỗ', 'not enough space']], 'Nối cụm với nghĩa.'),
        O('Sắp xếp: “Nó quá xa văn phòng của tôi.”', 'It’s too far from my office.'),
        P('Viết 3 câu nhận xét một căn phòng hoặc một lựa chọn: một điều quá…, một điều đủ… và một điều không đủ…', [[/\btoo\s+\w+/i, 'Dùng too + tính từ: too small / too far.'], [/\b\w+\s+enough\b/i, 'Dùng tính từ + enough: big enough.'], [/\b(not|isn['’]?t|aren['’]?t|don['’]?t have)\b.*\benough\b/i, 'Dùng phủ định với enough: There isn’t enough space.']], 'The room is too small. The kitchen is big enough. There isn’t enough space for a desk.', 'Too (quá), enough (đủ), not enough (chưa đủ).', { minSentences: 3, uses: ['toosmall', 'bigenough'] })
      ]),

    L('2.6.4', 'Giải thích lựa chọn bằng because', 'Tôi có thể nói vì sao mình chọn cái này bằng because và so.', 'c26b',
      'Tom hỏi Lan vì sao chọn khách sạn B. Lan giải thích bằng because và so.',
      [
        I('becausecheap', 'I chose it because it’s the best value.', 'Mình chọn nó vì nó đáng tiền nhất.', 'i26_becausecheap', '“Because” trả lời câu hỏi vì sao; theo sau là một mệnh đề.', { key: 'because', sit: 'Bạn giải thích bạn chọn vì nó đáng tiền nhất.' }),
        I('soI', 'It’s near my office, so I can walk there.', 'Nó gần văn phòng nên mình có thể đi bộ.', 'i26_soI', '“So” nêu kết quả; theo sau là một mệnh đề.', { key: 'so', sit: 'Bạn giải thích: gần văn phòng nên đi bộ được.' }),
        I('whydidyou', 'Why did you choose this one?', 'Vì sao bạn chọn cái này?', 'i26_whydidyou', 'Hỏi lý do: Why did you…?', { key: 'Why' }),
        I('thatswhy', 'That’s why I didn’t take the cheapest one.', 'Đó là lý do mình không chọn cái rẻ nhất.', 'i26_thatswhy', '“That’s why” + kết quả.', { key: 'That’s why' }),
        I('theonlyproblem', 'The only problem is the noise.', 'Vấn đề duy nhất là tiếng ồn.', 'i26_theonlyproblem', '“The only problem is…” = điểm bất lợi duy nhất.', { key: 'problem' })
      ],
      [
        D([
          ['Tom', 'Why did you choose Hotel B?', 'Vì sao bạn chọn khách sạn B?'],
          ['Lan', 'Because it’s the best value. It’s comfortable and it’s near my office.', 'Vì nó đáng tiền nhất. Nó thoải mái và gần văn phòng của mình.'],
          ['Tom', 'Is it near?', 'Gần à?'],
          ['Lan', 'Yes, it’s near, so I can walk there.', 'Ừ, gần nên mình có thể đi bộ.'],
          ['Tom', 'What about Hotel A? It’s cheaper.', 'Còn khách sạn A? Nó rẻ hơn.'],
          ['Lan', 'That’s why I almost chose it! But the only problem is the noise.', 'Đó là lý do mình suýt chọn nó! Nhưng vấn đề duy nhất là tiếng ồn.']
        ], G('Vì sao Lan không chọn khách sạn A?', 'Vì có tiếng ồn', ['Vì quá xa', 'Vì quá đắt'], 'Lan nói “the only problem is the noise”.')),
        PH(['becausecheap', 'soI', 'whydidyou', 'thatswhy', 'theonlyproblem']),
        Q('Bạn muốn nói lý do: “Tôi chọn nó vì nó rẻ nhất”. Câu nào đúng?', 'I chose it because it’s the cheapest.', [['I chose it so it’s the cheapest.', '“So” nêu kết quả, không nêu lý do.'], ['I chose it because the cheapest.', 'Sau because cần một mệnh đề đầy đủ (it’s the cheapest).']], 'Because + mệnh đề = lý do.'),
        F('It’s near my office, ___ I can walk there.', 'so', ['because', 'but'], '“So” nêu kết quả.'),
        Q('Nghe và chọn lý do chọn khách sạn B.', 'Đáng tiền nhất', ['Gần biển nhất', 'Rẻ nhất'], 'Lan nói “Because it’s the best value.”', { listen: 'Because it’s the best value.' }),
        OD('Sắp xếp thành cuộc hỏi lý do.', [['Tom', 'Why did you choose it?'], ['Lan', 'Because it’s near my office.'], ['Tom', 'Is it comfortable?'], ['Lan', 'Yes, it is.']], 'Hỏi vì sao → trả lời bằng because → hỏi thêm.'),
        O('Sắp xếp: “Vì sao bạn chọn cái này?”', 'Why did you choose this one?'),
        P('Viết 3 câu giải thích vì sao bạn chọn một thứ (nơi ở, quán ăn, phương tiện): dùng because và so.', [[/\bbecause\s+\w+/i, 'Dùng because + mệnh đề.'], [/\bso\s+(i|we|it|you|he|she|they)\b/i, 'Dùng so + kết quả: …, so I can walk there.']], 'I chose this cafe because it’s quiet. It’s near my house, so I can walk there.', 'Because = lý do, so = kết quả.', { minSentences: 2, uses: ['becausecheap', 'soI'] })
      ]),

    L('2.6.5', 'Quảng cáo ngắn và hội thoại chọn mua', 'Tôi có thể đọc quảng cáo ngắn và hỏi thêm để chọn đúng.', 'c26a',
      'Lan đọc hai quảng cáo máy tính xách tay rồi hỏi nhân viên bán hàng để hiểu rõ khác biệt trước khi chọn.',
      [
        I('onsale', 'The red laptop is on sale this week.', 'Chiếc laptop màu đỏ đang giảm giá tuần này.', 'i26_onsale', '“On sale” = đang giảm giá. “For sale” = đang bán.', { key: 'on sale', sit: 'Laptop đỏ đang giảm giá tuần này.' }),
        I('discount', 'You get a twenty percent discount.', 'Bạn được giảm hai mươi phần trăm.', 'i26_discount', '“Discount” = giảm giá. “Twenty percent” = 20%.', { key: 'discount' }),
        I('warranty', 'It comes with a two-year warranty.', 'Nó được bảo hành hai năm.', 'i26_warranty', '“Warranty” = bảo hành. “Come with” = kèm theo.', { key: 'warranty', sit: 'Bạn hỏi sản phẩm có kèm bảo hành không.' }),
        I('whatsthediff', 'What’s the difference between these two?', 'Hai chiếc này khác nhau điểm gì?', 'i26_whatsthediff', '“Difference between A and B” = khác biệt giữa A và B.', { key: 'difference', sit: 'Bạn muốn hỏi nhân viên điểm khác nhau của hai laptop.' }),
        I('illtakeit', 'I’ll take this one, please.', 'Cho tôi lấy chiếc này.', 'i26_illtakeit', '“I’ll take it” = tôi quyết định mua nó.', { key: 'take' })
      ],
      [
        D([
          ['Lan', 'Excuse me. What’s the difference between these two laptops?', 'Xin lỗi. Hai chiếc laptop này khác nhau điểm gì?'],
          ['Staff', 'The red one is cheaper and lighter. The black one has a better screen.', 'Chiếc đỏ rẻ hơn và nhẹ hơn. Chiếc đen có màn hình tốt hơn.'],
          ['Lan', 'Is either of them on sale?', 'Chiếc nào đang giảm giá không?'],
          ['Staff', 'The red one is on sale this week. You get a twenty percent discount.', 'Chiếc đỏ đang giảm giá tuần này. Bạn được giảm hai mươi phần trăm.'],
          ['Lan', 'Does it come with a warranty?', 'Nó có bảo hành không?'],
          ['Staff', 'Yes, a two-year warranty. Which one would you like?', 'Có, bảo hành hai năm. Bạn muốn lấy chiếc nào?'],
          ['Lan', 'I’ll take the red one, please.', 'Cho tôi chiếc đỏ.']
        ], G('Lan mua chiếc nào?', 'Chiếc đỏ', ['Chiếc đen', 'Cả hai'], 'Lan nói “I’ll take the red one, please.”')),
        PH(['onsale', 'discount', 'warranty', 'whatsthediff', 'illtakeit']),
        Q('Bạn muốn hỏi khác biệt giữa hai sản phẩm. Câu nào đúng?', 'What’s the difference between these two?', [['What’s the different between these two?', '“Difference” là danh từ; “different” là tính từ.'], ['What difference these two?', 'Thiếu “is”.']], 'Difference (danh từ) = sự khác biệt.'),
        F('You get a twenty percent ___.', 'discount', ['difference', 'warranty'], '“Discount” = giảm giá.'),
        Q('Nghe và chọn thời hạn bảo hành.', 'Hai năm', ['Hai tháng', 'Một năm'], 'Nhân viên nói “a two-year warranty”.', { listen: 'Yes, a two-year warranty.' }),
        M([['Giảm giá', 'on sale'], ['Bảo hành', 'warranty'], ['Giảm 20%', 'twenty percent discount'], ['Tôi sẽ lấy cái này', 'I’ll take it']], 'Nối cụm mua sắm với nghĩa.'),
        OD('Sắp xếp thành cuộc chọn mua.', [['Lan', 'What’s the difference between these two?'], ['Staff', 'The red one is cheaper.'], ['Lan', 'Does it come with a warranty?'], ['Staff', 'Yes, two years.']], 'Hỏi khác biệt → nghe → hỏi bảo hành.'),
        O('Sắp xếp: “Cho tôi lấy chiếc này.”', 'I’ll take this one, please.'),
        P('Viết 3 câu ở cửa hàng: hỏi khác biệt giữa hai sản phẩm, hỏi giảm giá hoặc bảo hành, và quyết định mua.', [[/\bdifference\b|\bwhich is (better|cheaper)\b/i, 'Hỏi khác biệt: What’s the difference between…?'], [/\b(discount|on sale|warranty|guarantee)\b/i, 'Hỏi giảm giá/bảo hành: Is it on sale? Does it come with a warranty?'], [/\bi['’]?ll take\b|\bi['’]?d like (this|the)\b/i, 'Quyết định: I’ll take this one.']], 'What’s the difference between these two? Does it come with a warranty? I’ll take this one, please.', 'Hỏi rõ trước khi quyết định.', { minSentences: 3, uses: ['whatsthediff', 'illtakeit'] })
      ])
  ],
  task: T({
    title: 'So sánh hai lựa chọn và giải thích quyết định',
    goal: 'So sánh hai khách sạn, hỏi thêm thông tin và giải thích vì sao chọn một cái.',
    scene: 'c26b',
    profile: ['Khách sạn A: 40 đô/đêm, xa ga, ồn', 'Khách sạn B: 55 đô/đêm, gần ga, yên tĩnh, có bữa sáng', 'Bạn chọn: khách sạn B', 'Lý do: gần ga, yên tĩnh, có bữa sáng'],
    setup: 'Tom giúp bạn chọn. Hãy so sánh và giải thích theo thẻ thông tin.',
    turns: [
      { npc: 'So, which hotel is cheaper?', vi: 'Tom hỏi khách sạn nào rẻ hơn.', opts: [ok('Hotel A is cheaper than Hotel B. It’s forty dollars a night.', 'So sánh đúng với thông tin trên thẻ.'), bad('Hotel B is cheaper than Hotel A.', 'Thẻ ghi B đắt hơn A.'), mid('A cheap.', 'Hiểu được nhưng không đúng cấu trúc so sánh.')] },
      { npc: 'And which one is closer to the station?', vi: 'Tom hỏi khách sạn nào gần ga hơn.', opts: [ok('Hotel B is closer to the station.', 'Đúng thông tin.'), bad('Hotel A is closer to the station.', 'Thẻ ghi A xa ga.'), mid('B close.', 'Hiểu được nhưng thiếu cấu trúc.')] },
      { npc: 'So why did you choose Hotel B?', vi: 'Tom hỏi lý do chọn B.', opts: [ok('Because it’s quieter and closer to the station, and breakfast is included.', 'Lý do rõ ràng, đúng thẻ.'), mid('Because good.', 'Cần giải thích cụ thể hơn.'), bad('Because it’s the cheapest.', 'Thẻ ghi B không rẻ nhất.')] },
      { npc: 'But it’s more expensive. Is it too expensive?', vi: 'Tom băn khoăn về giá.', opts: [ok('It’s fifteen dollars more, but it’s the best value for me.', 'Chấp nhận giá và nêu giá trị.'), mid('No.', 'Nên giải thích thêm.'), bad('Yes, so I’ll choose Hotel A.', 'Mâu thuẫn với quyết định chọn B.')] },
      { npc: 'OK, that makes sense. Let’s book it!', vi: 'Tom đồng ý.', opts: [ok('Great. I’ll book Hotel B now. Thanks for your help!', 'Chốt quyết định và cảm ơn.'), mid('OK.', 'Ổn nhưng nên cảm ơn.'), bad('I didn’t choose B.', 'Không đúng với quyết định.')] }
    ],
    produce: P('Viết 4–5 câu so sánh hai lựa chọn (khách sạn, quán ăn hoặc phương tiện) và giải thích bạn chọn cái nào, vì sao.',
      [[/\b\w+er\s+than\b|\bmore\s+\w+\s+than\b/i, 'So sánh hơn: cheaper than / more expensive than.'], [/\bthe\s+\w+est\b|\bthe most\s+\w+\b|\bthe best\b/i, 'Thêm so sánh nhất: the best / the cheapest.'], [/\bbecause\b|\bso\s+(i|we)\b/i, 'Giải thích: because / so.']],
      'Hotel A is cheaper than Hotel B, but it’s too far from the station. Hotel B is quieter than Hotel A. It’s also the closest to the station. I chose Hotel B because it’s the best value for me.', 'So sánh → nêu cái bất lợi → chọn và giải thích.', { minSentences: 4 }),
    can: ['Tôi so sánh được hai thứ bằng so sánh hơn.', 'Tôi nói được lựa chọn tốt nhất, rẻ nhất, gần nhất.', 'Tôi dùng được too và enough.', 'Tôi giải thích lựa chọn bằng because và so.', 'Tôi hỏi thêm khi chọn mua một sản phẩm.']
  })
};

CONTENT['2.7'] = {
  story: 'Một tuần nhiều chuyện xảy ra với Lan: mất chìa khóa, đặt nhầm vé, nhận nhầm hàng. Cô cần mô tả sự cố, hỏi thông tin và thống nhất cách xử lý, vẫn giữ giọng lịch sự.',
  lessons: [
    L('2.7.1', 'Mô tả đồ bị mất', 'Tôi có thể báo mất đồ và mô tả món đồ.', 'c27a',
      'Lan để quên túi ở quán cà phê. Cô gọi điện cho quán và mô tả chiếc túi để họ tìm.',
      [
        I('ivelost', 'I’ve lost my bag.', 'Tôi bị mất túi.', 'i27_ivelost', 'Hiện tại hoàn thành: have + V3. Nhấn vào kết quả hiện giờ: túi không còn ở tôi.', { key: 'lost', sit: 'Bạn muốn báo mất túi.' }),
        I('ileftit', 'I think I left it in your cafe this morning.', 'Tôi nghĩ tôi đã để quên nó ở quán bạn sáng nay.', 'i27_ileftit', '“Leave” → “left”. “Left it in…” = để quên ở…', { key: 'left', sit: 'Bạn nghĩ mình để quên túi ở quán sáng nay.' }),
        I('describe', 'It’s a small brown leather bag.', 'Đó là một chiếc túi da nhỏ màu nâu.', 'i27_describe', 'Thứ tự mô tả: kích thước → màu → chất liệu → danh từ.', { key: 'brown leather' }),
        I('inside', 'There’s a blue notebook and my keys inside.', 'Bên trong có một cuốn sổ xanh và chìa khóa của tôi.', 'i27_inside', '“Inside” = bên trong.', { key: 'inside' }),
        I('couldyoucheck', 'Could you check if it’s there, please?', 'Bạn kiểm tra giúp xem có ở đó không được không?', 'i27_couldyoucheck', '“Could you check if…?” là cách nhờ lịch sự.', { key: 'check', sit: 'Bạn nhờ quán kiểm tra xem túi có ở đó không.' })
      ],
      [
        D([
          ['Lan', 'Hello. I think I left my bag in your cafe this morning.', 'Xin chào. Tôi nghĩ tôi để quên túi ở quán bạn sáng nay.'],
          ['Staff', 'What does it look like?', 'Nó trông thế nào ạ?'],
          ['Lan', 'It’s a small brown leather bag. There’s a blue notebook and my keys inside.', 'Đó là một chiếc túi da nhỏ màu nâu. Bên trong có một cuốn sổ xanh và chìa khóa của tôi.'],
          ['Staff', 'Let me check. Please hold on.', 'Để tôi kiểm tra. Bạn chờ giúp.'],
          ['Staff', 'Yes, we have it. It was under table five.', 'Vâng, chúng tôi có nó. Nó ở dưới bàn số năm.'],
          ['Lan', 'Oh, thank goodness! I’ll come and get it in ten minutes.', 'Ôi, may quá! Mười phút nữa tôi đến lấy.']
        ], G('Túi của Lan được tìm thấy ở đâu?', 'Dưới bàn số năm', ['Ở quầy', 'Ở nhà vệ sinh'], 'Nhân viên nói “under table five”.')),
        PH(['ivelost', 'ileftit', 'describe', 'inside', 'couldyoucheck']),
        Q('Bạn bị mất túi. Câu nào đúng?', 'I’ve lost my bag.', [['I lost my bag now.', 'Đã xảy ra, nhưng đang nói về kết quả hiện giờ nên dùng “I’ve lost”.'], ['I’m lose my bag.', 'Sai dạng động từ.']], 'Have + lost (V3) = đã mất (hiện giờ vẫn mất).'),
        F('It’s a small ___ leather bag. (màu nâu)', 'brown', ['browned', 'brownly'], 'Thứ tự: kích thước → màu → chất liệu.'),
        Q('Nghe và chọn: bên trong túi có gì?', 'Sổ xanh và chìa khóa', ['Ví và điện thoại', 'Sách và ô'], 'Lan nói “a blue notebook and my keys”.', { listen: 'There’s a blue notebook and my keys inside.' }),
        OD('Sắp xếp thành cuộc báo mất đồ.', [['Lan', 'I think I left my bag in your cafe.'], ['Staff', 'What does it look like?'], ['Lan', 'It’s small and brown.'], ['Staff', 'Let me check.']], 'Báo mất → được hỏi mô tả → trả lời → được kiểm tra.'),
        O('Sắp xếp: “Bạn kiểm tra giúp xem có ở đó không được không?”', 'Could you check if it’s there, please?'),
        P('Viết 3 câu báo mất một món đồ: nói bạn mất gì, để quên ở đâu và mô tả món đồ.', [[/\b(i['’]?ve lost|i lost|i left|i think i left)\b/i, 'Báo mất: I’ve lost… / I left… in…'], [/\b(in|at|on)\s+(the|your|a)\s+\w+/i, 'Nói ở đâu: in your cafe / on the bus.'], [/\b(small|large|big|black|brown|blue|red|green|white|leather|old|new)\b/i, 'Mô tả: a small black bag…']], 'I’ve lost my phone. I think I left it on the bus. It’s a small black phone with a red case.', 'Mất gì → ở đâu → trông thế nào.', { minSentences: 3, uses: ['ivelost', 'describe'] })
      ]),

    L('2.7.2', 'Báo sự cố và nêu yêu cầu', 'Tôi có thể báo một sự cố và nói điều tôi mong muốn được xử lý.', 'c27b',
      'Lan đặt tai nghe online nhưng nhận được loại khác. Cô gọi hỗ trợ khách hàng, nêu vấn đề rõ ràng và nói rõ mình muốn gì.',
      [
        I('thereseems', 'There seems to be a problem with my order.', 'Có vẻ có vấn đề với đơn hàng của tôi.', 'i27_thereseems', '“There seems to be a problem” = mở đầu lịch sự khi báo sự cố.', { key: 'seems', sit: 'Bạn muốn báo có vấn đề với đơn hàng.' }),
        I('wrongitem', 'I ordered black headphones, but I received white ones.', 'Tôi đặt tai nghe màu đen nhưng nhận được màu trắng.', 'i27_wrongitem', '“Ordered … but received …” nêu rõ sự khác biệt.', { key: 'received', sit: 'Bạn đặt màu đen nhưng nhận màu trắng.' }),
        I('ordernumber', 'My order number is 4821.', 'Mã đơn hàng của tôi là 4821.', 'i27_ordernumber', 'Đọc số từng chữ: four eight two one.', { key: 'order number' }),
        I('wouldliketo', 'I’d like to exchange them, please.', 'Tôi muốn đổi chúng.', 'i27_wouldliketo', '“Exchange” = đổi. “Refund” = hoàn tiền.', { key: 'exchange', sit: 'Bạn muốn đổi hàng.' }),
        I('howlongwill', 'How long will that take?', 'Việc đó sẽ mất bao lâu?', 'i27_howlongwill', 'Hỏi thời gian xử lý.', { key: 'take' })
      ],
      [
        D([
          ['Lan', 'Hello. There seems to be a problem with my order.', 'Xin chào. Có vẻ có vấn đề với đơn hàng của tôi.'],
          ['Support', 'I’m sorry to hear that. Can I have your order number?', 'Tôi rất tiếc. Cho tôi xin mã đơn hàng.'],
          ['Lan', 'It’s 4821. I ordered black headphones, but I received white ones.', 'Là 4821. Tôi đặt tai nghe màu đen nhưng nhận màu trắng.'],
          ['Support', 'I see. Would you like a refund or an exchange?', 'Tôi hiểu. Bạn muốn hoàn tiền hay đổi hàng?'],
          ['Lan', 'I’d like to exchange them, please. How long will that take?', 'Tôi muốn đổi hàng. Việc đó sẽ mất bao lâu?'],
          ['Support', 'About three working days.', 'Khoảng ba ngày làm việc.']
        ], G('Lan chọn cách xử lý nào?', 'Đổi hàng', ['Hoàn tiền', 'Hủy đơn'], 'Lan nói “I’d like to exchange them”.')),
        PH(['thereseems', 'wrongitem', 'ordernumber', 'wouldliketo', 'howlongwill']),
        Q('Bạn muốn báo có vấn đề với đơn hàng lịch sự. Câu nào hợp nhất?', 'There seems to be a problem with my order.', [['You sent me the wrong thing!', 'Câu này nghe như trách móc.'], ['My order bad.', 'Thiếu động từ và không rõ ràng.']], 'Nêu sự việc, không đổ lỗi.'),
        F('I’d like to ___ them, please. (đổi)', 'exchange', ['change to', 'exchanging'], '“Exchange” = đổi hàng.'),
        Q('Nghe và chọn thời gian xử lý.', 'Khoảng ba ngày làm việc', ['Khoảng ba giờ', 'Khoảng ba tuần'], 'Nhân viên nói “About three working days.”', { listen: 'About three working days.' }),
        M([['Đổi hàng', 'exchange'], ['Hoàn tiền', 'refund'], ['Mã đơn hàng', 'order number'], ['Đã nhận', 'received']], 'Nối từ với nghĩa.'),
        OD('Sắp xếp thành cuộc báo sự cố.', [['Lan', 'There seems to be a problem with my order.'], ['Support', 'Can I have your order number?'], ['Lan', 'It’s 4821.'], ['Support', 'Thank you.']], 'Báo vấn đề → được hỏi mã → trả lời.'),
        O('Sắp xếp: “Tôi muốn đổi chúng.”', 'I’d like to exchange them, please.'),
        P('Viết 3 câu báo sự cố đơn hàng: nói có vấn đề, nêu đặt gì và nhận được gì, và nói bạn muốn đổi hay hoàn tiền.', [[/\b(there seems|there['’]?s a problem|i['’]?m calling about|problem with)\b/i, 'Mở đầu: There seems to be a problem…'], [/\b(ordered|received|got|sent)\b/i, 'Nêu sự việc: I ordered… but I received…'], [/\b(exchange|refund|replace|replacement|money back)\b/i, 'Nêu yêu cầu: I’d like a refund / an exchange.']], 'There seems to be a problem with my order. I ordered a black shirt, but I received a white one. I’d like to exchange it, please.', 'Vấn đề → sự việc → yêu cầu.', { minSentences: 3, uses: ['thereseems', 'wouldliketo'] })
      ]),

    L('2.7.3', 'Trễ hẹn và xin lỗi', 'Tôi có thể báo mình đến muộn, xin lỗi và đề nghị phương án.', 'c27a',
      'Lan sắp trễ cuộc hẹn với Anna vì kẹt xe. Cô nhắn tin báo, xin lỗi và đề nghị đổi giờ hoặc chia việc.',
      [
        I('running', 'I’m running late.', 'Mình đang bị trễ.', 'i27_running', '“Running late” = đang bị trễ (cách nói tự nhiên).', { key: 'late', sit: 'Bạn đang bị trễ cuộc hẹn.' }),
        I('stuckintraffic', 'I’m stuck in traffic.', 'Mình đang bị kẹt xe.', 'i27_stuckintraffic', '“Stuck in traffic” = kẹt xe.', { key: 'stuck' }),
        I('shouldbethere', 'I should be there in about fifteen minutes.', 'Mình sẽ đến đó trong khoảng mười lăm phút.', 'i27_shouldbethere', '“Should be there” = dự kiến sẽ đến.', { key: 'should be' }),
        I('sorryforwaiting', 'Sorry to keep you waiting.', 'Xin lỗi vì để bạn chờ.', 'i27_sorryforwaiting', 'Xin lỗi khi bạn đã đến muộn.', { key: 'waiting', sit: 'Bạn đến muộn và muốn xin lỗi vì để bạn chờ.' }),
        I('shallwe', 'Shall we start without me?', 'Mọi người bắt đầu mà không cần mình được không?', 'i27_shallwe', 'Đề nghị phương án thực tế để không làm chậm người khác.', { key: 'without' })
      ],
      [
        D([
          ['Lan', 'Hi Anna, I’m running late. I’m stuck in traffic.', 'Chào Anna, mình đang trễ. Mình bị kẹt xe.'],
          ['Anna', 'Oh no. How late will you be?', 'Ôi không. Bạn sẽ trễ bao lâu?'],
          ['Lan', 'I should be there in about fifteen minutes.', 'Mình sẽ đến trong khoảng mười lăm phút.'],
          ['Anna', 'OK. The meeting starts at ten.', 'Được. Cuộc họp bắt đầu lúc mười giờ.'],
          ['Lan', 'Shall we start without me? I’ll join as soon as I can.', 'Mọi người bắt đầu mà không cần mình được không? Mình sẽ vào ngay khi có thể.'],
          ['Anna', 'Sure. See you soon.', 'Được. Hẹn gặp sớm.']
        ], G('Lan sẽ đến trong bao lâu?', 'Khoảng 15 phút', ['Khoảng 5 phút', 'Khoảng 1 giờ'], 'Lan nói “in about fifteen minutes”.')),
        PH(['running', 'stuckintraffic', 'shouldbethere', 'sorryforwaiting', 'shallwe']),
        Q('Bạn bị kẹt xe và đang trễ. Câu nào đúng?', 'I’m running late. I’m stuck in traffic.', [['I’m late running. I’m traffic.', 'Sai trật tự và cụm cố định.'], ['I run late. I’m traffic stuck.', 'Cụm cố định là “running late” và “stuck in traffic”.']], 'Running late; stuck in traffic.'),
        F('Sorry to keep you ___.', 'waiting', ['wait', 'waited'], '“Keep someone waiting” = để ai phải chờ.'),
        Q('Nghe và chọn đề nghị của Lan.', 'Bắt đầu mà không có Lan', ['Hoãn cuộc họp', 'Hủy cuộc họp'], 'Lan nói “Shall we start without me?”', { listen: 'Shall we start without me? I’ll join as soon as I can.' }),
        OD('Sắp xếp thành tin nhắn báo trễ.', [['Lan', 'I’m running late.'], ['Lan', 'I’m stuck in traffic.'], ['Lan', 'I should be there in fifteen minutes.'], ['Lan', 'Sorry to keep you waiting.']], 'Báo trễ → lý do → thời gian → xin lỗi.'),
        O('Sắp xếp: “Mình đang bị kẹt xe.”', 'I’m stuck in traffic.'),
        S(['I’m running late.', 'I should be there in about fifteen minutes.', 'Sorry to keep you waiting.']),
        P('Viết tin nhắn 3 câu báo bạn sẽ đến muộn: nói bạn trễ, lý do và bạn sẽ đến lúc nào.', [[/\b(running late|i['’]?ll be late|i['’]?m late)\b/i, 'Báo trễ: I’m running late.'], [/\b(stuck|traffic|bus|train|delayed|because)\b/i, 'Nêu lý do: I’m stuck in traffic.'], [/\b(in (about )?\w+ minutes|should be there|at \d|by \d)\b/i, 'Nói giờ đến: I should be there in fifteen minutes.']], 'I’m running late. I’m stuck in traffic. I should be there in about fifteen minutes.', 'Báo trễ – lý do – giờ đến.', { minSentences: 3, uses: ['running', 'shouldbethere'] })
      ]),

    L('2.7.4', 'Hỏi để hiểu rõ thông tin', 'Tôi có thể hỏi lại để chắc mình hiểu đúng thông tin quan trọng.', 'c27b',
      'Lan nhận hướng dẫn ở quầy dịch vụ nhưng nhiều thông tin quá. Cô hỏi lại từng điểm để chắc không hiểu sai.',
      [
        I('doyoumean', 'Do you mean the second floor?', 'Ý bạn là tầng hai à?', 'i27_doyoumean', '“Do you mean…?” là cách kiểm tra mình hiểu đúng ý.', { key: 'mean', sit: 'Bạn muốn xác nhận lại là tầng hai.' }),
        I('couldyouspell', 'Could you spell that, please?', 'Bạn đánh vần giúp được không?', 'i27_couldyouspell', 'Hữu ích với tên và địa chỉ email.', { key: 'spell' }),
        I('justto', 'Just to check, the office opens at nine?', 'Chỉ để chắc, văn phòng mở lúc chín giờ phải không?', 'i27_justto', '“Just to check” = chỉ để kiểm tra lại.', { key: 'just to check', sit: 'Bạn muốn kiểm tra lại giờ mở cửa.' }),
        I('anythingelseneed', 'Is there anything else I need to bring?', 'Tôi còn cần mang gì nữa không?', 'i27_anythingelseneed', 'Câu hỏi hữu ích để tránh thiếu giấy tờ.', { key: 'anything else' }),
        I('whatdoesmean', 'What does “deposit” mean?', '“Deposit” nghĩa là gì?', 'i27_whatdoesmean', 'Hỏi nghĩa từ chưa biết. Rất bình thường và lịch sự.', { key: 'mean', sit: 'Bạn không hiểu nghĩa từ “deposit”.' })
      ],
      [
        D([
          ['Lan', 'Hello. I’d like to rent a bike for the weekend.', 'Xin chào. Tôi muốn thuê một chiếc xe đạp cuối tuần.'],
          ['Staff', 'Sure. You need to pay a deposit and bring your ID.', 'Vâng. Bạn cần đặt cọc và mang theo giấy tờ tùy thân.'],
          ['Lan', 'Sorry, what does “deposit” mean?', 'Xin lỗi, “deposit” nghĩa là gì?'],
          ['Staff', 'It’s money you pay first. We give it back when you return the bike.', 'Là tiền bạn trả trước. Chúng tôi trả lại khi bạn trả xe.'],
          ['Lan', 'I see. Just to check, the shop opens at nine?', 'Mình hiểu. Chỉ để chắc, cửa hàng mở lúc chín giờ phải không?'],
          ['Staff', 'That’s right. Is there anything else you need to know?', 'Đúng rồi. Bạn còn cần biết gì nữa không?']
        ], G('“Deposit” là gì?', 'Tiền trả trước và sẽ được trả lại', ['Tiền phạt', 'Tiền thuê thêm'], 'Nhân viên nói “money you pay first… give it back”.')),
        PH(['doyoumean', 'couldyouspell', 'justto', 'anythingelseneed', 'whatdoesmean']),
        Q('Bạn không hiểu nghĩa từ “deposit”. Câu nào đúng?', 'What does “deposit” mean?', [['What is mean deposit?', 'Thiếu trợ động từ “does”.'], ['What “deposit” means?', 'Sai trật tự trong câu hỏi.']], 'What does X mean?'),
        F('Just to ___, the shop opens at nine?', 'check', ['said', 'asking'], '“Just to check” = chỉ để chắc.'),
        Q('Nghe và chọn: cửa hàng mở lúc mấy giờ?', '9 giờ', ['7 giờ', '11 giờ'], 'Lan hỏi “opens at nine?” và nhân viên xác nhận.', { listen: 'Just to check, the shop opens at nine?' }),
        OD('Sắp xếp thành cuộc hỏi lại để chắc hiểu.', [['Staff', 'You need to bring your ID.'], ['Lan', 'Sorry, do you mean my passport?'], ['Staff', 'Yes, or an ID card.'], ['Lan', 'I see, thanks.']], 'Nghe → hỏi lại → xác nhận.'),
        O('Sắp xếp: “Bạn đánh vần giúp được không?”', 'Could you spell that, please?'),
        P('Viết 3 câu để hỏi lại khi chưa chắc: hỏi nghĩa một từ, kiểm tra lại một thông tin và hỏi còn cần mang gì.', [[/\bwhat does\s+.*\s+mean\b/i, 'Hỏi nghĩa: What does “…” mean?'], [/\b(just to check|do you mean|so (the|it|that))\b/i, 'Kiểm tra: Just to check, …?'], [/\banything else\b|\bwhat else\b/i, 'Hỏi thêm: Is there anything else I need to bring?']], 'What does “deposit” mean? Just to check, the shop opens at nine? Is there anything else I need to bring?', 'Hỏi lại là cách chắc chắn nhất để không hiểu sai.', { minSentences: 3, uses: ['whatdoesmean', 'justto'] })
      ]),

    L('2.7.5', 'Thống nhất cách giải quyết', 'Tôi có thể thương lượng và chốt cách giải quyết một sự cố.', 'c27a',
      'Khách sạn xếp nhầm phòng và phòng mới hơi ồn. Lan và lễ tân cùng tìm cách giải quyết vừa ý cả hai.',
      [
        I('wouldbepossible', 'Would it be possible to move to a quieter room?', 'Có thể chuyển sang phòng yên tĩnh hơn không?', 'i27_wouldbepossible', '“Would it be possible to…?” rất lịch sự khi nhờ vả.', { key: 'possible', sit: 'Bạn muốn xin chuyển sang phòng yên tĩnh hơn.' }),
        I('whatcanyou', 'What can you do about it?', 'Bạn có thể làm gì về việc này?', 'i27_whatcanyou', 'Hỏi cách giải quyết mà không gay gắt.', { key: 'do about' }),
        I('offer', 'I can offer you a different room on the fourth floor.', 'Tôi có thể đưa bạn một phòng khác ở tầng bốn.', 'i27_offer', '“I can offer you…” = đề nghị giải pháp.', { key: 'offer' }),
        I('thatworks', 'That works for me.', 'Vậy là ổn với mình.', 'i27_thatworks', 'Cách đồng ý với giải pháp. “Works for me” = phù hợp với tôi.', { key: 'works', sit: 'Bạn đồng ý với giải pháp.' }),
        I('followup', 'Could you confirm that by email, please?', 'Bạn xác nhận việc đó qua email được không?', 'i27_followup', 'Nhờ văn bản xác nhận để tránh quên.', { key: 'confirm', sit: 'Bạn muốn nhờ xác nhận lại bằng email.' })
      ],
      [
        D([
          ['Lan', 'Excuse me. The room is too noisy. Would it be possible to move to a quieter room?', 'Xin lỗi. Phòng này quá ồn. Có thể chuyển sang phòng yên tĩnh hơn không?'],
          ['Staff', 'I’m sorry about that. Let me check.', 'Tôi xin lỗi. Để tôi kiểm tra.'],
          ['Staff', 'I can offer you a different room on the fourth floor. It’s at the back.', 'Tôi có thể đưa bạn phòng khác ở tầng bốn, phía sau.'],
          ['Lan', 'Is there an extra charge?', 'Có phụ phí không?'],
          ['Staff', 'No, there isn’t. We apologise for the problem.', 'Không có. Chúng tôi xin lỗi vì sự cố.'],
          ['Lan', 'That works for me. Could you confirm that by email, please?', 'Vậy là ổn. Bạn xác nhận qua email được không?']
        ], G('Giải pháp khách sạn đưa ra là gì?', 'Đổi sang phòng ở tầng bốn, phía sau, không phụ phí', ['Hoàn tiền toàn bộ', 'Giảm giá 50%'], 'Nhân viên đề nghị phòng khác ở tầng bốn, không có phụ phí.')),
        PH(['wouldbepossible', 'whatcanyou', 'offer', 'thatworks', 'followup']),
        Q('Phòng quá ồn. Cách nhờ nào lịch sự nhất?', 'Would it be possible to move to a quieter room?', [['Change my room now.', 'Mệnh lệnh, nghe thiếu lịch sự.'], ['This room is terrible.', 'Phàn nàn nhưng không nêu mong muốn.']], 'Would it be possible to…?'),
        F('I can ___ you a different room.', 'offer', ['say', 'make'], '“Offer someone something” = đề nghị.'),
        Q('Nghe và chọn tầng của phòng mới.', 'Tầng 4', ['Tầng 14', 'Tầng 40'], 'Nhân viên nói “on the fourth floor”.', { listen: 'I can offer you a different room on the fourth floor.' }),
        OD('Sắp xếp thành cuộc thống nhất giải pháp.', [['Lan', 'The room is too noisy.'], ['Staff', 'I can offer you a different room.'], ['Lan', 'Is there an extra charge?'], ['Staff', 'No, there isn’t.']], 'Nêu vấn đề → được đề nghị → hỏi phí → trả lời.'),
        O('Sắp xếp: “Vậy là ổn với mình.”', 'That works for me.'),
        S(['Would it be possible to move to a quieter room?', 'That works for me.', 'Could you confirm that by email, please?']),
        P('Viết 3 câu: nêu một vấn đề ở nơi bạn ở, nhờ một giải pháp lịch sự và nói bạn đồng ý với giải pháp được đề nghị.', [[/\b(too noisy|too (hot|cold|small|dirty|dark)|doesn['’]?t work|broken|there['’]?s a problem)\b/i, 'Nêu vấn đề: The room is too noisy.'], [/\b(would it be possible|could (you|we)|can (you|we))\b/i, 'Nhờ lịch sự: Would it be possible to…?'], [/\b(that works|that['’]?s fine|that['’]?s ok|sounds good|thank)\b/i, 'Đồng ý: That works for me.']], 'The room is too noisy. Would it be possible to change to another room? That works for me, thank you.', 'Vấn đề → đề nghị lịch sự → đồng ý.', { minSentences: 3, uses: ['wouldbepossible', 'thatworks'] })
      ])
  ],
  task: T({
    title: 'Mô tả sự cố và thống nhất cách giải quyết',
    goal: 'Báo sự cố, hỏi thông tin cần thiết và thống nhất giải pháp lịch sự.',
    scene: 'c27b',
    profile: ['Sự cố: để quên túi nâu nhỏ ở quán cà phê hôm qua', 'Bên trong: sổ xanh, chìa khóa', 'Muốn: lấy lại túi', 'Số điện thoại để liên lạc: (giả lập)', 'Có thể đến lấy: sau 5 giờ chiều'],
    setup: 'Bạn gọi điện cho quán cà phê. Hãy báo mất túi, mô tả và thống nhất cách nhận lại.',
    turns: [
      { npc: 'Hello, Blue Cafe. How can I help you?', vi: 'Nhân viên quán nghe máy.', opts: [ok('Hello. I think I left my bag in your cafe yesterday.', 'Báo rõ chuyện gì và ở đâu.'), mid('Bag. Yesterday.', 'Hiểu được nhưng quá cộc.'), bad('You took my bag!', 'Câu này đổ lỗi, không giúp bạn lấy lại túi.')] },
      { npc: 'What does it look like?', vi: 'Nhân viên hỏi túi trông thế nào.', opts: [ok('It’s a small brown bag. There’s a blue notebook and my keys inside.', 'Mô tả rõ, khớp thẻ.'), bad('It’s a big black bag with a laptop inside.', 'Thẻ ghi túi nhỏ màu nâu.'), mid('Brown.', 'Cần mô tả thêm để nhân viên tìm.')] },
      { npc: 'Let me check... Yes, we have it.', vi: 'Nhân viên tìm thấy túi.', opts: [ok('Oh, thank goodness! Could I come and get it today?', 'Phản ứng tự nhiên và hỏi bước tiếp theo.'), mid('Good.', 'Nên hỏi bước tiếp theo.'), bad('Send it to my house now.', 'Câu mệnh lệnh, nên nhờ lịch sự hơn.')] },
      { npc: 'Yes, we close at eight. What time can you come?', vi: 'Nhân viên hỏi giờ bạn đến.', opts: [ok('I can come after five o’clock. Is that OK?', 'Nêu giờ và kiểm tra lại.'), bad('I can come at ten at night.', 'Quán đóng cửa lúc 8 giờ tối.'), mid('Five.', 'Nên nói trọn câu.')] },
      { npc: 'That’s fine. Just ask for me at the counter.', vi: 'Nhân viên đồng ý.', opts: [ok('Great, thank you very much for your help!', 'Cảm ơn lịch sự, kết thúc rõ ràng.'), mid('OK.', 'Ổn nhưng nên cảm ơn.'), bad('Don’t lose it.', 'Câu này không phù hợp.')] }
    ],
    produce: P('Viết tin nhắn 4 câu cho quán cà phê: nói bạn để quên túi, mô tả túi, nhờ họ giữ giúp và cảm ơn.',
      [[/\b(i (think )?(left|lost)|i['’]?ve (left|lost))\b/i, 'Nêu việc: I think I left my bag in your cafe.'], [/\b(small|brown|blue|black|leather|inside)\b/i, 'Mô tả túi: It’s a small brown bag.'], [/\b(could you|can you|would you|please)\b/i, 'Nhờ giúp: Could you keep it for me, please?'], [/\b(thanks|thank you)\b/i, 'Cảm ơn: Thank you for your help.']],
      'I think I left my bag in your cafe yesterday. It’s a small brown bag with a blue notebook inside. Could you keep it for me, please? Thank you for your help.', 'Sự việc → mô tả → nhờ giúp → cảm ơn.', { minSentences: 4 }),
    can: ['Tôi báo mất đồ và mô tả món đồ được.', 'Tôi báo sự cố đơn hàng và nói rõ yêu cầu.', 'Tôi báo đến muộn, xin lỗi và đề nghị phương án.', 'Tôi hỏi lại để hiểu đúng thông tin quan trọng.', 'Tôi thương lượng và chốt được cách giải quyết.']
  })
};
