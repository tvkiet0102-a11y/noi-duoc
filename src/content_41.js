/* B2: 4.1 Thảo luận và phản biện · 4.2 Họp và thương lượng · 4.3 Giải thích quy trình và vấn đề */
CONTENT['4.1'] = {
  story: 'Hội đồng thanh niên của thành phố thảo luận một đề xuất gây tranh cãi: hạn chế ô tô ở khu trung tâm. Lan là một trong những người phát biểu và muốn lập luận chặt chẽ mà không làm gián đoạn người khác.',
  lessons: [
    L('4.1.1', 'Xây dựng một lập luận', 'Tôi có thể nêu quan điểm, lý do và bằng chứng theo trình tự rõ ràng.', 'c41a',
      'Lan phát biểu đầu tiên. Cô không chỉ nói “tôi nghĩ”, mà xây dựng lập luận gồm ba phần: quan điểm, lý do, bằng chứng.',
      [
        I('myposition', 'My position is that restricting cars in the centre would benefit everyone.', 'Quan điểm của tôi là hạn chế ô tô ở trung tâm sẽ có lợi cho tất cả mọi người.', 'i41_myposition', '“My position is that…” nêu quan điểm rõ ràng.', { key: 'position', sit: 'Bạn nêu quan điểm của mình đầu bài phát biểu.' }),
        I('mainreason', 'The main reason is that air quality has fallen sharply in recent years.', 'Lý do chính là chất lượng không khí đã giảm mạnh những năm gần đây.', 'i41_mainreason', '“The main reason is that…” dẫn lý do.', { key: 'main reason' }),
        I('evidence', 'This is supported by data from the city’s monitoring stations.', 'Điều này được hỗ trợ bởi dữ liệu từ các trạm quan trắc của thành phố.', 'i41_evidence', '“Be supported by + bằng chứng”.', { key: 'supported', sit: 'Bạn nói lập luận được hỗ trợ bởi dữ liệu.' }),
        I('furthermore', 'Furthermore, similar measures have worked in other cities.', 'Hơn nữa, các biện pháp tương tự đã có hiệu quả ở thành phố khác.', 'i41_furthermore', '“Furthermore/moreover” thêm một lý do.', { key: 'Furthermore' }),
        I('whichmeans', 'Which means that fewer people would suffer from breathing problems.', 'Điều đó có nghĩa là ít người bị các vấn đề hô hấp hơn.', 'i41_whichmeans', 'Nối hệ quả vào lập luận.', { key: 'suffer' }),
        I('forthesereasons', 'For these reasons, I believe the proposal deserves our support.', 'Vì những lý do này, tôi tin đề xuất đáng được ủng hộ.', 'i41_forthesereasons', 'Kết lập luận bằng nhắc lại quan điểm.', { key: 'For these reasons', sit: 'Bạn kết lập luận bằng cách nhắc lại quan điểm.' })
      ],
      [
        D([
          ['Chair', 'Lan, would you like to start?', 'Lan, bạn muốn bắt đầu không?'],
          ['Lan', 'Thank you. My position is that restricting cars in the centre would benefit everyone.', 'Cảm ơn. Quan điểm của tôi là hạn chế ô tô ở trung tâm sẽ có lợi cho tất cả.'],
          ['Lan', 'The main reason is that air quality has fallen sharply in recent years. This is supported by data from the city’s monitoring stations.', 'Lý do chính là chất lượng không khí đã giảm mạnh những năm gần đây. Điều này được hỗ trợ bởi dữ liệu từ các trạm quan trắc của thành phố.'],
          ['Lan', 'Furthermore, similar measures have worked in other cities, which means that fewer people would suffer from breathing problems.', 'Hơn nữa, các biện pháp tương tự đã hiệu quả ở thành phố khác, nghĩa là ít người bị vấn đề hô hấp hơn.'],
          ['Lan', 'For these reasons, I believe the proposal deserves our support.', 'Vì những lý do này, tôi tin đề xuất đáng được ủng hộ.']
        ], G('Bằng chứng của Lan là gì?', 'Dữ liệu từ các trạm quan trắc', ['Một khảo sát dư luận', 'Lời kể của một người'], 'Lan nói “data from the city’s monitoring stations”.')),
        PH(['myposition', 'mainreason', 'evidence', 'furthermore', 'whichmeans', 'forthesereasons']),
        OD('Sắp xếp thành một lập luận hoàn chỉnh.', [['Lan', 'My position is that restricting cars would benefit everyone.'], ['Lan', 'The main reason is that air quality has fallen sharply.'], ['Lan', 'This is supported by official data.'], ['Lan', 'For these reasons, I believe the proposal deserves our support.']], 'Quan điểm → lý do → bằng chứng → kết.'),
        Q('Phần nào của lập luận là “bằng chứng”?', 'This is supported by data from the monitoring stations.', ['My position is that it would benefit everyone.', 'For these reasons, I support it.'], 'Bằng chứng = dữ liệu, ví dụ, nguồn cụ thể.'),
        F('This is ___ by data from the city’s monitoring stations.', 'supported', ['supports', 'supporting'], 'Bị động: is supported by.'),
        Q('Nghe và chọn lý do chính của Lan.', 'Chất lượng không khí giảm', ['Giá xăng tăng', 'Giao thông đông hơn'], 'Lan nói “air quality has fallen sharply”.', { listen: 'The main reason is that air quality has fallen sharply in recent years.' }),
        O('Sắp xếp: “Vì những lý do này, tôi tin đề xuất đáng được ủng hộ.”', 'For these reasons, I believe the proposal deserves our support.'),
        P('Viết 4 câu lập luận về một vấn đề bạn quan tâm: quan điểm, lý do chính, bằng chứng và câu kết.', [[/\b(my position is|i (strongly )?(believe|maintain|argue)|in my view)\b/i, 'Nêu quan điểm: My position is that…'], [/\b(the main reason|because|one reason|since)\b/i, 'Nêu lý do: The main reason is that…'], [/\b(supported by|evidence|data|studies|research|statistics|according to)\b/i, 'Nêu bằng chứng: This is supported by…'], [/\b(for these reasons|therefore|in conclusion|to conclude)\b/i, 'Kết: For these reasons…']], 'My position is that cities should plant more trees. The main reason is that they reduce heat. This is supported by studies from several cities. For these reasons, I believe it deserves support.', 'Quan điểm → lý do → bằng chứng → kết.', { minSentences: 4, uses: ['myposition', 'evidence'] })
      ]),

    L('4.1.2', 'Đánh giá bằng chứng', 'Tôi có thể nhận xét độ tin cậy của một nguồn tin hoặc số liệu.', 'c41b',
      'Tom đưa ra một số liệu để phản bác. Lan hỏi nguồn và đánh giá độ tin cậy mà không công kích cá nhân.',
      [
        I('wheredidyou', 'Where does that figure come from?', 'Con số đó đến từ đâu?', 'i41_wheredidyou', 'Hỏi nguồn một cách trung lập.', { key: 'figure', sit: 'Bạn muốn hỏi nguồn của một con số.' }),
        I('smallsample', 'The sample size seems quite small, so we should be careful.', 'Cỡ mẫu có vẻ khá nhỏ nên chúng ta cần thận trọng.', 'i41_smallsample', '“Sample size” = cỡ mẫu.', { key: 'sample' }),
        I('anecdotal', 'That’s anecdotal evidence rather than hard data.', 'Đó là bằng chứng giai thoại chứ không phải dữ liệu cứng.', 'i41_anecdotal', '“Anecdotal” = chỉ dựa trên câu chuyện cá nhân.', { key: 'anecdotal', sit: 'Bạn nhận xét đó chỉ là bằng chứng giai thoại.' }),
        I('reliable', 'Is the source reliable, and is the data up to date?', 'Nguồn đó có đáng tin không, và dữ liệu có cập nhật không?', 'i41_reliable', '“Reliable” = đáng tin cậy. “Up to date” = cập nhật.', { key: 'reliable' }),
        I('correlation', 'Correlation doesn’t necessarily mean causation.', 'Tương quan không nhất thiết có nghĩa là quan hệ nhân quả.', 'i41_correlation', 'Câu nổi tiếng khi đánh giá số liệu.', { key: 'Correlation', sit: 'Bạn nhắc rằng hai thứ cùng thay đổi không có nghĩa cái này gây ra cái kia.' }),
        I('itsfairto', 'It’s fair to say the evidence is mixed.', 'Có thể nói bằng chứng còn lẫn lộn.', 'i41_itsfairto', '“Mixed” = lẫn lộn, không rõ ràng.', { key: 'mixed' })
      ],
      [
        D([
          ['Tom', 'A survey says that sixty percent of shop owners lost money after similar restrictions.', 'Một khảo sát cho thấy sáu mươi phần trăm chủ cửa hàng thua lỗ sau các hạn chế tương tự.'],
          ['Lan', 'Where does that figure come from? Is the source reliable?', 'Con số đó đến từ đâu? Nguồn đó có đáng tin không?'],
          ['Tom', 'It was a survey of fifty shops in one district.', 'Đó là khảo sát năm mươi cửa hàng ở một quận.'],
          ['Lan', 'The sample size seems quite small, so we should be careful. And correlation doesn’t necessarily mean causation.', 'Cỡ mẫu có vẻ khá nhỏ nên cần thận trọng. Và tương quan không nhất thiết là nhân quả.'],
          ['Tom', 'Fair enough. But my cousin’s café closed after the ban.', 'Hợp lý. Nhưng quán cà phê của anh họ mình đóng cửa sau lệnh cấm.'],
          ['Lan', 'That’s anecdotal evidence rather than hard data. It’s fair to say the evidence is mixed.', 'Đó là bằng chứng giai thoại chứ không phải dữ liệu cứng. Có thể nói bằng chứng còn lẫn lộn.']
        ], G('Vì sao Lan nghi ngờ khảo sát của Tom?', 'Cỡ mẫu nhỏ, chỉ ở một quận', ['Nguồn không nêu tên', 'Dữ liệu quá cũ'], 'Tom nói khảo sát 50 cửa hàng ở một quận; Lan nói “sample size seems quite small”.')),
        PH(['wheredidyou', 'smallsample', 'anecdotal', 'reliable', 'correlation', 'itsfairto']),
        Q('Bạn muốn hỏi nguồn một con số một cách trung lập. Câu nào hợp?', 'Where does that figure come from?', [['You’re lying about that figure.', 'Công kích cá nhân.'], ['That figure is stupid.', 'Phán xét, không xây dựng.']], 'Hỏi nguồn thay vì công kích.'),
        F('Correlation doesn’t ___ mean causation.', 'necessarily', ['never', 'always'], '“Not necessarily” = không nhất thiết.'),
        M([['cỡ mẫu', 'sample size'], ['bằng chứng giai thoại', 'anecdotal evidence'], ['đáng tin cậy', 'reliable'], ['dữ liệu cập nhật', 'up-to-date data']], 'Nối thuật ngữ đánh giá bằng chứng với nghĩa.'),
        Q('Nghe và chọn: khảo sát có bao nhiêu cửa hàng?', '50', ['15', '500'], 'Tom nói “fifty shops”.', { listen: 'It was a survey of fifty shops in one district.' }),
        O('Sắp xếp: “Có thể nói bằng chứng còn lẫn lộn.”', 'It’s fair to say the evidence is mixed.'),
        P('Viết 3 câu đánh giá một nguồn tin hoặc số liệu bạn từng thấy: hỏi nguồn, nhận xét độ tin cậy và đưa ra kết luận thận trọng.', [[/\b(where (does|did)|who (conducted|did)|what is the source|source)\b/i, 'Hỏi nguồn: Where does that figure come from?'], [/\b(reliable|sample|small|biased|anecdotal|up to date|outdated)\b/i, 'Nhận xét độ tin cậy.'], [/\b(it['’]?s fair to say|we should be careful|mixed|not necessarily|may not)\b/i, 'Kết luận thận trọng: It’s fair to say…']], 'Where does that figure come from? The sample seems small. It’s fair to say we should be careful.', 'Hỏi nguồn → nhận xét → kết luận thận trọng.', { minSentences: 3, uses: ['wheredidyou', 'smallsample'] })
      ]),

    L('4.1.3', 'Giảm mức khẳng định (hedging)', 'Tôi có thể nói thận trọng, không khẳng định quá mức khi chưa chắc.', 'c41a',
      'Sara nhận xét về tác động kinh tế. Cô không dám khẳng định tuyệt đối nên dùng “it seems”, “to some extent”, “tend to”.',
      [
        I('itseems', 'It seems that small businesses are affected the most.', 'Có vẻ như các doanh nghiệp nhỏ bị ảnh hưởng nhiều nhất.', 'i41_itseems', '“It seems that…” giảm mức khẳng định.', { key: 'seems', sit: 'Bạn muốn nói thận trọng rằng doanh nghiệp nhỏ có vẻ bị ảnh hưởng nhất.' }),
        I('toanextent', 'To some extent, that’s true, but it depends on the area.', 'Ở một mức độ nào đó thì đúng, nhưng còn tùy khu vực.', 'i41_toanextent', '“To some extent” = ở mức độ nào đó.', { key: 'To some extent' }),
        I('tendto', 'People tend to drive less when parking is expensive.', 'Người ta có xu hướng lái xe ít hơn khi phí đỗ xe đắt.', 'i41_tendto', '“Tend to” = có xu hướng.', { key: 'tend to', sit: 'Bạn nói người ta có xu hướng lái xe ít hơn khi phí đỗ cao.' }),
        I('mightbe', 'This might be partly due to changes in shopping habits.', 'Điều này có thể một phần do thay đổi thói quen mua sắm.', 'i41_mightbe', '“Might be due to” = có thể do.', { key: 'might be' }),
        I('arguably', 'Arguably, it’s too early to draw firm conclusions.', 'Có thể nói là còn quá sớm để rút ra kết luận chắc chắn.', 'i41_arguably', '“Arguably” = có thể lập luận rằng.', { key: 'Arguably' }),
        I('generally', 'Generally speaking, the results are encouraging.', 'Nói chung, kết quả khá khả quan.', 'i41_generally', '“Generally speaking” = nói chung.', { key: 'Generally speaking', sit: 'Bạn nhận xét chung rằng kết quả khá khả quan.' })
      ],
      [
        D([
          ['Anna', 'Do you think small shops are suffering because of the new rules?', 'Bạn có nghĩ các cửa hàng nhỏ đang khó khăn vì quy định mới không?'],
          ['Sara', 'It seems that small businesses are affected the most, but to some extent that depends on the area.', 'Có vẻ doanh nghiệp nhỏ bị ảnh hưởng nhiều nhất, nhưng ở mức độ nào đó còn tùy khu vực.'],
          ['Anna', 'Why do you say that?', 'Vì sao bạn nói vậy?'],
          ['Sara', 'People tend to shop locally when parking is expensive. This might be partly due to changes in habits.', 'Người ta có xu hướng mua sắm gần nhà khi phí đỗ xe đắt. Điều này có thể một phần do thay đổi thói quen.'],
          ['Anna', 'So is the policy working?', 'Vậy chính sách có hiệu quả không?'],
          ['Sara', 'Arguably, it’s too early to draw firm conclusions. Generally speaking, the results are encouraging.', 'Có thể nói còn quá sớm để kết luận chắc chắn. Nói chung kết quả khá khả quan.']
        ], G('Sara nhận xét chính sách thế nào?', 'Còn quá sớm để kết luận, nhưng khá khả quan', ['Hoàn toàn thất bại', 'Hoàn toàn thành công'], 'Sara nói “too early to draw firm conclusions… encouraging”.')),
        PH(['itseems', 'toanextent', 'tendto', 'mightbe', 'arguably', 'generally']),
        Q('Bạn không chắc và muốn nói thận trọng. Câu nào hợp?', 'It seems that prices have risen.', [['Prices have definitely risen, 100 percent.', 'Khẳng định tuyệt đối.'], ['Prices have risen. Period.', 'Quá khẳng định và thiếu mềm mại.']], 'It seems that… giảm mức khẳng định.'),
        M([['có vẻ như', 'it seems that'], ['có xu hướng', 'tend to'], ['ở một mức độ nào đó', 'to some extent'], ['nói chung', 'generally speaking']], 'Nối cụm giảm mức khẳng định với nghĩa.'),
        F('People ___ to drive less when parking is expensive.', 'tend', ['tends', 'tending'], '“People” số nhiều → tend.'),
        Q('Nghe và chọn: Sara nói gì về kết quả?', 'Khá khả quan', ['Rất tệ', 'Không rõ'], 'Sara nói “the results are encouraging”.', { listen: 'Generally speaking, the results are encouraging.' }),
        O('Sắp xếp: “Có thể nói là còn quá sớm để rút ra kết luận chắc chắn.”', 'Arguably, it’s too early to draw firm conclusions.'),
        P('Viết 3 câu nhận xét thận trọng về một xu hướng (ví dụ: làm việc từ xa, học trực tuyến): dùng ít nhất hai cụm giảm mức khẳng định.', [[/\b(it seems|it appears|tend to|tends to|might|may|could|to some extent|to a certain extent|arguably|generally speaking|in general|probably)\b/i, 'Dùng cụm giảm mức khẳng định.'], [/\b(it seems|it appears)\b.*\b(that)\b/i, 'Dùng It seems that…'], [/\b(tend to|to some extent|arguably|generally speaking|might)\b/i, 'Thêm tend to / to some extent / arguably…']], 'It seems that working from home is popular. People tend to feel more productive. Arguably, it depends on the job.', 'Hedging giúp bạn thận trọng, không nói tuyệt đối.', { minSentences: 3, uses: ['itseems', 'tendto'] })
      ]),

    L('4.1.4', 'Chen lời và xin lượt nói', 'Tôi có thể xin lượt nói, nối tiếp ý người khác mà không làm gián đoạn.', 'c41b',
      'Cuộc thảo luận sôi nổi. Lan muốn thêm ý mà không cắt ngang. Cô dùng các cụm xin lượt nói và nối tiếp ý.',
      [
        I('couldiaddsomething', 'Could I just come in here?', 'Mình xen vào một chút được không?', 'i41_couldiaddsomething', 'Xin lượt nói lịch sự.', { key: 'come in', sit: 'Bạn muốn xin lượt nói khi cuộc thảo luận đang diễn ra.' }),
        I('buildingon', 'Building on what Sara said, I’d like to add that residents also need alternatives.', 'Nối tiếp ý Sara, mình muốn thêm rằng cư dân cũng cần giải pháp thay thế.', 'i41_buildingon', '“Building on…” nối ý người trước.', { key: 'Building on', sit: 'Bạn nối tiếp ý của Sara rồi bổ sung.' }),
        I('ifIcouldfinish', 'If I could just finish my point, I’ll be brief.', 'Nếu mình nói hết ý, mình sẽ nói ngắn thôi.', 'i41_ifIcouldfinish', 'Giữ lượt nói khi bị cắt.', { key: 'finish my point', sit: 'Bạn bị ngắt lời và muốn nói hết ý.' }),
        I('goback', 'Going back to your earlier point about cost…', 'Quay lại ý trước đó của bạn về chi phí…', 'i41_goback', 'Quay lại ý trước.', { key: 'Going back' }),
        I('letmeseeif', 'Let me see if I’ve understood you correctly.', 'Để mình xem mình hiểu đúng ý bạn chưa.', 'i41_letmeseeif', 'Diễn đạt lại để xác nhận ý đối phương.', { key: 'understood' }),
        I('rightlet', 'Sorry, please go ahead. I didn’t mean to interrupt.', 'Xin lỗi, mời bạn nói tiếp. Mình không có ý ngắt lời.', 'i41_rightlet', 'Nhường lại lượt nói nhã nhặn.', { key: 'go ahead' })
      ],
      [
        D([
          ['Chair', 'Let’s hear from Sara, then from Tom.', 'Hãy nghe Sara, rồi đến Tom.'],
          ['Sara', 'I think we need cheaper public transport first.', 'Mình nghĩ cần giảm giá giao thông công cộng trước.'],
          ['Lan', 'Could I just come in here? Building on what Sara said, I’d like to add that residents also need alternatives like safe cycle lanes.', 'Mình xen vào một chút được không? Nối tiếp ý Sara, mình muốn thêm rằng cư dân cũng cần các lựa chọn như làn xe đạp an toàn.'],
          ['Tom', 'But that costs a lot of —', 'Nhưng điều đó tốn nhiều —'],
          ['Lan', 'If I could just finish my point, I’ll be brief. Cycle lanes are cheaper than new roads.', 'Nếu mình nói hết ý, mình sẽ ngắn thôi. Làn xe đạp rẻ hơn đường mới.'],
          ['Tom', 'Sorry, please go ahead.', 'Xin lỗi, mời bạn nói tiếp.']
        ], G('Lan thêm ý gì?', 'Cần làn xe đạp an toàn', ['Cần xây đường mới', 'Cần giảm thuế'], 'Lan nói “safe cycle lanes”.')),
        PH(['couldiaddsomething', 'buildingon', 'ifIcouldfinish', 'goback', 'letmeseeif', 'rightlet']),
        Q('Bạn muốn xin lượt nói khi người khác đang nói. Câu nào hợp?', 'Could I just come in here?', [['Stop. Now it’s my turn.', 'Thô lỗ.'], ['I have to say something!', 'Gay gắt, thiếu lịch sự.']], 'Xin lượt nói bằng Could I… ?'),
        Q('Bạn bị ngắt lời giữa chừng và muốn nói hết ý. Câu nào hợp?', 'If I could just finish my point, I’ll be brief.', [['Don’t interrupt me!', 'Quá gay gắt.'], ['Never mind.', 'Bỏ cuộc, mất ý.']], 'Lịch sự nhưng giữ lượt nói.'),
        F('___ on what Sara said, I’d like to add something.', 'Building', ['Build', 'Built'], '“Building on” = nối tiếp ý.'),
        Q('Nghe và chọn: Lan so sánh làn xe đạp với gì?', 'Đường mới', ['Xe buýt', 'Tàu điện'], 'Lan nói “cheaper than new roads”.', { listen: 'Cycle lanes are cheaper than new roads.' }),
        OD('Sắp xếp thành đoạn xin lượt nói và nối ý.', [['Lan', 'Could I just come in here?'], ['Chair', 'Of course.'], ['Lan', 'Building on what Sara said, residents need alternatives.'], ['Sara', 'Exactly.']], 'Xin lượt → được phép → nối ý → được đồng ý.'),
        O('Sắp xếp: “Để mình xem mình hiểu đúng ý bạn chưa.”', 'Let me see if I’ve understood you correctly.'),
        S(['Could I just come in here?', 'Building on what Sara said, I’d like to add something.', 'Sorry, please go ahead.']),
        P('Viết 3 câu: xin lượt nói, nối tiếp ý người khác và xác nhận bạn hiểu đúng ý họ.', [[/\b(could i|can i|may i)\b.*\b(come in|add|say|jump in|chip in)\b/i, 'Xin lượt: Could I just come in here?'], [/\b(building on|to add to|following on from|as .* said)\b/i, 'Nối ý: Building on what Sara said…'], [/\b(let me see if|if i understand|so you['’]?re saying|do you mean)\b/i, 'Xác nhận: Let me see if I’ve understood you correctly.']], 'Could I just come in here? Building on what Sara said, I’d like to add that costs matter. Let me see if I’ve understood you correctly.', 'Xin lượt – nối ý – xác nhận.', { minSentences: 3, uses: ['couldiaddsomething', 'buildingon'] })
      ]),

    L('4.1.5', 'Nhượng bộ và phản biện', 'Tôi có thể thừa nhận điểm hợp lý rồi đưa phản biện có cơ sở.', 'c41a',
      'Tom phản đối. Lan thừa nhận điểm hợp lý của anh trước, rồi phản biện bằng “that said”, “even so”, “nevertheless”.',
      [
        I('admittedly', 'Admittedly, the policy will cost businesses in the short term.', 'Phải thừa nhận, chính sách sẽ gây tốn kém cho doanh nghiệp trong ngắn hạn.', 'i41_admittedly', '“Admittedly” = phải thừa nhận.', { key: 'Admittedly', sit: 'Bạn thừa nhận một điểm bất lợi trước khi phản biện.' }),
        I('thatsaid', 'That said, the long-term benefits are much greater.', 'Dù vậy, lợi ích dài hạn lớn hơn nhiều.', 'i41_thatsaid', '“That said” = tuy vậy.', { key: 'That said' }),
        I('evenso', 'Even so, we can’t ignore the health impact.', 'Dù vậy, chúng ta không thể bỏ qua tác động đến sức khỏe.', 'i41_evenso', '“Even so” = dù vậy.', { key: 'Even so', sit: 'Bạn nhấn mạnh tác động đến sức khỏe dù có điểm bất lợi.' }),
        I('whiletrue', 'While it’s true that some shops may suffer, others will benefit.', 'Mặc dù đúng là một số cửa hàng có thể thiệt hại, những cửa hàng khác sẽ hưởng lợi.', 'i41_whiletrue', '“While it’s true that…” nhượng bộ ở đầu câu.', { key: 'While' }),
        I('nevertheless', 'Nevertheless, I remain convinced that the benefits outweigh the costs.', 'Tuy nhiên, mình vẫn tin rằng lợi ích lớn hơn chi phí.', 'i41_nevertheless', '“Outweigh” = lớn hơn, nặng ký hơn.', { key: 'outweigh' }),
        I('iseewhere', 'I see where you’re coming from, but I’m not fully convinced.', 'Mình hiểu bạn nghĩ gì, nhưng mình chưa hoàn toàn bị thuyết phục.', 'i41_iseewhere', '“Not fully convinced” = chưa hoàn toàn tin.', { key: 'convinced', sit: 'Bạn hiểu nhưng chưa hoàn toàn bị thuyết phục.' })
      ],
      [
        D([
          ['Tom', 'This will hurt local businesses. Surely that’s a reason to reject it?', 'Chính sách này làm hại doanh nghiệp địa phương. Chắc chắn đó là lý do để bác bỏ?'],
          ['Lan', 'Admittedly, the policy will cost businesses in the short term. That said, the long-term benefits are much greater.', 'Phải thừa nhận chính sách sẽ gây tốn kém cho doanh nghiệp trong ngắn hạn. Dù vậy, lợi ích dài hạn lớn hơn nhiều.'],
          ['Tom', 'That’s just your opinion.', 'Đó chỉ là ý kiến của bạn.'],
          ['Lan', 'While it’s true that some shops may suffer, others will benefit from more pedestrians.', 'Mặc dù đúng là vài cửa hàng có thể thiệt hại, cửa hàng khác sẽ hưởng lợi từ lượng người đi bộ tăng.'],
          ['Tom', 'I’m still not convinced.', 'Mình vẫn chưa bị thuyết phục.'],
          ['Lan', 'I see where you’re coming from. Even so, we can’t ignore the health impact. Nevertheless, I remain convinced that the benefits outweigh the costs.', 'Mình hiểu bạn nghĩ gì. Dù vậy, chúng ta không thể bỏ qua tác động đến sức khỏe. Tuy nhiên mình vẫn tin lợi ích lớn hơn chi phí.']
        ], G('Lan thừa nhận điều gì?', 'Chính sách gây tốn kém ngắn hạn cho doanh nghiệp', ['Chính sách không hiệu quả', 'Dữ liệu sai'], 'Lan nói “the policy will cost businesses in the short term”.')),
        PH(['admittedly', 'thatsaid', 'evenso', 'whiletrue', 'nevertheless', 'iseewhere']),
        M([['phải thừa nhận', 'admittedly'], ['dù vậy', 'that said / even so'], ['mặc dù đúng là', 'while it’s true that'], ['lớn hơn, nặng ký hơn', 'outweigh']], 'Nối cụm nhượng bộ với nghĩa.'),
        Q('Bạn thừa nhận điểm hợp lý của đối phương rồi phản biện. Mẫu nào đúng?', 'Admittedly, it costs a lot. That said, the benefits are greater.', [['It costs a lot. And the benefits are greater.', 'Thiếu từ nhượng bộ và đối lập.'], ['It costs a lot, so the benefits are greater.', '“So” nêu kết quả, không phải đối lập.']], 'Nhượng bộ → That said → phản biện.'),
        F('___ it’s true that some shops may suffer, others will benefit.', 'While', ['Because', 'So'], '“While it’s true that…” nhượng bộ.'),
        Q('Nghe và chọn: Lan nói ai sẽ hưởng lợi?', 'Các cửa hàng khác', ['Chủ nhà', 'Người lái xe'], 'Lan nói “others will benefit from more pedestrians”.', { listen: 'While it’s true that some shops may suffer, others will benefit from more pedestrians.' }),
        O('Sắp xếp: “Mình vẫn tin rằng lợi ích lớn hơn chi phí.”', 'I remain convinced that the benefits outweigh the costs.'),
        P('Viết 4 câu phản biện một ý kiến: thừa nhận điểm hợp lý, phản biện, đưa lý do và kết lại.', [[/\b(admittedly|it['’]?s true that|while it['’]?s true|i see (your|where)|granted)\b/i, 'Thừa nhận: Admittedly… / I see your point…'], [/\b(that said|even so|nevertheless|however|but)\b/i, 'Phản biện: That said…'], [/\b(because|since|as|the reason)\b/i, 'Lý do: because…'], [/\b(therefore|overall|in the end|i remain|on balance)\b/i, 'Kết: Overall, I remain convinced…']], 'Admittedly, remote work can feel lonely. That said, it saves a lot of time because there is no commute. Many people are also more productive at home. Overall, I remain convinced that it is worth it.', 'Thừa nhận → phản biện → lý do → kết.', { minSentences: 4, uses: ['admittedly', 'thatsaid'] })
      ])
  ],
  task: T({
    title: 'Thảo luận và phản biện mà không làm gián đoạn',
    goal: 'Trình bày lập luận có bằng chứng, xử lý một phản biện và giữ cuộc thảo luận lịch sự.',
    scene: 'c41b',
    profile: ['Chủ đề: hạn chế ô tô ở trung tâm', 'Quan điểm: ủng hộ', 'Lý do: không khí tốt hơn, an toàn hơn', 'Bằng chứng: dữ liệu trạm quan trắc, các thành phố khác', 'Điểm thừa nhận: ngắn hạn tốn kém cho doanh nghiệp'],
    setup: 'Tom phản đối đề xuất. Hãy dùng thẻ thông tin để lập luận và phản hồi.',
    turns: [
      { npc: 'Why should we ban cars from the centre?', vi: 'Tom hỏi vì sao nên hạn chế ô tô.', opts: [ok('My position is that it would benefit everyone, mainly because air quality has fallen sharply.', 'Nêu quan điểm và lý do chính.'), mid('Because cars are bad.', 'Quá chung.'), bad('I don’t think we should ban cars.', 'Thẻ ghi bạn ủng hộ đề xuất.')] },
      { npc: 'Do you have any evidence for that?', vi: 'Tom hỏi bằng chứng.', opts: [ok('Yes. This is supported by data from the city’s monitoring stations, and similar measures have worked elsewhere.', 'Nêu bằng chứng đúng thẻ.'), bad('Everyone knows it, so we don’t need evidence.', 'Không thuyết phục.'), mid('I read it somewhere.', 'Mơ hồ, nên nêu nguồn.')] },
      { npc: 'But it will hurt local shops!', vi: 'Tom phản biện.', opts: [ok('Admittedly, it will cost businesses in the short term. That said, the long-term benefits are much greater.', 'Thừa nhận rồi phản biện.'), bad('Shops don’t matter.', 'Phủ nhận, thiếu tôn trọng.'), mid('No.', 'Phản bác cụt.')] },
      { npc: 'That’s just your opinion, though. The survey says otherwise.', vi: 'Tom đưa khảo sát khác.', opts: [ok('Where does that survey come from? Is the sample size large enough?', 'Hỏi nguồn một cách trung lập.'), mid('Your survey is wrong.', 'Phán xét, chưa có cơ sở.'), bad('You’re lying.', 'Công kích cá nhân.')] },
      { npc: 'It was fifty shops in one district.', vi: 'Tom trả lời nguồn.', opts: [ok('I see where you’re coming from, but that sample seems quite small, so we should be careful. It’s fair to say the evidence is mixed.', 'Nhận xét thận trọng và hợp lý.'), mid('OK, then you’re right.', 'Đồng ý quá nhanh, bỏ lập luận của bạn.'), bad('Your survey is useless.', 'Công kích thay vì phân tích.')] }
    ],
    produce: P('Viết bài phát biểu 5–6 câu: nêu quan điểm, lý do, bằng chứng, thừa nhận một điểm bất lợi, phản biện và kết.',
      [[/\b(my position is|i (strongly )?(believe|argue)|in my view)\b/i, 'Nêu quan điểm.'], [/\b(because|the main reason|since)\b/i, 'Nêu lý do.'], [/\b(supported by|data|studies|evidence|research)\b/i, 'Nêu bằng chứng.'], [/\b(admittedly|it['’]?s true that|while it['’]?s true)\b/i, 'Thừa nhận.'], [/\b(that said|even so|nevertheless|however)\b/i, 'Phản biện.']],
      'My position is that cities should restrict cars. The main reason is that air quality has fallen. This is supported by data from monitoring stations. Admittedly, it will cost businesses in the short term. That said, the long-term benefits are greater. For these reasons, I support the proposal.', 'Quan điểm → lý do → bằng chứng → thừa nhận → phản biện → kết.', { minSentences: 5 }),
    can: ['Tôi xây dựng được lập luận gồm quan điểm, lý do, bằng chứng.', 'Tôi đánh giá được độ tin cậy của số liệu.', 'Tôi nói thận trọng với it seems, tend to, to some extent.', 'Tôi xin lượt nói và nối ý mà không làm gián đoạn.', 'Tôi thừa nhận điểm hợp lý rồi phản biện.']
  })
};

CONTENT['4.2'] = {
  story: 'Công ty của Lan cần chọn nhà cung cấp mới. Trong cuộc họp mô phỏng, Lan đại diện công ty đàm phán với một nhà cung cấp: cần đề xuất, thương lượng ưu tiên, xử lý bất đồng và chốt thỏa thuận.',
  lessons: [
    L('4.2.1', 'Đưa đề xuất', 'Tôi có thể đưa đề xuất và đề nghị phương án rõ ràng, lịch sự.', 'c42a',
      'Lan mở đầu phần đề xuất với nhà cung cấp. Cô cần nói đủ rõ để đối tác hiểu, đủ mềm để họ không thấy bị ép.',
      [
        I('proposal', 'I’d like to put forward a proposal for a two-year contract.', 'Mình muốn đưa ra một đề xuất về hợp đồng hai năm.', 'i42_proposal', '“Put forward a proposal” = đưa ra đề xuất.', { key: 'proposal', sit: 'Bạn đưa ra đề xuất hợp đồng hai năm.' }),
        I('whatifwe', 'What if we agreed on a fixed price for the first year?', 'Nếu chúng ta thống nhất giá cố định cho năm đầu thì sao?', 'i42_whatifwe', '“What if we + quá khứ” gợi ý mềm.', { key: 'What if' }),
        I('wewouldbe', 'We’d be willing to extend the contract if the quality stays consistent.', 'Chúng tôi sẵn sàng gia hạn hợp đồng nếu chất lượng ổn định.', 'i42_wewouldbe', '“Be willing to” = sẵn lòng.', { key: 'willing', sit: 'Bạn nói sẵn sàng gia hạn nếu chất lượng ổn định.' }),
        I('onecondition', 'The only condition is that deliveries are made on time.', 'Điều kiện duy nhất là giao hàng đúng hạn.', 'i42_onecondition', '“Condition” = điều kiện.', { key: 'condition' }),
        I('howdoesthat', 'How does that sound to you?', 'Bạn thấy đề xuất đó thế nào?', 'i42_howdoesthat', 'Mời phản hồi.', { key: 'How does that sound' }),
        I('wouldyoube', 'Would you be open to discussing the details?', 'Bạn có sẵn lòng thảo luận chi tiết không?', 'i42_wouldyoube', '“Be open to” = cởi mở với.', { key: 'open to', sit: 'Bạn muốn hỏi đối tác có sẵn lòng thảo luận chi tiết không.' })
      ],
      [
        D([
          ['Lan', 'Thank you for meeting us. I’d like to put forward a proposal for a two-year contract.', 'Cảm ơn bạn đã gặp. Mình muốn đưa ra đề xuất hợp đồng hai năm.'],
          ['Supplier', 'Go on.', 'Mời nói tiếp.'],
          ['Lan', 'What if we agreed on a fixed price for the first year? We’d be willing to extend if the quality stays consistent.', 'Nếu chúng ta thống nhất giá cố định năm đầu thì sao? Chúng tôi sẵn sàng gia hạn nếu chất lượng ổn định.'],
          ['Supplier', 'That’s interesting. Any conditions?', 'Thú vị. Có điều kiện nào không?'],
          ['Lan', 'The only condition is that deliveries are made on time. How does that sound to you?', 'Điều kiện duy nhất là giao hàng đúng hạn. Bạn thấy thế nào?'],
          ['Supplier', 'Promising. Would you be open to discussing the price in more detail?', 'Hứa hẹn. Bạn có sẵn lòng thảo luận giá chi tiết hơn không?']
        ], G('Điều kiện duy nhất của Lan là gì?', 'Giao hàng đúng hạn', ['Giảm giá 20%', 'Hợp đồng một năm'], 'Lan nói “deliveries are made on time”.')),
        PH(['proposal', 'whatifwe', 'wewouldbe', 'onecondition', 'howdoesthat', 'wouldyoube']),
        Q('Bạn muốn đề xuất nhẹ nhàng. Câu nào hợp?', 'What if we agreed on a fixed price for the first year?', [['You must accept a fixed price.', 'Mệnh lệnh.'], ['Fixed price. Now.', 'Cộc lốc.']], '“What if we…?” gợi ý mềm mại.'),
        F('We’d be ___ to extend the contract.', 'willing', ['wanting', 'agree'], '“Be willing to” = sẵn lòng.'),
        Q('Nghe và chọn điều kiện Lan nêu.', 'Giao hàng đúng hạn', ['Giảm giá', 'Hợp đồng dài hơn'], 'Lan nói “deliveries are made on time”.', { listen: 'The only condition is that deliveries are made on time.' }),
        OD('Sắp xếp thành đoạn đưa đề xuất.', [['Lan', 'I’d like to put forward a proposal.'], ['Supplier', 'Go on.'], ['Lan', 'What if we agreed on a fixed price?'], ['Supplier', 'That’s interesting.']], 'Mở đầu → mời nói → đề xuất → phản hồi.'),
        O('Sắp xếp: “Bạn thấy đề xuất đó thế nào?”', 'How does that sound to you?'),
        P('Viết 4 câu đề xuất cho một đối tác: mở đầu, đề xuất cụ thể, điều kiện và mời phản hồi.', [[/\b(i['’]?d like to (put forward|propose|suggest)|let me (propose|suggest)|i propose|my proposal)\b/i, 'Mở đầu: I’d like to put forward a proposal.'], [/\b(what if we|how about|we could|we would)\b/i, 'Đề xuất: What if we…?'], [/\b(condition|provided that|as long as|on condition)\b/i, 'Điều kiện: The only condition is that…'], [/\b(how does that sound|what do you think|would you be open)\b.*\?/i, 'Mời phản hồi: How does that sound?']], 'I’d like to put forward a proposal. What if we signed a one-year contract? The only condition is that deliveries are on time. How does that sound?', 'Mở đầu → đề xuất → điều kiện → mời phản hồi.', { minSentences: 4, uses: ['proposal', 'howdoesthat'] })
      ]),

    L('4.2.2', 'Thương lượng ưu tiên', 'Tôi có thể trao đổi nhượng bộ có đi có lại và nêu rõ điều gì là ưu tiên.', 'c42b',
      'Nhà cung cấp muốn giá cao hơn, Lan muốn giao nhanh hơn. Hai bên trao đổi: nhượng bộ một điều để đổi lấy điều khác.',
      [
        I('priority', 'Our top priority is reliable delivery.', 'Ưu tiên hàng đầu của chúng tôi là giao hàng đáng tin cậy.', 'i42_priority', '“Top priority” = ưu tiên hàng đầu.', { key: 'priority', sit: 'Bạn nêu ưu tiên hàng đầu.' }),
        I('inexchange', 'We could accept a slightly higher price in exchange for faster delivery.', 'Chúng tôi có thể chấp nhận giá cao hơn một chút để đổi lấy giao hàng nhanh hơn.', 'i42_inexchange', '“In exchange for” = đổi lấy.', { key: 'in exchange', sit: 'Bạn đề nghị chấp nhận giá cao hơn để đổi lấy giao nhanh hơn.' }),
        I('provided', 'We’re prepared to sign today, provided that the penalty clause is removed.', 'Chúng tôi sẵn sàng ký hôm nay, với điều kiện bỏ điều khoản phạt.', 'i42_provided', '“Provided that” = với điều kiện là.', { key: 'provided that' }),
        I('meetyou', 'Could we meet you halfway on the price?', 'Chúng ta có thể nhượng bộ mỗi bên một nửa về giá không?', 'i42_meetyou', '“Meet halfway” = thỏa hiệp.', { key: 'halfway' }),
        I('flexible', 'We have some flexibility on the schedule, but not on quality.', 'Chúng tôi có thể linh hoạt về lịch, nhưng không về chất lượng.', 'i42_flexible', '“Flexibility on…” = linh hoạt về…', { key: 'flexibility' }),
        I('nonnegotiable', 'The safety standards are non-negotiable.', 'Các tiêu chuẩn an toàn là không thể thương lượng.', 'i42_nonnegotiable', '“Non-negotiable” = không thể thương lượng.', { key: 'non-negotiable', sit: 'Bạn nói tiêu chuẩn an toàn là không thể thương lượng.' })
      ],
      [
        D([
          ['Supplier', 'We’d like to raise the price by ten percent.', 'Chúng tôi muốn tăng giá mười phần trăm.'],
          ['Lan', 'Our top priority is reliable delivery. We could accept a slightly higher price in exchange for faster delivery.', 'Ưu tiên hàng đầu của chúng tôi là giao hàng đáng tin cậy. Chúng tôi có thể chấp nhận giá cao hơn một chút để đổi lấy giao nhanh hơn.'],
          ['Supplier', 'How much faster?', 'Nhanh hơn bao nhiêu?'],
          ['Lan', 'Within three days. We have some flexibility on the price, but the safety standards are non-negotiable.', 'Trong vòng ba ngày. Chúng tôi linh hoạt về giá, nhưng tiêu chuẩn an toàn thì không thể thương lượng.'],
          ['Supplier', 'Could we meet halfway, at five percent?', 'Chúng ta thỏa hiệp ở năm phần trăm được không?'],
          ['Lan', 'We’re prepared to sign today, provided that delivery is within three days.', 'Chúng tôi sẵn sàng ký hôm nay, với điều kiện giao hàng trong ba ngày.']
        ], G('Lan muốn đổi gì lấy mức giá cao hơn?', 'Giao hàng nhanh hơn trong ba ngày', ['Hợp đồng ngắn hơn', 'Chất lượng thấp hơn'], 'Lan nói “in exchange for faster delivery… within three days”.')),
        PH(['priority', 'inexchange', 'provided', 'meetyou', 'flexible', 'nonnegotiable']),
        M([['ưu tiên hàng đầu', 'top priority'], ['đổi lấy', 'in exchange for'], ['với điều kiện là', 'provided that'], ['không thể thương lượng', 'non-negotiable']], 'Nối cụm thương lượng với nghĩa.'),
        Q('Bạn chấp nhận giá cao hơn nếu giao nhanh hơn. Câu nào hợp?', 'We could accept a higher price in exchange for faster delivery.', [['We pay more and you deliver faster, OK?', 'Quá thô, không rõ điều kiện.'], ['We accept higher price. No problem.', 'Chấp nhận mà không đổi lại gì.']], 'In exchange for = có đi có lại.'),
        F('We’re prepared to sign today, ___ that the penalty clause is removed.', 'provided', ['although', 'because'], '“Provided that” = với điều kiện là.'),
        Q('Nghe và chọn mức nhà cung cấp đề nghị thỏa hiệp.', '5%', ['10%', '15%'], 'Nhà cung cấp nói “at five percent”.', { listen: 'Could we meet halfway, at five percent?' }),
        O('Sắp xếp: “Các tiêu chuẩn an toàn là không thể thương lượng.”', 'The safety standards are non-negotiable.'),
        P('Viết 4 câu thương lượng: nêu ưu tiên, đề nghị nhượng bộ có đi có lại, điều kiện và điểm không thể thương lượng.', [[/\b(priority|most important|key concern)\b/i, 'Nêu ưu tiên.'], [/\b(in exchange for|in return|trade-?off|we could accept)\b/i, 'Nhượng bộ có đi có lại: in exchange for…'], [/\b(provided that|as long as|on condition|if)\b/i, 'Điều kiện: provided that…'], [/\b(non-?negotiable|can['’]?t (compromise|accept)|not (flexible|negotiable))\b/i, 'Điểm không thể thương lượng.']], 'Our top priority is quality. We could accept a longer deadline in exchange for better materials. We’ll sign provided that the price is fixed. The safety standards are non-negotiable.', 'Ưu tiên → trao đổi → điều kiện → giới hạn.', { minSentences: 4, uses: ['priority', 'inexchange'] })
      ]),

    L('4.2.3', 'Xử lý bất đồng', 'Tôi có thể nêu quan ngại, tìm điểm chung và giữ bầu không khí hợp tác.', 'c42a',
      'Hai bên bất đồng về thời hạn thanh toán. Lan nêu quan ngại, tìm điểm chung và đề nghị giải pháp trung gian.',
      [
        I('concern', 'I understand your concern, but we have a different view on this.', 'Mình hiểu quan ngại của bạn, nhưng chúng tôi có quan điểm khác về việc này.', 'i42_concern', '“Concern” = quan ngại.', { key: 'concern', sit: 'Bạn hiểu quan ngại của đối tác nhưng có quan điểm khác.' }),
        I('commonground', 'Let’s focus on where we agree.', 'Hãy tập trung vào chỗ chúng ta đồng ý.', 'i42_commonground', '“Common ground” = điểm chung.', { key: 'agree' }),
        I('thetroubleis', 'The difficulty is that thirty days is too long for us to wait.', 'Khó khăn là ba mươi ngày là quá lâu để chúng tôi chờ.', 'i42_thetroubleis', '“The difficulty is that…”.', { key: 'difficulty', sit: 'Bạn nêu khó khăn: ba mươi ngày quá lâu.' }),
        I('middle', 'Perhaps we could find a middle ground, say twenty days?', 'Có lẽ chúng ta tìm điểm giữa, ví dụ hai mươi ngày?', 'i42_middle', '“Middle ground” = điểm trung gian.', { key: 'middle ground' }),
        I('stepback', 'Let’s take a step back and look at what each side needs.', 'Hãy lùi lại một bước và xem mỗi bên cần gì.', 'i42_stepback', '“Take a step back” = lùi lại xem tổng thể.', { key: 'step back' }),
        I('fairenough', 'That’s fair enough. I can live with that.', 'Vậy là hợp lý. Mình chấp nhận được.', 'i42_fairenough', '“I can live with that” = chấp nhận được.', { key: 'live with' })
      ],
      [
        D([
          ['Supplier', 'We need payment within seven days. Thirty days is not acceptable.', 'Chúng tôi cần thanh toán trong bảy ngày. Ba mươi ngày thì không chấp nhận được.'],
          ['Lan', 'I understand your concern, but we have a different view. The difficulty is that seven days is too short for our finance team.', 'Mình hiểu quan ngại của bạn nhưng chúng tôi nhìn khác. Khó khăn là bảy ngày quá ngắn với bộ phận tài chính của chúng tôi.'],
          ['Supplier', 'Then we’re at an impasse.', 'Vậy chúng ta bế tắc rồi.'],
          ['Lan', 'Let’s take a step back and look at what each side needs. You want cash flow, and we want time.', 'Hãy lùi lại và xem mỗi bên cần gì. Bạn cần dòng tiền, chúng tôi cần thời gian.'],
          ['Lan', 'Perhaps we could find a middle ground, say twenty days?', 'Có lẽ chúng ta tìm điểm giữa, ví dụ hai mươi ngày?'],
          ['Supplier', 'Fourteen, and I can live with that.', 'Mười bốn ngày, và tôi chấp nhận được.']
        ], G('Nhà cung cấp cuối cùng đề xuất mấy ngày?', '14 ngày', ['7 ngày', '30 ngày'], 'Nhà cung cấp nói “Fourteen, and I can live with that”.')),
        PH(['concern', 'commonground', 'thetroubleis', 'middle', 'stepback', 'fairenough']),
        Q('Bạn không đồng ý nhưng muốn giữ hợp tác. Câu nào hợp?', 'I understand your concern, but we have a different view.', [['You’re wrong about this.', 'Thẳng, dễ gây đối đầu.'], ['That’s impossible. End of discussion.', 'Đóng đoạn đối thoại.']], 'Công nhận quan ngại rồi nêu quan điểm khác.'),
        F('Perhaps we could find a ___ ground?', 'middle', ['half', 'center'], '“Middle ground” = điểm trung gian.'),
        Q('Nghe và chọn ý của Lan khi nói “Let’s take a step back”.', 'Xem lại điều mỗi bên cần', ['Dừng cuộc họp', 'Đổi người đàm phán'], 'Lan nói “look at what each side needs”.', { listen: 'Let’s take a step back and look at what each side needs.' }),
        OD('Sắp xếp thành đoạn xử lý bất đồng.', [['Supplier', 'Thirty days is not acceptable.'], ['Lan', 'I understand your concern.'], ['Lan', 'Perhaps we could find a middle ground?'], ['Supplier', 'I can live with that.']], 'Bất đồng → công nhận → đề xuất trung gian → chấp nhận.'),
        O('Sắp xếp: “Hãy lùi lại một bước và xem mỗi bên cần gì.”', 'Let’s take a step back and look at what each side needs.'),
        P('Viết 4 câu xử lý một bất đồng: công nhận quan ngại, nêu khó khăn của bạn, đề xuất điểm giữa và chấp nhận một giải pháp.', [[/\b(i understand|i see|i appreciate|i hear)\b/i, 'Công nhận: I understand your concern.'], [/\b(the (difficulty|problem|issue) is|the trouble is)\b/i, 'Nêu khó khăn: The difficulty is that…'], [/\b(middle ground|compromise|meet (you )?halfway|perhaps we could)\b/i, 'Đề xuất trung gian: Perhaps we could…'], [/\b(i can live with|fair enough|that works|agreed)\b/i, 'Chấp nhận: I can live with that.']], 'I understand your concern. The difficulty is that the deadline is tight. Perhaps we could meet halfway. I can live with that.', 'Công nhận → khó khăn → trung gian → chấp nhận.', { minSentences: 4, uses: ['concern', 'middle'] })
      ]),

    L('4.2.4', 'Ngôn ngữ ngoại giao', 'Tôi có thể nói điều khó nói một cách khéo léo, dùng động từ khuyết thiếu và cách nói gián tiếp.', 'c42b',
      'Lan phải nói rằng đề xuất của đối tác chưa phù hợp. Cô dùng cách nói gián tiếp, bớt thẳng nhưng vẫn rõ.',
      [
        I('mightbeworth', 'It might be worth considering a shorter contract.', 'Có lẽ đáng cân nhắc hợp đồng ngắn hơn.', 'i42_mightbeworth', '“Might be worth + V-ing”.', { key: 'worth considering', sit: 'Bạn gợi ý nhẹ nhàng cân nhắc hợp đồng ngắn hơn.' }),
        I('iwonder', 'I wonder whether we could revisit the delivery terms.', 'Mình tự hỏi liệu chúng ta có thể xem lại điều khoản giao hàng không.', 'i42_iwonder', '“I wonder whether…” rất lịch sự.', { key: 'wonder' }),
        I('wouldntbe', 'That wouldn’t be ideal for us, I’m afraid.', 'Mình e rằng điều đó không lý tưởng với chúng tôi.', 'i42_wouldntbe', 'Từ chối nhẹ: wouldn’t be ideal.', { key: 'ideal', sit: 'Bạn từ chối nhẹ một đề xuất.' }),
        I('weretaking', 'We were hoping for something a little more flexible.', 'Chúng tôi đã hy vọng có thứ gì đó linh hoạt hơn một chút.', 'i42_weretaking', 'Quá khứ tiếp diễn làm câu mềm hơn.', { key: 'hoping' }),
        I('wouldyouconsider', 'Would you consider adjusting the terms slightly?', 'Bạn có cân nhắc điều chỉnh điều khoản chút ít không?', 'i42_wouldyouconsider', '“Would you consider + V-ing?”', { key: 'consider', sit: 'Bạn nhờ đối tác cân nhắc điều chỉnh điều khoản.' }),
        I('somewhat', 'The proposal is somewhat higher than we expected.', 'Đề xuất hơi cao hơn so với chúng tôi mong đợi.', 'i42_somewhat', '“Somewhat” = hơi; làm nhẹ nhận xét.', { key: 'somewhat' })
      ],
      [
        D([
          ['Supplier', 'Here is our final offer: a three-year contract with annual price increases.', 'Đây là đề xuất cuối: hợp đồng ba năm và tăng giá hằng năm.'],
          ['Lan', 'Thank you. The proposal is somewhat higher than we expected.', 'Cảm ơn. Đề xuất hơi cao hơn chúng tôi mong đợi.'],
          ['Supplier', 'That’s our standard.', 'Đó là mức chuẩn của chúng tôi.'],
          ['Lan', 'I see. It might be worth considering a shorter contract. That would help us manage the risk.', 'Mình hiểu. Có lẽ đáng cân nhắc hợp đồng ngắn hơn. Việc đó giúp chúng tôi quản lý rủi ro.'],
          ['Supplier', 'We prefer three years.', 'Chúng tôi thích ba năm hơn.'],
          ['Lan', 'That wouldn’t be ideal for us, I’m afraid. Would you consider adjusting the terms slightly?', 'Mình e là điều đó không lý tưởng với chúng tôi. Bạn có cân nhắc điều chỉnh điều khoản chút ít không?']
        ], G('Lan gợi ý điều gì?', 'Hợp đồng ngắn hơn', ['Hợp đồng dài hơn', 'Bỏ hợp đồng'], 'Lan nói “worth considering a shorter contract”.')),
        PH(['mightbeworth', 'iwonder', 'wouldntbe', 'weretaking', 'wouldyouconsider', 'somewhat']),
        Q('Bạn muốn nói “Điều đó không phù hợp” khéo léo. Câu nào hợp?', 'That wouldn’t be ideal for us, I’m afraid.', [['That’s a terrible idea.', 'Quá thẳng và thô.'], ['No, we won’t do that.', 'Cứng nhắc.']], 'Wouldn’t be ideal + I’m afraid = từ chối nhẹ.'),
        F('Would you ___ adjusting the terms slightly?', 'consider', ['think', 'agree'], '“Would you consider + V-ing?”'),
        M([['có lẽ đáng cân nhắc', 'it might be worth considering'], ['tự hỏi liệu', 'I wonder whether'], ['không lý tưởng', 'not ideal'], ['hơi', 'somewhat']], 'Nối cụm ngoại giao với nghĩa.'),
        Q('Nghe và chọn: Lan nhận xét giá như thế nào?', 'Hơi cao hơn mong đợi', ['Rất rẻ', 'Đúng như mong đợi'], 'Lan nói “somewhat higher than we expected”.', { listen: 'The proposal is somewhat higher than we expected.' }),
        O('Sắp xếp: “Mình tự hỏi liệu chúng ta có thể xem lại điều khoản giao hàng không.”', 'I wonder whether we could revisit the delivery terms.'),
        P('Viết 3 câu diễn đạt khéo léo: nhận xét nhẹ nhàng một đề xuất, gợi ý phương án khác và từ chối nhẹ.', [[/\b(somewhat|a (little|bit)|slightly|rather)\b/i, 'Nhận xét nhẹ: somewhat higher than…'], [/\b(might be worth|would you consider|i wonder whether|could we)\b/i, 'Gợi ý khác: It might be worth…'], [/\b(wouldn['’]?t be ideal|i['’]?m afraid|unfortunately|doesn['’]?t quite)\b/i, 'Từ chối nhẹ: That wouldn’t be ideal.']], 'The price is somewhat higher than we expected. Would you consider a lower fee? That wouldn’t be ideal for us, I’m afraid.', 'Nhận xét → gợi ý → từ chối nhẹ.', { minSentences: 3, uses: ['mightbeworth', 'wouldntbe'] })
      ]),

    L('4.2.5', 'Chốt quyết định và việc cần làm', 'Tôi có thể tóm tắt thỏa thuận, nêu việc cần làm và xác nhận bằng văn bản.', 'c42a',
      'Hai bên đã đồng ý. Lan tóm tắt thỏa thuận, giao việc cho từng bên và hứa gửi biên bản.',
      [
        I('sowevagreed', 'So, to summarise, we’ve agreed on a two-year contract.', 'Vậy, để tóm tắt, chúng ta đã thống nhất hợp đồng hai năm.', 'i42_sowevagreed', '“To summarise” mở đầu tóm tắt thỏa thuận.', { key: 'summarise', sit: 'Bạn mở đầu phần tóm tắt thỏa thuận.' }),
        I('actionpoints', 'The action points are as follows.', 'Các việc cần làm như sau.', 'i42_actionpoints', '“Action points” = đầu việc.', { key: 'action points' }),
        I('willberesp', 'Your team will be responsible for the first delivery.', 'Nhóm của bạn sẽ chịu trách nhiệm lô giao đầu tiên.', 'i42_willberesp', '“Be responsible for”.', { key: 'responsible' }),
        I('draft', 'I’ll draft the contract and send it to you by Friday.', 'Mình sẽ soạn hợp đồng và gửi bạn trước thứ Sáu.', 'i42_draft', '“Draft” = soạn thảo.', { key: 'draft', sit: 'Bạn hứa soạn hợp đồng và gửi trước thứ Sáu.' }),
        I('writing', 'Could we put this in writing?', 'Chúng ta có thể lập văn bản việc này không?', 'i42_writing', '“In writing” = bằng văn bản.', { key: 'in writing', sit: 'Bạn muốn ghi lại thỏa thuận bằng văn bản.' }),
        I('minutes', 'I’ll circulate the minutes after the meeting.', 'Mình sẽ gửi biên bản họp sau buổi họp.', 'i42_minutes', '“Minutes” = biên bản họp.', { key: 'minutes' })
      ],
      [
        D([
          ['Lan', 'So, to summarise, we’ve agreed on a two-year contract with a fixed price in the first year.', 'Vậy tóm tắt, chúng ta đã thống nhất hợp đồng hai năm với giá cố định năm đầu.'],
          ['Supplier', 'And payment in fourteen days.', 'Và thanh toán trong mười bốn ngày.'],
          ['Lan', 'Exactly. The action points are as follows. Your team will be responsible for the first delivery within three days.', 'Chính xác. Các việc cần làm như sau. Nhóm của bạn chịu trách nhiệm lô giao đầu tiên trong ba ngày.'],
          ['Supplier', 'And your side?', 'Còn phía bạn?'],
          ['Lan', 'I’ll draft the contract and send it to you by Friday. I’ll also circulate the minutes after the meeting.', 'Mình sẽ soạn hợp đồng và gửi bạn trước thứ Sáu. Mình cũng sẽ gửi biên bản sau buổi họp.'],
          ['Supplier', 'Good. Could we put this in writing today?', 'Tốt. Chúng ta lập văn bản hôm nay được không?']
        ], G('Ai sẽ soạn hợp đồng?', 'Lan', ['Nhà cung cấp', 'Phòng pháp lý'], 'Lan nói “I’ll draft the contract and send it to you by Friday”.')),
        PH(['sowevagreed', 'actionpoints', 'willberesp', 'draft', 'writing', 'minutes']),
        OD('Sắp xếp thành phần tóm tắt thỏa thuận.', [['Lan', 'So, to summarise, we’ve agreed on a two-year contract.'], ['Lan', 'The action points are as follows.'], ['Lan', 'I’ll draft the contract by Friday.'], ['Lan', 'I’ll circulate the minutes after the meeting.']], 'Tóm tắt → việc cần làm → việc của mình → biên bản.'),
        Q('Bạn muốn ghi lại thỏa thuận. Câu nào hợp?', 'Could we put this in writing?', [['Trust me, it’s fine.', 'Không rõ ràng.'], ['I’ll remember it.', 'Không đáng tin trong đàm phán.']], 'In writing = bằng văn bản.'),
        F('I’ll ___ the contract and send it by Friday.', 'draft', ['drift', 'draw'], '“Draft” = soạn thảo.'),
        Q('Nghe và chọn thời hạn gửi hợp đồng.', 'Thứ Sáu', ['Thứ Hai', 'Thứ Tư'], 'Lan nói “by Friday”.', { listen: 'I’ll draft the contract and send it to you by Friday.' }),
        O('Sắp xếp: “Mình sẽ gửi biên bản họp sau buổi họp.”', 'I’ll circulate the minutes after the meeting.'),
        P('Viết 4 câu tóm tắt một thỏa thuận (có thể tưởng tượng): thỏa thuận chính, việc của bạn, việc của đối tác và đề nghị ghi bằng văn bản.', [[/\b(to summarise|to sum up|we['’]?ve agreed|in summary)\b/i, 'Tóm tắt: To summarise, we’ve agreed…'], [/\b(i['’]?ll|i will)\s+\w+/i, 'Việc của bạn: I’ll draft…'], [/\b(your team|you['’]?ll|you will|they will)\b/i, 'Việc đối tác: Your team will…'], [/\b(in writing|put this in writing|minutes|confirm by email)\b/i, 'Văn bản: Could we put this in writing?']], 'To summarise, we’ve agreed on a one-year contract. I’ll draft it by Friday. Your team will confirm the delivery dates. Could we put this in writing?', 'Tóm tắt → việc của mình → việc đối tác → văn bản.', { minSentences: 4, uses: ['sowevagreed', 'writing'] })
      ])
  ],
  task: T({
    title: 'Họp mô phỏng và đi đến thỏa thuận',
    goal: 'Đưa đề xuất, thương lượng ưu tiên, xử lý bất đồng và chốt thỏa thuận.',
    scene: 'c42b',
    profile: ['Đề xuất: hợp đồng 2 năm, giá cố định năm đầu', 'Ưu tiên: giao hàng trong 3 ngày', 'Có thể nhượng bộ: giá cao hơn 5%', 'Không thể nhượng bộ: tiêu chuẩn an toàn', 'Thanh toán: 14 ngày'],
    setup: 'Bạn đại diện công ty đàm phán với nhà cung cấp. Hãy chọn câu bạn nói theo thẻ thông tin.',
    turns: [
      { npc: 'Thank you for coming. What are you proposing?', vi: 'Nhà cung cấp mời bạn đề xuất.', opts: [ok('I’d like to put forward a proposal for a two-year contract with a fixed price in the first year.', 'Đề xuất rõ ràng, đúng thẻ.'), mid('Two years contract. Fixed price.', 'Hiểu được nhưng thiếu cấu trúc.'), bad('We want a one-week trial only.', 'Thẻ ghi hợp đồng hai năm.')] },
      { npc: 'We need a five percent price increase.', vi: 'Nhà cung cấp yêu cầu tăng giá.', opts: [ok('We could accept that in exchange for delivery within three days.', 'Đổi chác hợp lý.'), bad('No increase at all. Take it or leave it.', 'Cứng nhắc, thẻ cho phép nhượng bộ 5%.'), mid('OK, five percent.', 'Nhượng bộ không đòi gì đổi lại.')] },
      { npc: 'Three days is difficult. Could you relax the safety standards?', vi: 'Nhà cung cấp đề nghị hạ tiêu chuẩn.', opts: [ok('I’m afraid the safety standards are non-negotiable, but we have some flexibility on the schedule.', 'Giữ giới hạn và đưa lựa chọn khác.'), bad('Sure, we can relax the safety standards.', 'Thẻ ghi tiêu chuẩn an toàn không thể nhượng bộ.'), mid('No.', 'Cụt và không mở đường.')] },
      { npc: 'We want payment within seven days.', vi: 'Nhà cung cấp muốn thanh toán nhanh.', opts: [ok('I understand your concern. Perhaps we could find a middle ground, say fourteen days?', 'Công nhận và đề xuất trung gian.'), mid('Seven days is bad.', 'Thẳng và thiếu giải thích.'), bad('We will pay in thirty days. End of discussion.', 'Cứng nhắc, khó đạt thỏa thuận.')] },
      { npc: 'Fourteen days is fine. Shall we confirm?', vi: 'Nhà cung cấp đồng ý.', opts: [ok('So, to summarise: two years, fixed price in year one, five percent increase, delivery in three days, payment in fourteen days. I’ll draft the contract by Friday.', 'Tóm tắt đầy đủ và cam kết.'), mid('OK, deal.', 'Thiếu tóm tắt và việc cần làm.'), bad('I need to ask my boss everything again.', 'Làm chậm thỏa thuận mà không cần thiết.')] }
    ],
    produce: P('Viết email 5–6 câu xác nhận thỏa thuận sau cuộc họp: tóm tắt điểm chính, việc của bạn, việc của đối tác và hạn.',
      [[/\b(to summarise|to sum up|we['’]?ve agreed|as agreed)\b/i, 'Tóm tắt: To summarise, we’ve agreed…'], [/\b(two[- ]year|fixed price|three days|fourteen days|payment)\b/i, 'Nêu điểm chính của thỏa thuận.'], [/\b(i['’]?ll|i will)\b/i, 'Việc của bạn: I’ll…'], [/\b(your team|you will|you['’]?ll)\b/i, 'Việc đối tác: Your team will…'], [/\bby (monday|tuesday|wednesday|thursday|friday|next)\b/i, 'Nêu hạn: by Friday.']],
      'To summarise, we’ve agreed on a two-year contract with a fixed price in the first year. Payment will be made in fourteen days. I’ll draft the contract and send it by Friday. Your team will confirm the delivery dates by Monday. Please let me know if anything is unclear.', 'Tóm tắt → điểm chính → việc của mình → việc đối tác → hạn.', { minSentences: 5 }),
    can: ['Tôi đưa được đề xuất rõ ràng và lịch sự.', 'Tôi thương lượng được ưu tiên bằng nhượng bộ có đi có lại.', 'Tôi xử lý được bất đồng và tìm điểm giữa.', 'Tôi nói điều khó nói một cách khéo léo.', 'Tôi chốt được thỏa thuận và các việc cần làm.']
  })
};

CONTENT['4.3'] = {
  story: 'Lan làm việc ở bộ phận hỗ trợ khách hàng. Gần đây có nhiều khiếu nại về phản hồi chậm. Cô cần giải thích quy trình hiện tại, phân tích nguyên nhân và đề xuất giải pháp cho nhóm.',
  lessons: [
    L('4.3.1', 'Mô tả quy trình', 'Tôi có thể mô tả một quy trình theo từng bước dùng câu bị động.', 'c43a',
      'Lan giải thích cho nhân viên mới cách xử lý một yêu cầu của khách hàng. Quy trình dùng nhiều câu bị động vì người làm không quan trọng bằng việc được làm.',
      [
        I('firstly', 'First of all, the request is logged in the system.', 'Trước hết, yêu cầu được ghi vào hệ thống.', 'i43_firstly', '“Is logged” = được ghi nhận. Bị động hiện tại cho quy trình.', { key: 'logged', sit: 'Bạn mô tả bước đầu: yêu cầu được ghi vào hệ thống.' }),
        I('assigned', 'It is then assigned to a team member.', 'Sau đó nó được giao cho một thành viên.', 'i43_assigned', '“Then” + bị động giúp nối các bước.', { key: 'assigned' }),
        I('reviewed', 'The details are reviewed, and any missing information is requested.', 'Chi tiết được xem xét và thông tin còn thiếu được yêu cầu bổ sung.', 'i43_reviewed', 'Hai bị động nối bằng “and”.', { key: 'reviewed' }),
        I('onceresolved', 'Once the issue has been resolved, the customer is notified.', 'Khi vấn đề đã được giải quyết, khách hàng được thông báo.', 'i43_onceresolved', '“Once + hiện tại hoàn thành bị động”.', { key: 'Once', sit: 'Bạn mô tả bước cuối: khi xong, khách được thông báo.' }),
        I('finally', 'Finally, the case is closed and a survey is sent.', 'Cuối cùng, hồ sơ được đóng và một khảo sát được gửi.', 'i43_finally', 'Bước cuối của quy trình.', { key: 'closed' }),
        I('takesabout', 'The whole process normally takes about two days.', 'Toàn bộ quy trình thường mất khoảng hai ngày.', 'i43_takesabout', '“Normally takes about…” = thường mất khoảng…', { key: 'takes about' })
      ],
      [
        D([
          ['Lan', 'Let me explain how we handle a customer request. First of all, the request is logged in the system.', 'Để mình giải thích cách chúng ta xử lý yêu cầu của khách. Trước hết, yêu cầu được ghi vào hệ thống.'],
          ['New', 'And then?', 'Rồi sao?'],
          ['Lan', 'It is then assigned to a team member. The details are reviewed, and any missing information is requested.', 'Nó được giao cho một thành viên. Chi tiết được xem xét và thông tin còn thiếu được yêu cầu.'],
          ['New', 'What happens at the end?', 'Cuối cùng thì sao?'],
          ['Lan', 'Once the issue has been resolved, the customer is notified. Finally, the case is closed and a survey is sent.', 'Khi vấn đề đã được giải quyết, khách được thông báo. Cuối cùng hồ sơ được đóng và khảo sát được gửi.'],
          ['New', 'How long does it take?', 'Mất bao lâu?'],
          ['Lan', 'The whole process normally takes about two days.', 'Toàn bộ quy trình thường mất khoảng hai ngày.']
        ], G('Quy trình thường mất bao lâu?', 'Khoảng hai ngày', ['Khoảng hai giờ', 'Khoảng hai tuần'], 'Lan nói “about two days”.')),
        PH(['firstly', 'assigned', 'reviewed', 'onceresolved', 'finally', 'takesabout']),
        OD('Sắp xếp các bước quy trình theo đúng thứ tự.', [['Lan', 'First, the request is logged.'], ['Lan', 'It is then assigned to a team member.'], ['Lan', 'The details are reviewed.'], ['Lan', 'Finally, the customer is notified.']], 'Ghi nhận → giao → xem xét → thông báo.'),
        F('The request ___ logged in the system. (be + log)', 'is', ['are', 'has'], 'Bị động hiện tại số ít: is logged.'),
        F('Once the issue has ___ resolved, the customer is notified.', 'been', ['be', 'being'], 'Hiện tại hoàn thành bị động: has been resolved.'),
        Q('Nghe và chọn bước đầu tiên.', 'Yêu cầu được ghi vào hệ thống', ['Khách được thông báo', 'Hồ sơ được đóng'], 'Lan nói “the request is logged in the system”.', { listen: 'First of all, the request is logged in the system.' }),
        O('Sắp xếp: “Toàn bộ quy trình thường mất khoảng hai ngày.”', 'The whole process normally takes about two days.'),
        P('Viết 4 câu mô tả một quy trình bạn biết (nộp hồ sơ, mua hàng online, xin visa…) bằng câu bị động.', [[/\b(first(ly)?|first of all|to begin)\b/i, 'Bắt đầu bằng First of all…'], [/\b(is|are)\s+\w+(ed|en|ne|wn|ht|ut|t)\b/i, 'Dùng bị động hiện tại: is submitted / are checked.'], [/\b(then|next|after that|once)\b/i, 'Nối bước: then / once…'], [/\b(finally|lastly|in the end)\b/i, 'Bước cuối: Finally, …']], 'First of all, the form is submitted online. Then it is checked by an officer. Once it has been approved, a confirmation is sent. Finally, the card is delivered.', 'Bước 1 → 2 → 3 → cuối.', { minSentences: 4, uses: ['firstly', 'finally'] })
      ]),

    L('4.3.2', 'Nguyên nhân và hệ quả', 'Tôi có thể nối nguyên nhân với kết quả bằng các cấu trúc khác nhau.', 'c43b',
      'Quản lý hỏi vì sao khách hàng phàn nàn nhiều. Lan nêu chuỗi nguyên nhân dẫn đến hệ quả.',
      [
        I('leadsto', 'Staff shortages lead to longer response times.', 'Thiếu nhân viên dẫn đến thời gian phản hồi lâu hơn.', 'i43_leadsto', '“Lead to” = dẫn đến.', { key: 'lead to', sit: 'Bạn nói thiếu nhân viên dẫn đến phản hồi chậm.' }),
        I('resultsin', 'Longer response times result in more complaints.', 'Thời gian phản hồi lâu dẫn đến nhiều khiếu nại hơn.', 'i43_resultsin', '“Result in” = dẫn đến (kết quả).', { key: 'result in' }),
        I('duetomanager', 'The delay is due to a new system that was introduced last month.', 'Sự chậm trễ là do một hệ thống mới được áp dụng tháng trước.', 'i43_duetomanager', '“Due to” + danh từ.', { key: 'due to' }),
        I('asaresult', 'As a result, many customers have stopped using the service.', 'Kết quả là nhiều khách hàng đã ngừng dùng dịch vụ.', 'i43_asaresult', '“As a result,” = do đó.', { key: 'As a result', sit: 'Bạn nêu kết quả: nhiều khách ngừng dùng dịch vụ.' }),
        I('thereforeso', 'Therefore, we need to act quickly.', 'Vì vậy, chúng ta cần hành động nhanh.', 'i43_thereforeso', '“Therefore” trang trọng hơn “so”.', { key: 'Therefore' }),
        I('causedby', 'The problem was caused by a lack of training.', 'Vấn đề do thiếu đào tạo.', 'i43_causedby', '“Be caused by” = do.', { key: 'caused by', sit: 'Bạn nêu nguyên nhân là thiếu đào tạo.' })
      ],
      [
        D([
          ['Manager', 'Why are we getting so many complaints?', 'Vì sao chúng ta nhận nhiều khiếu nại vậy?'],
          ['Lan', 'There’s a chain of causes. The delay is due to a new system that was introduced last month.', 'Có một chuỗi nguyên nhân. Sự chậm trễ là do hệ thống mới áp dụng tháng trước.'],
          ['Lan', 'Staff shortages lead to longer response times, and longer response times result in more complaints.', 'Thiếu nhân viên dẫn đến thời gian phản hồi lâu hơn, và thời gian phản hồi lâu dẫn đến nhiều khiếu nại hơn.'],
          ['Manager', 'And what’s the impact?', 'Và tác động là gì?'],
          ['Lan', 'As a result, many customers have stopped using the service. The problem was caused by a lack of training.', 'Kết quả là nhiều khách đã ngừng dùng dịch vụ. Vấn đề do thiếu đào tạo.'],
          ['Manager', 'Therefore, we need to act quickly.', 'Vì vậy, chúng ta cần hành động nhanh.']
        ], G('Vấn đề do đâu?', 'Thiếu đào tạo và hệ thống mới', ['Giá tăng', 'Khách đông'], 'Lan nói “caused by a lack of training” và “due to a new system”.')),
        PH(['leadsto', 'resultsin', 'duetomanager', 'asaresult', 'thereforeso', 'causedby']),
        M([['dẫn đến', 'lead to / result in'], ['do (danh từ)', 'due to'], ['do đó', 'as a result'], ['bị gây ra bởi', 'be caused by']], 'Nối cấu trúc nguyên nhân–kết quả với nghĩa.'),
        Q('Chọn câu đúng.', 'Staff shortages lead to longer response times.', [['Staff shortages leads longer response times.', 'Sai cấu trúc: lead to + danh từ.'], ['Staff shortages lead longer response times.', 'Thiếu “to”.']], 'Lead to + danh từ.'),
        F('The delay is ___ to a new system.', 'due', ['because', 'caused'], '“Due to” + danh từ.'),
        Q('Nghe và chọn nguyên nhân Lan nêu.', 'Thiếu đào tạo', ['Thiếu tiền', 'Thiếu khách'], 'Lan nói “a lack of training”.', { listen: 'The problem was caused by a lack of training.' }),
        O('Sắp xếp: “Kết quả là nhiều khách hàng đã ngừng dùng dịch vụ.”', 'As a result, many customers have stopped using the service.'),
        P('Viết 4 câu về một chuỗi nguyên nhân–hệ quả của một vấn đề thực tế (giao thông, môi trường, công việc): dùng lead to, result in, due to và as a result.', [[/\blead(s)? to\b/i, 'Dùng lead to.'], [/\bresult(s)? in\b/i, 'Dùng result in.'], [/\bdue to\b|\bcaused by\b/i, 'Dùng due to / caused by.'], [/\bas a result\b|\btherefore\b|\bconsequently\b/i, 'Dùng as a result / therefore.']], 'Heavy traffic leads to long delays. Long delays result in stress. This is due to poor public transport. As a result, many people drive.', 'Nguyên nhân → hệ quả liên tiếp.', { minSentences: 4, uses: ['leadsto', 'asaresult'] })
      ]),

    L('4.3.3', 'Phân tích vấn đề', 'Tôi có thể tách một vấn đề thành các yếu tố và xác định nguyên nhân gốc.', 'c43a',
      'Nhóm họp để tìm nguyên nhân gốc của phản hồi chậm. Lan chia vấn đề thành các yếu tố nhỏ và đặt câu hỏi để loại trừ.',
      [
        I('rootcause', 'To find the root cause, we should look at the data first.', 'Để tìm nguyên nhân gốc, chúng ta nên xem dữ liệu trước.', 'i43_rootcause', '“Root cause” = nguyên nhân gốc.', { key: 'root cause', sit: 'Bạn đề nghị xem dữ liệu trước để tìm nguyên nhân gốc.' }),
        I('contributing', 'There are several contributing factors.', 'Có một số yếu tố góp phần.', 'i43_contributing', '“Contributing factor” = yếu tố góp phần.', { key: 'contributing' }),
        I('rulesout', 'That rules out the possibility that the system is too slow.', 'Điều đó loại trừ khả năng hệ thống quá chậm.', 'i43_rulesout', '“Rule out” = loại trừ.', { key: 'rules out', sit: 'Bạn loại trừ một giả thuyết.' }),
        I('breakdown', 'If we break it down, there are three main areas.', 'Nếu chia nhỏ ra, có ba mảng chính.', 'i43_breakdown', '“Break down” = chia nhỏ.', { key: 'break' }),
        I('whatremains', 'What remains unclear is why the delays are worse on Mondays.', 'Điều còn chưa rõ là vì sao thứ Hai chậm hơn.', 'i43_whatremains', '“What remains unclear is…” nêu điều chưa biết.', { key: 'remains unclear', sit: 'Bạn nêu điều còn chưa rõ.' }),
        I('wehypothesis', 'One hypothesis is that weekend emails pile up.', 'Một giả thuyết là email cuối tuần dồn lại.', 'i43_wehypothesis', '“Hypothesis” = giả thuyết.', { key: 'hypothesis' })
      ],
      [
        D([
          ['Anna', 'Why are the delays worse on Mondays?', 'Vì sao thứ Hai chậm hơn?'],
          ['Lan', 'To find the root cause, we should look at the data first. If we break it down, there are three main areas: staffing, tools and training.', 'Để tìm nguyên nhân gốc, nên xem dữ liệu trước. Chia nhỏ ra thì có ba mảng: nhân sự, công cụ và đào tạo.'],
          ['Anna', 'Is the system too slow?', 'Hệ thống có quá chậm không?'],
          ['Lan', 'The data rules out that possibility. Response times are fast on other days.', 'Dữ liệu loại trừ khả năng đó. Các ngày khác phản hồi nhanh.'],
          ['Anna', 'So what’s the explanation?', 'Vậy giải thích là gì?'],
          ['Lan', 'One hypothesis is that weekend emails pile up. What remains unclear is how many staff are working on Mondays.', 'Một giả thuyết là email cuối tuần dồn lại. Điều còn chưa rõ là có bao nhiêu nhân viên làm thứ Hai.']
        ], G('Giả thuyết của Lan là gì?', 'Email cuối tuần dồn lại', ['Hệ thống chậm', 'Khách hàng tăng'], 'Lan nói “weekend emails pile up”.')),
        PH(['rootcause', 'contributing', 'rulesout', 'breakdown', 'whatremains', 'wehypothesis']),
        Q('Bạn muốn loại trừ một giả thuyết. Câu nào hợp?', 'The data rules out that possibility.', [['The data confirms that possibility.', 'Ngược nghĩa.'], ['The data is not data.', 'Vô nghĩa.']], 'Rule out = loại trừ.'),
        F('To find the root ___, we should look at the data.', 'cause', ['case', 'course'], '“Root cause” = nguyên nhân gốc.'),
        M([['nguyên nhân gốc', 'root cause'], ['yếu tố góp phần', 'contributing factor'], ['giả thuyết', 'hypothesis'], ['loại trừ', 'rule out']], 'Nối thuật ngữ phân tích với nghĩa.'),
        Q('Nghe và chọn ba mảng chính.', 'Nhân sự, công cụ, đào tạo', ['Giá, chất lượng, thời gian', 'Khách, nhân viên, quản lý'], 'Lan nói “staffing, tools and training”.', { listen: 'There are three main areas: staffing, tools and training.' }),
        O('Sắp xếp: “Điều còn chưa rõ là vì sao thứ Hai chậm hơn.”', 'What remains unclear is why the delays are worse on Mondays.'),
        P('Viết 4 câu phân tích một vấn đề (có thể tưởng tượng): chia nhỏ vấn đề, loại trừ một nguyên nhân, nêu giả thuyết và nêu điều chưa rõ.', [[/\b(break (it )?down|three (main )?areas|several (factors|causes)|contributing)\b/i, 'Chia nhỏ: If we break it down…'], [/\b(rules? out|can['’]?t be|is unlikely|not the (cause|problem))\b/i, 'Loại trừ: That rules out…'], [/\b(hypothesis|might be|could be|possibly)\b/i, 'Giả thuyết: One hypothesis is that…'], [/\b(remains unclear|we don['’]?t know|not (yet )?clear|unclear)\b/i, 'Điều chưa rõ: What remains unclear is…']], 'If we break it down, there are three areas. That rules out a technical fault. One hypothesis is that demand is higher on Mondays. What remains unclear is the staff numbers.', 'Chia nhỏ → loại trừ → giả thuyết → chưa rõ.', { minSentences: 4, uses: ['breakdown', 'rulesout'] })
      ]),

    L('4.3.4', 'Đề xuất giải pháp', 'Tôi có thể đề xuất giải pháp, so sánh lựa chọn và nêu rủi ro.', 'c43b',
      'Sau khi phân tích, Lan đề xuất hai giải pháp. Cô nêu ưu nhược điểm và gợi ý lựa chọn.',
      [
        I('onesolution', 'One possible solution is to hire temporary staff on Mondays.', 'Một giải pháp có thể là thuê nhân viên tạm thời vào thứ Hai.', 'i43_onesolution', '“One possible solution is to + V”.', { key: 'solution', sit: 'Bạn đề xuất thuê nhân viên tạm thời vào thứ Hai.' }),
        I('address', 'This would address the immediate problem, but not the underlying one.', 'Điều này giải quyết vấn đề trước mắt nhưng không giải quyết vấn đề gốc.', 'i43_address', '“Address” = giải quyết. “Underlying” = tiềm ẩn/gốc.', { key: 'address' }),
        I('alternatively', 'Alternatively, we could automate the first reply.', 'Cách khác, chúng ta có thể tự động hóa phản hồi đầu tiên.', 'i43_alternatively', '“Alternatively” = cách khác.', { key: 'Alternatively', sit: 'Bạn đề xuất cách khác là tự động hóa phản hồi đầu.' }),
        I('mitigate', 'This would help mitigate the risk of delays.', 'Điều này giúp giảm thiểu rủi ro chậm trễ.', 'i43_mitigate', '“Mitigate” = giảm nhẹ.', { key: 'mitigate' }),
        I('prosandcons', 'The main advantage is speed; the main drawback is cost.', 'Ưu điểm chính là tốc độ; nhược điểm chính là chi phí.', 'i43_prosandcons', '“Advantage / drawback” = ưu/nhược điểm.', { key: 'drawback', sit: 'Bạn nêu ưu và nhược điểm.' }),
        I('irecommend', 'On balance, I would recommend the second option.', 'Cân nhắc tổng thể, mình sẽ khuyến nghị lựa chọn thứ hai.', 'i43_irecommend', '“On balance” = cân nhắc tất cả.', { key: 'On balance' })
      ],
      [
        D([
          ['Manager', 'So what do you suggest?', 'Vậy bạn đề xuất gì?'],
          ['Lan', 'One possible solution is to hire temporary staff on Mondays. This would address the immediate problem, but not the underlying one.', 'Một giải pháp là thuê nhân viên tạm thời vào thứ Hai. Điều này giải quyết vấn đề trước mắt nhưng không phải vấn đề gốc.'],
          ['Manager', 'And the other option?', 'Còn lựa chọn khác?'],
          ['Lan', 'Alternatively, we could automate the first reply. The main advantage is speed; the main drawback is cost.', 'Cách khác, chúng ta có thể tự động hóa phản hồi đầu tiên. Ưu điểm là tốc độ; nhược điểm là chi phí.'],
          ['Manager', 'Which would you pick?', 'Bạn chọn cái nào?'],
          ['Lan', 'On balance, I would recommend the second option, as it would help mitigate the risk of delays.', 'Cân nhắc tổng thể, mình khuyến nghị lựa chọn thứ hai vì nó giúp giảm thiểu rủi ro chậm trễ.']
        ], G('Lan khuyến nghị lựa chọn nào?', 'Tự động hóa phản hồi đầu', ['Thuê nhân viên tạm thời', 'Không làm gì'], 'Lan nói “I would recommend the second option”, tức là tự động hóa.')),
        PH(['onesolution', 'address', 'alternatively', 'mitigate', 'prosandcons', 'irecommend']),
        Q('Bạn muốn đề xuất cách khác. Câu nào hợp?', 'Alternatively, we could automate the first reply.', [['Or maybe whatever.', 'Mơ hồ.'], ['We automate it. Done.', 'Cộc lốc.']], 'Alternatively + we could…'),
        F('The main ___ is speed; the main drawback is cost.', 'advantage', ['advertise', 'advice'], '“Advantage” đối lập “drawback”.'),
        M([['giải quyết', 'address'], ['giảm thiểu', 'mitigate'], ['cách khác', 'alternatively'], ['cân nhắc tổng thể', 'on balance']], 'Nối từ giải pháp với nghĩa.'),
        Q('Nghe và chọn ưu điểm chính.', 'Tốc độ', ['Chi phí', 'Chất lượng'], 'Lan nói “The main advantage is speed”.', { listen: 'The main advantage is speed; the main drawback is cost.' }),
        O('Sắp xếp: “Cân nhắc tổng thể, mình sẽ khuyến nghị lựa chọn thứ hai.”', 'On balance, I would recommend the second option.'),
        P('Viết 4 câu đề xuất giải pháp cho một vấn đề (có thể tưởng tượng): giải pháp A, giải pháp B, ưu/nhược điểm và khuyến nghị.', [[/\b(one (possible )?solution|one option|we could|option (a|one|1))\b/i, 'Giải pháp A: One possible solution is to…'], [/\b(alternatively|another option|option (b|two|2)|on the other hand)\b/i, 'Giải pháp B: Alternatively…'], [/\b(advantage|drawback|disadvantage|benefit|downside)\b/i, 'Ưu/nhược điểm: The main advantage is…'], [/\b(i would recommend|i['’]?d recommend|on balance|i suggest)\b/i, 'Khuyến nghị: On balance, I would recommend…']], 'One possible solution is to hire more staff. Alternatively, we could use software. The main advantage is speed, but the drawback is cost. On balance, I would recommend the software.', 'A → B → ưu/nhược → khuyến nghị.', { minSentences: 4, uses: ['onesolution', 'irecommend'] })
      ]),

    L('4.3.5', 'Giải thích cho người ngoài ngành', 'Tôi có thể giải thích một vấn đề kỹ thuật hoặc chuyên môn bằng ngôn ngữ đơn giản và ví von.', 'c43a',
      'Lan giải thích hệ thống phân loại yêu cầu cho một đồng nghiệp bên kinh doanh. Cô dùng so sánh và diễn đạt lại để dễ hiểu.',
      [
        I('simplyput', 'Simply put, the system sorts requests by how urgent they are.', 'Nói đơn giản, hệ thống sắp xếp yêu cầu theo mức độ khẩn cấp.', 'i43_simplyput', '“Simply put” = nói đơn giản.', { key: 'Simply put', sit: 'Bạn giải thích đơn giản cách hệ thống hoạt động.' }),
        I('likea', 'It works like a hospital emergency room: the most serious cases come first.', 'Nó hoạt động như phòng cấp cứu: ca nghiêm trọng nhất được xử lý trước.', 'i43_likea', 'So sánh/ẩn dụ giúp người ngoài ngành hiểu.', { key: 'like a', sit: 'Bạn dùng so sánh với phòng cấp cứu.' }),
        I('inotherwords', 'In other words, urgent requests don’t wait in the queue.', 'Nói cách khác, yêu cầu khẩn không phải xếp hàng chờ.', 'i43_inotherwords', '“In other words” = nói cách khác.', { key: 'In other words' }),
        I('whatthismeans', 'What this means for you is that complaints are answered faster.', 'Điều này có nghĩa với bạn là khiếu nại được trả lời nhanh hơn.', 'i43_whatthismeans', 'Nối kỹ thuật với lợi ích của người nghe.', { key: 'means for you' }),
        I('doesthatmake', 'Does that make sense, or should I explain it differently?', 'Như vậy có dễ hiểu không, hay mình nên giải thích khác đi?', 'i43_doesthatmake', 'Kiểm tra mức hiểu một cách thân thiện.', { key: 'make sense', sit: 'Bạn kiểm tra xem người nghe đã hiểu chưa.' }),
        I('Ihope', 'I hope that clears it up.', 'Mình hy vọng như vậy đã rõ hơn.', 'i43_Ihope', 'Kết thúc lời giải thích.', { key: 'clears it up' })
      ],
      [
        D([
          ['Ben', 'Lan, can you explain how the new request system works? I’m not very technical.', 'Lan, bạn giải thích hệ thống yêu cầu mới giúp mình nhé? Mình không rành kỹ thuật.'],
          ['Lan', 'Of course. Simply put, the system sorts requests by how urgent they are.', 'Dĩ nhiên. Nói đơn giản, hệ thống sắp xếp yêu cầu theo mức độ khẩn cấp.'],
          ['Ben', 'What do you mean?', 'Ý bạn là sao?'],
          ['Lan', 'It works like a hospital emergency room: the most serious cases come first. In other words, urgent requests don’t wait in the queue.', 'Nó hoạt động như phòng cấp cứu: ca nghiêm trọng nhất được xử lý trước. Nói cách khác, yêu cầu khẩn không phải xếp hàng.'],
          ['Ben', 'And what does that mean for my team?', 'Vậy điều đó có nghĩa gì với nhóm mình?'],
          ['Lan', 'What this means for you is that complaints are answered faster. Does that make sense?', 'Điều này có nghĩa với bạn là khiếu nại được trả lời nhanh hơn. Như vậy có dễ hiểu không?']
        ], G('Lan so sánh hệ thống với gì?', 'Phòng cấp cứu bệnh viện', ['Một siêu thị', 'Một thư viện'], 'Lan nói “like a hospital emergency room”.')),
        PH(['simplyput', 'likea', 'inotherwords', 'whatthismeans', 'doesthatmake', 'Ihope']),
        Q('Bạn muốn giải thích đơn giản cho người ngoài ngành. Câu mở đầu nào hợp?', 'Simply put, the system sorts requests by urgency.', [['The algorithm uses multi-factor priority scoring.', 'Quá chuyên môn.'], ['It’s complicated. You wouldn’t understand.', 'Thiếu tôn trọng.']], 'Dùng ngôn ngữ đơn giản.'),
        F('It works ___ a hospital emergency room.', 'like', ['as if', 'such'], '“Work like” = hoạt động như.'),
        Q('Nghe và chọn điều hệ thống làm.', 'Xử lý ca nghiêm trọng trước', ['Xử lý theo thứ tự đến', 'Xử lý ngẫu nhiên'], 'Lan nói “the most serious cases come first”.', { listen: 'It works like a hospital emergency room: the most serious cases come first.' }),
        M([['nói đơn giản', 'simply put'], ['nói cách khác', 'in other words'], ['điều này có nghĩa với bạn', 'what this means for you'], ['có dễ hiểu không', 'does that make sense']], 'Nối cụm giải thích với nghĩa.'),
        OD('Sắp xếp thành lời giải thích đơn giản.', [['Lan', 'Simply put, the system sorts requests by urgency.'], ['Lan', 'It works like a hospital emergency room.'], ['Lan', 'In other words, urgent requests come first.'], ['Lan', 'Does that make sense?']], 'Đơn giản hóa → so sánh → diễn đạt lại → kiểm tra hiểu.'),
        O('Sắp xếp: “Như vậy có dễ hiểu không, hay mình nên giải thích khác đi?”', 'Does that make sense, or should I explain it differently?'),
        P('Viết 4 câu giải thích một khái niệm chuyên môn (của công việc hoặc sở thích) cho người ngoài ngành: nói đơn giản, so sánh, nói cách khác và kiểm tra hiểu.', [[/\b(simply put|basically|in simple terms|put simply)\b/i, 'Nói đơn giản: Simply put, …'], [/\b(it['’]?s like|works like|similar to|think of it as|imagine)\b/i, 'So sánh: It works like…'], [/\b(in other words|that is to say|what this means)\b/i, 'Diễn đạt lại: In other words…'], [/\b(make sense|clear|follow|understand)\b.*\?/i, 'Kiểm tra: Does that make sense?']], 'Simply put, a budget is a plan for your money. It works like a map for spending. In other words, you decide where the money goes. Does that make sense?', 'Đơn giản → so sánh → diễn đạt lại → kiểm tra.', { minSentences: 4, uses: ['simplyput', 'doesthatmake'] })
      ])
  ],
  task: T({
    title: 'Giải thích quy trình hoặc phân tích một vấn đề',
    goal: 'Mô tả quy trình, phân tích nguyên nhân, đề xuất giải pháp và giải thích cho người ngoài ngành.',
    scene: 'c43b',
    profile: ['Vấn đề: phản hồi khách hàng chậm, đặc biệt thứ Hai', 'Quy trình: ghi nhận → giao việc → xem xét → xử lý → thông báo → đóng hồ sơ', 'Nguyên nhân: thiếu nhân viên, hệ thống mới, thiếu đào tạo', 'Giải pháp: nhân viên tạm thời / tự động hóa phản hồi đầu', 'Khuyến nghị: tự động hóa'],
    setup: 'Anna (quản lý) muốn hiểu vấn đề. Hãy dùng thẻ thông tin để giải thích.',
    turns: [
      { npc: 'Could you walk me through the current process?', vi: 'Anna hỏi quy trình hiện tại.', opts: [ok('First of all, the request is logged in the system. It is then assigned to a team member, reviewed, and finally the customer is notified.', 'Mô tả đủ các bước bằng bị động.'), mid('Request, team, customer.', 'Hiểu được nhưng thiếu động từ.'), bad('Nothing happens until the customer calls again.', 'Không đúng thẻ.')] },
      { npc: 'Why are we getting so many complaints?', vi: 'Anna hỏi nguyên nhân.', opts: [ok('Staff shortages lead to longer response times, which result in more complaints. It’s also due to a new system.', 'Chuỗi nguyên nhân–hệ quả rõ.'), bad('Customers are just impatient.', 'Đổ lỗi, không có cơ sở.'), mid('Staff not enough.', 'Thiếu cấu trúc.')] },
      { npc: 'Why is Monday the worst day?', vi: 'Anna hỏi về thứ Hai.', opts: [ok('One hypothesis is that weekend emails pile up. What remains unclear is how many staff work on Mondays.', 'Giả thuyết + điều chưa rõ.'), mid('I don’t know.', 'Trung thực nhưng cụt.'), bad('Mondays are always bad everywhere, so nothing can be done.', 'Bỏ cuộc, không phân tích.')] },
      { npc: 'What do you suggest we do?', vi: 'Anna hỏi giải pháp.', opts: [ok('One option is to hire temporary staff; alternatively, we could automate the first reply. On balance, I’d recommend automation.', 'Hai phương án và khuyến nghị.'), mid('Automate.', 'Quá ngắn.'), bad('We should do nothing.', 'Không phù hợp.')] },
      { npc: 'I’m not technical. What does “automating the first reply” mean?', vi: 'Anna xin giải thích đơn giản.', opts: [ok('Simply put, the system sends an immediate acknowledgement. In other words, customers know we received their request. Does that make sense?', 'Giải thích đơn giản và kiểm tra hiểu.'), mid('A robot replies first.', 'Đơn giản nhưng thiếu rõ ràng.'), bad('It uses a machine-learning classifier on tokenised text.', 'Quá chuyên môn cho người ngoài ngành.')] }
    ],
    produce: P('Viết báo cáo ngắn 5–6 câu: mô tả quy trình, nêu nguyên nhân, đề xuất giải pháp và giải thích đơn giản.',
      [[/\b(is|are)\s+\w+(ed|en|ne|wn|ht|ut|t)\b/i, 'Dùng bị động để mô tả quy trình.'], [/\b(lead(s)? to|result(s)? in|due to|caused by|as a result)\b/i, 'Nêu nguyên nhân–hệ quả.'], [/\b(one (possible )?solution|alternatively|i would recommend|on balance)\b/i, 'Đề xuất giải pháp.'], [/\b(simply put|in other words|it works like)\b/i, 'Giải thích đơn giản.']],
      'First, the request is logged in the system. It is then assigned to a team member. Staff shortages lead to longer response times. One possible solution is to automate the first reply. On balance, I would recommend this option. Simply put, customers will receive an immediate response.', 'Quy trình → nguyên nhân → giải pháp → giải thích đơn giản.', { minSentences: 5 }),
    can: ['Tôi mô tả được quy trình bằng câu bị động.', 'Tôi nối được nguyên nhân với hệ quả.', 'Tôi phân tích được vấn đề và nêu giả thuyết.', 'Tôi đề xuất và so sánh được giải pháp.', 'Tôi giải thích được khái niệm cho người ngoài ngành.']
  })
};
