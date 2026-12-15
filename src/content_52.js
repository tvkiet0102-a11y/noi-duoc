/* C1: 5.4 Cộng tác và xử lý bất đồng · 5.5 Tổng hợp thông tin và dự án cuối lộ trình */
CONTENT['5.4'] = {
  story: 'Lan điều phối cuộc họp nhóm gồm bốn người, mỗi người có ưu tiên khác nhau: Tom muốn tốc độ, Sara muốn chất lượng, Ben lo ngân sách. Nhiệm vụ của Lan là dẫn nhóm đến một quyết định mà ai cũng chấp nhận được.',
  lessons: [
    L('5.4.1', 'Mở họp và đặt khung', 'Tôi có thể mở cuộc họp, nêu mục tiêu, quy tắc và thời gian.', 'c54a',
      'Một cuộc họp tốt bắt đầu bằng khung rõ: mục tiêu, thời gian, cách đưa ra quyết định. Lan mở họp trong hai phút.',
      [
        I('purposeofmeeting', 'The purpose of today’s meeting is to agree on a launch date.', 'Mục đích buổi họp hôm nay là thống nhất ngày ra mắt.', 'i54_purposeofmeeting', 'Nêu mục tiêu cụ thể.', { key: 'purpose', sit: 'Bạn mở họp bằng cách nêu mục tiêu.' }),
        I('timeframe', 'We have forty-five minutes, so I’ll keep us on track.', 'Chúng ta có bốn mươi lăm phút, nên mình sẽ giữ tiến độ.', 'i54_timeframe', '“Keep on track” = giữ đúng hướng.', { key: 'on track' }),
        I('groundrules', 'Let’s agree a few ground rules: one speaker at a time, and no interruptions.', 'Hãy thống nhất vài quy tắc: mỗi lần một người nói, không ngắt lời.', 'i54_groundrules', '“Ground rules” = quy tắc chung.', { key: 'ground rules', sit: 'Bạn đề xuất quy tắc cuộc họp.' }),
        I('decide', 'We’ll aim to decide by consensus, but if we can’t, I’ll make the final call.', 'Chúng ta cố quyết định bằng đồng thuận, nếu không được mình sẽ chốt.', 'i54_decide', '“By consensus” = bằng đồng thuận.', { key: 'consensus' }),
        I('anyobjection', 'Is everyone comfortable with that approach?', 'Mọi người thấy ổn với cách làm đó không?', 'i54_anyobjection', 'Kiểm tra sự đồng ý.', { key: 'comfortable', sit: 'Bạn kiểm tra mọi người có đồng ý cách làm không.' }),
        I('firstitem', 'Let’s begin with the first item on the agenda.', 'Hãy bắt đầu với mục đầu tiên trong chương trình.', 'i54_firstitem', '“Agenda” = chương trình họp.', { key: 'agenda' })
      ],
      [
        D([
          ['Lan', 'Thanks for coming. The purpose of today’s meeting is to agree on a launch date.', 'Cảm ơn đã đến. Mục đích hôm nay là thống nhất ngày ra mắt.'],
          ['Lan', 'We have forty-five minutes, so I’ll keep us on track. Let’s agree a few ground rules: one speaker at a time, and no interruptions.', 'Chúng ta có 45 phút nên mình sẽ giữ tiến độ. Hãy thống nhất vài quy tắc: mỗi lần một người nói, không ngắt lời.'],
          ['Lan', 'We’ll aim to decide by consensus, but if we can’t, I’ll make the final call.', 'Ta cố quyết bằng đồng thuận, nếu không được mình sẽ chốt.'],
          ['Lan', 'Is everyone comfortable with that approach?', 'Mọi người ổn với cách làm đó không?'],
          ['Tom', 'Fine by me.', 'Mình ổn.'],
          ['Lan', 'Great. Let’s begin with the first item on the agenda.', 'Tốt. Hãy bắt đầu với mục đầu tiên.']
        ], G('Mục đích buổi họp là gì?', 'Thống nhất ngày ra mắt', ['Chọn nhân sự', 'Báo cáo doanh thu'], 'Lan nói “agree on a launch date”.')),
        PH(['purposeofmeeting', 'timeframe', 'groundrules', 'decide', 'anyobjection', 'firstitem']),
        OD('Sắp xếp thành phần mở họp.', [['Lan', 'The purpose of today’s meeting is to agree on a launch date.'], ['Lan', 'Let’s agree a few ground rules.'], ['Lan', 'Is everyone comfortable with that approach?'], ['Lan', 'Let’s begin with the first item on the agenda.']], 'Mục đích → quy tắc → kiểm tra → mục đầu.'),
        M([['mục đích', 'purpose'], ['quy tắc chung', 'ground rules'], ['đồng thuận', 'consensus'], ['chương trình họp', 'agenda']], 'Nối từ họp với nghĩa.'),
        F('We’ll aim to decide by ___, but if we can’t, I’ll make the final call.', 'consensus', ['concern', 'consent to'], '“By consensus” = bằng đồng thuận.'),
        Q('Nghe và chọn thời lượng buổi họp.', '45 phút', ['15 phút', '90 phút'], 'Lan nói “forty-five minutes”.', { listen: 'We have forty-five minutes, so I’ll keep us on track.' }),
        O('Sắp xếp: “Mọi người thấy ổn với cách làm đó không?”', 'Is everyone comfortable with that approach?'),
        P('Viết 4 câu mở một cuộc họp bạn điều phối: mục đích, thời gian, quy tắc và kiểm tra sự đồng ý.', [[/\b(purpose|goal|aim|objective)\b/i, 'Mục đích: The purpose of today’s meeting is…'], [/\b(minutes|hour|on track|time)\b/i, 'Thời gian: We have forty-five minutes.'], [/\b(ground rules|one (speaker|person) at a time|no interruptions)\b/i, 'Quy tắc: ground rules.'], [/\b(comfortable|happy with|any objections|agree)\b.*\?/i, 'Kiểm tra: Is everyone comfortable with that?']], 'The purpose of today’s meeting is to choose a supplier. We have thirty minutes, so I’ll keep us on track. Let’s agree on ground rules: one person at a time. Is everyone comfortable with that?', 'Mở họp rõ ràng.', { minSentences: 4, uses: ['purposeofmeeting', 'anyobjection'] })
      ]),

    L('5.4.2', 'Mời người ít nói và làm rõ ưu tiên', 'Tôi có thể mời mọi người tham gia và hiểu ưu tiên thật của từng người.', 'c54b',
      'Ben im lặng, Tom nói nhiều. Lan mời Ben nói và hỏi để hiểu điều mỗi người thật sự cần, không chỉ lập trường họ nêu.',
      [
        I('invite', 'Ben, we haven’t heard from you yet. What’s your take?', 'Ben, chúng tôi chưa nghe bạn. Bạn nghĩ sao?', 'i54_invite', '“What’s your take?” = bạn thấy sao?', { key: 'your take', sit: 'Bạn mời một người ít nói phát biểu.' }),
        I('whatsmost', 'What matters most to you in this decision?', 'Điều gì quan trọng nhất với bạn trong quyết định này?', 'i54_whatsmost', 'Hỏi ưu tiên thật.', { key: 'matters most', sit: 'Bạn hỏi ưu tiên chính của ai đó.' }),
        I('reallyneed', 'What do you actually need, beyond what you’re asking for?', 'Điều bạn thật sự cần là gì, ngoài điều bạn đang yêu cầu?', 'i54_reallyneed', 'Đi từ lập trường đến nhu cầu.', { key: 'actually need' }),
        I('checkunderstanding', 'Let me check I’ve understood: your main concern is cost, not speed.', 'Để mình kiểm tra: mối quan ngại chính của bạn là chi phí, không phải tốc độ.', 'i54_checkunderstanding', 'Diễn đạt lại để xác nhận.', { key: 'understood', sit: 'Bạn diễn đạt lại để kiểm tra hiểu.' }),
        I('give', 'Tom, could you give Ben a moment to finish?', 'Tom, bạn để Ben nói hết nhé?', 'i54_give', 'Điều phối người nói nhiều.', { key: 'give Ben a moment', sit: 'Bạn nhắc người nói nhiều nhường lượt.' }),
        I('thankyou', 'Thanks, that’s really helpful context.', 'Cảm ơn, đó là bối cảnh rất hữu ích.', 'i54_thankyou', 'Ghi nhận đóng góp.', { key: 'helpful context' })
      ],
      [
        D([
          ['Tom', 'We have to launch in March. Speed is everything. And honestly —', 'Chúng ta phải ra mắt tháng Ba. Tốc độ là tất cả. Và thật ra —'],
          ['Lan', 'Tom, could you give Ben a moment to finish? Ben, we haven’t heard from you yet. What’s your take?', 'Tom, bạn để Ben nói chút nhé? Ben, chúng tôi chưa nghe bạn. Bạn nghĩ sao?'],
          ['Ben', 'I’m worried about the budget. Rushing could cost us twice as much.', 'Mình lo ngân sách. Vội có thể tốn gấp đôi.'],
          ['Lan', 'Let me check I’ve understood: your main concern is cost, not speed. What matters most to you in this decision?', 'Để mình kiểm tra: mối quan ngại chính của bạn là chi phí, không phải tốc độ. Điều gì quan trọng nhất với bạn?'],
          ['Ben', 'Staying within the approved budget.', 'Ở trong ngân sách đã duyệt.'],
          ['Lan', 'Thanks, that’s really helpful context.', 'Cảm ơn, đó là bối cảnh rất hữu ích.']
        ], G('Ben quan ngại điều gì?', 'Ngân sách', ['Tốc độ', 'Chất lượng'], 'Ben nói “worried about the budget”.')),
        PH(['invite', 'whatsmost', 'reallyneed', 'checkunderstanding', 'give', 'thankyou']),
        Q('Một người nói nhiều làm người khác không chen được. Câu nào điều phối khéo?', 'Tom, could you give Ben a moment to finish?', [['Tom, be quiet.', 'Thô lỗ.'], ['Ignore Tom.', 'Không xử lý.']], 'Nhường lượt lịch sự.'),
        Q('Bạn muốn biết nhu cầu thật, không chỉ yêu cầu. Câu nào hợp?', 'What do you actually need, beyond what you’re asking for?', [['Why are you being difficult?', 'Phán xét.'], ['Just tell me yes or no.', 'Đóng cuộc đối thoại.']], 'Đi từ lập trường đến nhu cầu.'),
        F('Ben, we haven’t heard from you ___. What’s your take?', 'yet', ['already', 'still'], '“Haven’t… yet”.'),
        Q('Nghe và chọn điều Ben cần.', 'Ở trong ngân sách đã duyệt', ['Ra mắt sớm', 'Chất lượng cao hơn'], 'Ben nói “Staying within the approved budget”.', { listen: 'Staying within the approved budget.' }),
        O('Sắp xếp: “Điều gì quan trọng nhất với bạn trong quyết định này?”', 'What matters most to you in this decision?'),
        P('Viết 4 câu điều phối: mời người ít nói, nhắc người nói nhiều nhường lượt, hỏi ưu tiên chính và diễn đạt lại để kiểm tra hiểu.', [[/\b(haven['’]?t heard from|what['’]?s your take|what do you think)\b/i, 'Mời người ít nói.'], [/\b(give .* (a moment|a chance)|let .* finish|could you (let|give))\b/i, 'Nhường lượt.'], [/\b(matters most|most important|priority|actually need)\b/i, 'Hỏi ưu tiên.'], [/\b(let me check|if i['’]?ve understood|so (you['’]?re|your)|what i hear)\b/i, 'Kiểm tra hiểu.']], 'We haven’t heard from Sara yet. Could you give her a moment to finish? What matters most to you? Let me check I’ve understood: quality is your priority.', 'Điều phối công bằng.', { minSentences: 4, uses: ['invite', 'checkunderstanding'] })
      ]),

    L('5.4.3', 'Tóm lược để hạ nhiệt', 'Tôi có thể tóm lược các lập trường để làm dịu căng thẳng và mở đường cho giải pháp.', 'c54a',
      'Tom và Sara cãi nhau. Lan chen vào, tóm lược khách quan quan điểm của cả hai và chuyển cuộc thảo luận sang tìm giải pháp.',
      [
        I('letmesummarise', 'Let me summarise where I think we are.', 'Để mình tóm tắt xem chúng ta đang ở đâu.', 'i54_letmesummarise', 'Tóm lược giữa họp.', { key: 'summarise', sit: 'Bạn chen vào để tóm lược khi nhóm đang cãi nhau.' }),
        I('onesidesays', 'Tom, you’re saying that speed is critical because of the competition.', 'Tom, bạn nói tốc độ quan trọng vì đối thủ.', 'i54_onesidesays', 'Diễn đạt lại lập trường.', { key: 'you’re saying' }),
        I('othersides', 'Sara, you’re concerned that rushing will damage quality.', 'Sara, bạn lo vội vàng sẽ làm giảm chất lượng.', 'i54_othersides', 'Diễn đạt lại lập trường khác.', { key: 'you’re concerned' }),
        I('bothvalid', 'Both points are valid, and they’re not mutually exclusive.', 'Cả hai ý đều có lý và không loại trừ nhau.', 'i54_bothvalid', '“Mutually exclusive” = loại trừ lẫn nhau.', { key: 'mutually exclusive', sit: 'Bạn chỉ ra hai quan điểm không nhất thiết loại trừ nhau.' }),
        I('commongoal', 'It sounds like we all want a successful launch.', 'Nghe như chúng ta đều muốn ra mắt thành công.', 'i54_commongoal', 'Tìm mục tiêu chung.', { key: 'successful launch' }),
        I('wayforward', 'So the question is how we can move quickly without cutting corners.', 'Vậy câu hỏi là làm sao nhanh mà không làm ẩu.', 'i54_wayforward', 'Đặt lại khung thành bài toán chung.', { key: 'without cutting corners', sit: 'Bạn đặt lại vấn đề thành bài toán chung.' })
      ],
      [
        D([
          ['Tom', 'If we wait, our competitors will beat us!', 'Nếu ta chờ, đối thủ sẽ vượt mặt!'],
          ['Sara', 'And if we rush, we’ll ship something broken!', 'Và nếu ta vội, ta sẽ giao thứ lỗi!'],
          ['Lan', 'Let me summarise where I think we are. Tom, you’re saying that speed is critical because of the competition.', 'Để mình tóm tắt. Tom, bạn nói tốc độ quan trọng vì đối thủ.'],
          ['Lan', 'Sara, you’re concerned that rushing will damage quality. Both points are valid, and they’re not mutually exclusive.', 'Sara, bạn lo vội vàng làm giảm chất lượng. Cả hai ý đều có lý và không loại trừ nhau.'],
          ['Lan', 'It sounds like we all want a successful launch. So the question is how we can move quickly without cutting corners.', 'Nghe như ai cũng muốn ra mắt thành công. Vậy câu hỏi là làm sao nhanh mà không làm ẩu.'],
          ['Tom', 'That’s a fair way to put it.', 'Nói vậy cũng công bằng.']
        ], G('Câu hỏi chung Lan nêu là gì?', 'Làm sao nhanh mà không làm ẩu', ['Ai đúng', 'Ai chịu trách nhiệm'], 'Lan nói “move quickly without cutting corners”.')),
        PH(['letmesummarise', 'onesidesays', 'othersides', 'bothvalid', 'commongoal', 'wayforward']),
        Q('Hai người đang cãi nhau. Lan nên làm gì?', 'Tóm lược khách quan cả hai quan điểm', ['Chọn một bên', 'Im lặng'], 'Tóm lược giúp hạ nhiệt.'),
        F('Both points are valid, and they’re not mutually ___.', 'exclusive', ['excluding', 'excuse'], '“Mutually exclusive” = loại trừ nhau.'),
        M([['tóm tắt', 'let me summarise'], ['diễn đạt lại lập trường', 'you’re saying that…'], ['mục tiêu chung', 'we all want…'], ['không loại trừ nhau', 'not mutually exclusive']], 'Nối cụm điều phối với chức năng.'),
        Q('Nghe và chọn điều Lan nhận xét về hai quan điểm.', 'Cả hai đều có lý', ['Chỉ Tom đúng', 'Chỉ Sara đúng'], 'Lan nói “Both points are valid”.', { listen: 'Both points are valid, and they’re not mutually exclusive.' }),
        O('Sắp xếp: “Nghe như chúng ta đều muốn ra mắt thành công.”', 'It sounds like we all want a successful launch.'),
        P('Viết 4 câu tóm lược một bất đồng: báo hiệu tóm lược, diễn đạt lại lập trường của hai người, chỉ ra mục tiêu chung và đặt lại bài toán.', [[/\b(let me summari[sz]e|to summari[sz]e|if i may summari[sz]e)\b/i, 'Báo hiệu: Let me summarise…'], [/\b(you['’]?re saying|you feel|you believe|you want)\b/i, 'Diễn đạt lại: You’re saying that…'], [/\b(we all want|common (goal|ground)|shared goal|both want)\b/i, 'Mục tiêu chung.'], [/\b(the question is|how can we|how we can)\b/i, 'Đặt lại bài toán: So the question is how we can…']], 'Let me summarise. Tom, you’re saying that speed matters. Sara, you’re worried about quality. We all want a good result, so the question is how we can achieve both.', 'Tóm lược khách quan.', { minSentences: 4, uses: ['letmesummarise', 'wayforward'] })
      ]),

    L('5.4.4', 'Thương lượng giải pháp có đi có lại', 'Tôi có thể dẫn nhóm đề xuất các phương án kết hợp ưu tiên của nhiều người.', 'c54b',
      'Lan dẫn nhóm đưa ra phương án giữ tốc độ nhưng có kiểm soát chất lượng và chi phí. Mỗi người nhượng một chút để được một chút.',
      [
        I('options', 'Let’s brainstorm some options that address everyone’s priorities.', 'Hãy cùng nghĩ vài phương án đáp ứng ưu tiên của mọi người.', 'i54_options', '“Brainstorm” = động não.', { key: 'brainstorm', sit: 'Bạn mời nhóm động não phương án.' }),
        I('phased', 'What if we launched in phases, starting with a limited release?', 'Nếu ra mắt theo giai đoạn, bắt đầu bằng bản giới hạn thì sao?', 'i54_phased', '“In phases” = theo giai đoạn.', { key: 'phases' }),
        I('tradeoff2', 'That would mean Tom gets speed, and Sara gets a controlled test.', 'Như vậy Tom có tốc độ còn Sara có thử nghiệm có kiểm soát.', 'i54_tradeoff2', 'Nêu ai nhận gì.', { key: 'would mean', sit: 'Bạn nêu ai nhận được gì từ phương án.' }),
        I('whatwouldyou', 'What would you need to see in order to support this?', 'Bạn cần thấy gì để ủng hộ phương án này?', 'i54_whatwouldyou', 'Hỏi điều kiện ủng hộ.', { key: 'need to see' }),
        I('iwouldbeable', 'I could live with that, provided we review the results after a month.', 'Mình chấp nhận được, miễn là chúng ta xem lại kết quả sau một tháng.', 'i54_iwouldbeable', '“Provided” = miễn là.', { key: 'provided', sit: 'Bạn chấp nhận với điều kiện xem lại sau một tháng.' }),
        I('anyobjections', 'Are there any objections to going with this option?', 'Có phản đối nào khi chọn phương án này không?', 'i54_anyobjections', 'Kiểm tra đồng thuận.', { key: 'objections' })
      ],
      [
        D([
          ['Lan', 'Let’s brainstorm some options that address everyone’s priorities.', 'Hãy động não các phương án đáp ứng ưu tiên của mọi người.'],
          ['Ben', 'What if we launched in phases, starting with a limited release?', 'Nếu ra mắt theo giai đoạn, bắt đầu bằng bản giới hạn thì sao?'],
          ['Lan', 'That would mean Tom gets speed, and Sara gets a controlled test. Ben, it also keeps costs down.', 'Như vậy Tom có tốc độ, Sara có thử nghiệm có kiểm soát. Ben, nó cũng giữ chi phí thấp.'],
          ['Lan', 'Sara, what would you need to see in order to support this?', 'Sara, bạn cần thấy gì để ủng hộ?'],
          ['Sara', 'I could live with that, provided we review the results after a month.', 'Mình chấp nhận được, miễn là xem lại kết quả sau một tháng.'],
          ['Lan', 'Are there any objections to going with this option?', 'Có phản đối nào khi chọn phương án này không?']
        ], G('Sara chấp nhận với điều kiện nào?', 'Xem lại kết quả sau một tháng', ['Ra mắt ngay', 'Tăng ngân sách'], 'Sara nói “provided we review the results after a month”.')),
        PH(['options', 'phased', 'tradeoff2', 'whatwouldyou', 'iwouldbeable', 'anyobjections']),
        OD('Sắp xếp thành đoạn tìm giải pháp.', [['Lan', 'Let’s brainstorm some options.'], ['Ben', 'What if we launched in phases?'], ['Lan', 'That would mean everyone gets something.'], ['Sara', 'I could live with that, provided we review it.']], 'Động não → đề xuất → nêu lợi ích → chấp nhận có điều kiện.'),
        Q('Bạn muốn biết điều kiện để ai đó ủng hộ. Câu nào hợp?', 'What would you need to see in order to support this?', [['Why won’t you agree?', 'Gây phòng thủ.'], ['Just agree.', 'Ép buộc.']], 'Hỏi điều kiện ủng hộ.'),
        F('I could live with that, ___ we review the results after a month.', 'provided', ['although', 'unless'], '“Provided” = miễn là.'),
        Q('Nghe và chọn đề xuất của Ben.', 'Ra mắt theo giai đoạn', ['Hoãn lại', 'Tăng giá'], 'Ben nói “launched in phases”.', { listen: 'What if we launched in phases, starting with a limited release?' }),
        O('Sắp xếp: “Có phản đối nào khi chọn phương án này không?”', 'Are there any objections to going with this option?'),
        P('Viết 4 câu dẫn nhóm tìm giải pháp: mời động não, đề xuất một phương án, nêu ai nhận được gì và kiểm tra phản đối.', [[/\b(brainstorm|let['’]?s think|options)\b/i, 'Mời động não.'], [/\b(what if we|how about|we could|one option is)\b/i, 'Đề xuất: What if we…?'], [/\b(that would mean|which means|this way)\b/i, 'Nêu lợi ích: That would mean…'], [/\b(any objections|anyone (object|disagree)|are we (all )?(happy|comfortable))\b/i, 'Kiểm tra phản đối.']], 'Let’s brainstorm some options. What if we launched in phases? That would mean everyone gets something. Are there any objections?', 'Giải pháp có đi có lại.', { minSentences: 4, uses: ['options', 'anyobjections'] })
      ]),

    L('5.4.5', 'Chốt quyết định và việc cần làm', 'Tôi có thể ghi nhận quyết định, giao việc và nêu cách theo dõi.', 'c54a',
      'Nhóm đã đồng ý. Lan ghi nhận quyết định, giao việc cho từng người, đặt hạn và hẹn họp rà soát.',
      [
        I('decisionmade', 'So, the decision is to launch in phases, starting in March.', 'Vậy quyết định là ra mắt theo giai đoạn, bắt đầu từ tháng Ba.', 'i54_decisionmade', 'Nêu quyết định rõ ràng.', { key: 'the decision is', sit: 'Bạn nêu quyết định cuối cùng.' }),
        I('ownership', 'Tom, could you take ownership of the release plan by Friday?', 'Tom, bạn nhận trách nhiệm kế hoạch phát hành trước thứ Sáu nhé?', 'i54_ownership', '“Take ownership” = nhận trách nhiệm.', { key: 'ownership', sit: 'Bạn giao việc cho một người kèm hạn.' }),
        I('dependson', 'Sara will define the test criteria, and Ben will confirm the budget.', 'Sara sẽ xác định tiêu chí thử nghiệm, Ben xác nhận ngân sách.', 'i54_dependson', 'Giao việc song song.', { key: 'criteria' }),
        I('followup', 'Let’s reconvene in two weeks to review progress.', 'Hãy họp lại sau hai tuần để rà soát tiến độ.', 'i54_followup', '“Reconvene” = họp lại.', { key: 'reconvene', sit: 'Bạn hẹn họp rà soát.' }),
        I('minutes2', 'I’ll circulate a summary of decisions and actions by end of day.', 'Mình sẽ gửi tóm tắt quyết định và việc cần làm trước cuối ngày.', 'i54_minutes2', 'Cam kết gửi biên bản.', { key: 'circulate' }),
        I('closing', 'Thank you all. I think that was a productive discussion.', 'Cảm ơn mọi người. Mình nghĩ đó là một cuộc thảo luận hiệu quả.', 'i54_closing', 'Kết họp.', { key: 'productive' })
      ],
      [
        D([
          ['Lan', 'So, the decision is to launch in phases, starting in March.', 'Vậy quyết định là ra mắt theo giai đoạn, bắt đầu từ tháng Ba.'],
          ['Lan', 'Tom, could you take ownership of the release plan by Friday?', 'Tom, bạn nhận kế hoạch phát hành trước thứ Sáu nhé?'],
          ['Tom', 'Sure, I’ll have it ready.', 'Được, mình sẽ chuẩn bị xong.'],
          ['Lan', 'Sara will define the test criteria, and Ben will confirm the budget.', 'Sara xác định tiêu chí thử nghiệm, Ben xác nhận ngân sách.'],
          ['Lan', 'Let’s reconvene in two weeks to review progress. I’ll circulate a summary of decisions and actions by end of day.', 'Hãy họp lại sau hai tuần để rà soát. Mình sẽ gửi tóm tắt trước cuối ngày.'],
          ['Lan', 'Thank you all. I think that was a productive discussion.', 'Cảm ơn mọi người. Đó là một cuộc thảo luận hiệu quả.']
        ], G('Khi nào nhóm họp lại?', 'Sau hai tuần', ['Sau hai ngày', 'Sau hai tháng'], 'Lan nói “reconvene in two weeks”.')),
        PH(['decisionmade', 'ownership', 'dependson', 'followup', 'minutes2', 'closing']),
        OD('Sắp xếp thành phần chốt họp.', [['Lan', 'So, the decision is to launch in phases.'], ['Lan', 'Tom, could you take ownership of the release plan by Friday?'], ['Lan', 'Let’s reconvene in two weeks.'], ['Lan', 'I’ll circulate a summary by end of day.']], 'Quyết định → giao việc → họp lại → gửi tóm tắt.'),
        F('Tom, could you take ___ of the release plan?', 'ownership', ['owning', 'owner'], '“Take ownership of” = nhận trách nhiệm.'),
        Q('Nghe và chọn thời hạn Tom có kế hoạch.', 'Thứ Sáu', ['Thứ Hai', 'Thứ Tư'], 'Lan nói “by Friday”.', { listen: 'Tom, could you take ownership of the release plan by Friday?' }),
        M([['nhận trách nhiệm', 'take ownership'], ['họp lại', 'reconvene'], ['gửi biên bản', 'circulate a summary'], ['tiêu chí', 'criteria']], 'Nối cụm chốt họp với nghĩa.'),
        O('Sắp xếp: “Hãy họp lại sau hai tuần để rà soát tiến độ.”', 'Let’s reconvene in two weeks to review progress.'),
        P('Viết 5 câu kết thúc một cuộc họp: nêu quyết định, giao việc cho hai người, hẹn họp lại và cam kết gửi tóm tắt.', [[/\b(the decision is|we['’]?ve decided|we have agreed|we['’]?ve agreed)\b/i, 'Nêu quyết định.'], [/\b(could you|will you|can you)\b.*\b(by|before)\b/i, 'Giao việc kèm hạn: Tom, could you … by Friday?'], [/\b(will (define|confirm|prepare|draft|review)|will take)\b/i, 'Giao việc cho người thứ hai.'], [/\b(reconvene|meet again|catch up|review (progress|in))\b/i, 'Hẹn họp lại.'], [/\b(circulate|send (a|the) (summary|minutes)|summary of)\b/i, 'Gửi tóm tắt.']], 'The decision is to hire a contractor. Tom, could you draft the brief by Friday? Sara will confirm the budget. Let’s reconvene in two weeks. I’ll circulate a summary today.', 'Quyết định → giao việc → họp lại → tóm tắt.', { minSentences: 5, uses: ['decisionmade', 'followup'] })
      ])
  ],
  task: T({
    title: 'Điều phối cuộc họp có xung đột ưu tiên',
    goal: 'Mở họp, mời mọi người nói, tóm lược bất đồng, dẫn đến giải pháp và chốt việc cần làm.',
    scene: 'c54b',
    profile: ['Mục tiêu: chọn ngày ra mắt', 'Tom: ưu tiên tốc độ', 'Sara: ưu tiên chất lượng', 'Ben: ưu tiên ngân sách', 'Giải pháp khả thi: ra mắt theo giai đoạn'],
    setup: 'Bạn là người điều phối. Hãy chọn câu bạn nói theo thẻ.',
    turns: [
      { npc: 'Everyone is here. Could you start?', vi: 'Mọi người đã đến, mời bạn bắt đầu.', opts: [ok('The purpose of today’s meeting is to agree on a launch date. We have forty-five minutes, and I’d like us to decide by consensus.', 'Nêu mục tiêu, thời gian và cách quyết.'), mid('Let’s start.', 'Quá ngắn, thiếu khung.'), bad('I’ve already decided the date, so we can end the meeting.', 'Không điều phối.')] },
      { npc: 'Tom: Speed is everything! Why are we even discussing this? Ben hasn’t said anything.', vi: 'Tom nói nhiều, Ben im lặng.', opts: [ok('Tom, could you give Ben a moment? Ben, we haven’t heard from you yet. What’s your take?', 'Nhường lượt và mời người ít nói.'), mid('Tom, please stop.', 'Thô và không mời Ben.'), bad('Ben never has anything useful to say.', 'Thiếu tôn trọng.')] },
      { npc: 'Sara: If we rush, we’ll ship something broken!', vi: 'Sara phản đối Tom.', opts: [ok('Let me summarise: Tom, you feel speed is critical; Sara, you’re concerned about quality. Both are valid and not mutually exclusive.', 'Tóm lược khách quan.'), bad('Sara, you’re being too negative.', 'Chọn phe.'), mid('Calm down, everyone.', 'Chưa giúp tiến tới giải pháp.')] },
      { npc: 'Ben: What if we launched in phases?', vi: 'Ben đề xuất giải pháp.', opts: [ok('That would mean Tom gets speed and Sara gets a controlled test, and it keeps costs down. Sara, what would you need to see in order to support this?', 'Nêu lợi ích cho từng người và hỏi điều kiện.'), mid('OK.', 'Chưa khai thác.'), bad('That’s a bad idea.', 'Gạt đề xuất mà không giải thích.')] },
      { npc: 'Sara: I could live with that, provided we review it after a month.', vi: 'Sara chấp nhận có điều kiện.', opts: [ok('So, the decision is to launch in phases starting in March, with a review after a month. Tom will take ownership of the plan by Friday. I’ll circulate a summary today.', 'Chốt quyết định, giao việc, gửi tóm tắt.'), mid('Great, thanks everyone.', 'Thiếu chốt việc.'), bad('Let’s decide next year.', 'Trì hoãn không cần thiết.')] }
    ],
    produce: P('Viết bản tóm tắt cuộc họp 5–6 câu gửi cả nhóm: quyết định, lý do cân bằng ưu tiên, việc của hai người, hạn và buổi rà soát tiếp theo.',
      [[/\b(the decision is|we agreed|we['’]?ve agreed|we decided)\b/i, 'Nêu quyết định.'], [/\b(speed|quality|budget|priorit)/i, 'Nêu ưu tiên đã cân nhắc.'], [/\b(will (define|confirm|prepare|draft|take)|take ownership)\b/i, 'Giao việc.'], [/\bby (monday|tuesday|wednesday|thursday|friday|next)\b/i, 'Nêu hạn.'], [/\b(reconvene|review|meet again)\b/i, 'Hẹn rà soát.']],
      'The decision is to launch in phases, starting in March. This balances speed, quality and budget. Tom will take ownership of the release plan by Friday. Sara will define the test criteria, and Ben will confirm the budget. We will reconvene in two weeks to review progress.', 'Quyết định → lý do → việc → hạn → rà soát.', { minSentences: 5 }),
    can: ['Tôi mở họp có mục tiêu, thời gian và quy tắc.', 'Tôi mời người ít nói và hiểu ưu tiên thật.', 'Tôi tóm lược bất đồng để hạ nhiệt.', 'Tôi dẫn nhóm tìm giải pháp có đi có lại.', 'Tôi chốt quyết định và việc cần làm.']
  })
};

CONTENT['5.5'] = {
  story: 'Dự án cuối lộ trình: Lan đọc ba nguồn về “làm việc bốn ngày mỗi tuần”, viết bản tóm tắt, trình bày ba phút trước ban lãnh đạo và trả lời chất vấn. Đây là lúc cô dùng mọi thứ đã học.',
  lessons: [
    L('5.5.1', 'Tổng hợp nhiều nguồn', 'Tôi có thể kết hợp thông tin từ nhiều nguồn thành một bức tranh chung.', 'c55a',
      'Lan có ba nguồn: một khảo sát, một bài báo và một báo cáo. Cô không liệt kê từng nguồn mà gom chúng theo ý chính.',
      [
        I('threesources', 'I drew on three sources: a survey, an article and an official report.', 'Mình dựa trên ba nguồn: một khảo sát, một bài báo và một báo cáo chính thức.', 'i55_threesources', '“Draw on” = dựa vào.', { key: 'drew on', sit: 'Bạn nêu các nguồn mình đã dùng.' }),
        I('allagree', 'All three sources agree that employees report higher well-being.', 'Cả ba nguồn đều đồng ý nhân viên báo cáo sức khỏe tinh thần tốt hơn.', 'i55_allagree', 'Điểm chung giữa các nguồn.', { key: 'agree', sit: 'Bạn nêu điểm các nguồn đồng ý.' }),
        I('whereasarticle', 'Whereas the survey is positive, the article raises concerns about workload.', 'Trong khi khảo sát tích cực, bài báo nêu lo ngại về khối lượng việc.', 'i55_whereasarticle', 'Đối lập giữa các nguồn.', { key: 'Whereas' }),
        I('reportdiffers', 'The report differs in that it focuses on productivity rather than well-being.', 'Báo cáo khác ở chỗ tập trung vào năng suất hơn là sức khỏe tinh thần.', 'i55_reportdiffers', '“Differ in that…” = khác ở chỗ.', { key: 'differs in that', sit: 'Bạn chỉ ra điểm khác của một nguồn.' }),
        I('takentogether', 'Taken together, the evidence suggests a modest but real benefit.', 'Gộp lại, bằng chứng gợi ý lợi ích khiêm tốn nhưng có thật.', 'i55_takentogether', '“Taken together” = gộp lại.', { key: 'Taken together', sit: 'Bạn kết luận tổng hợp từ nhiều nguồn.' }),
        I('limitation', 'A limitation is that most data comes from large companies.', 'Một hạn chế là hầu hết dữ liệu đến từ các công ty lớn.', 'i55_limitation', '“Limitation” = hạn chế.', { key: 'limitation' })
      ],
      [
        D([
          ['Anna', 'What did you base your summary on?', 'Bạn dựa vào gì để viết tóm tắt?'],
          ['Lan', 'I drew on three sources: a survey, an article and an official report.', 'Mình dựa trên ba nguồn: một khảo sát, một bài báo và một báo cáo chính thức.'],
          ['Anna', 'Do they agree?', 'Chúng có đồng ý không?'],
          ['Lan', 'All three agree that employees report higher well-being. Whereas the survey is positive, the article raises concerns about workload.', 'Cả ba đều đồng ý nhân viên báo cáo tinh thần tốt hơn. Trong khi khảo sát tích cực, bài báo lo về khối lượng việc.'],
          ['Anna', 'And the report?', 'Còn báo cáo?'],
          ['Lan', 'It differs in that it focuses on productivity. Taken together, the evidence suggests a modest but real benefit. A limitation is that most data comes from large companies.', 'Nó khác ở chỗ tập trung vào năng suất. Gộp lại, bằng chứng gợi ý lợi ích khiêm tốn nhưng có thật. Một hạn chế là dữ liệu chủ yếu từ công ty lớn.']
        ], G('Điểm chung của ba nguồn là gì?', 'Nhân viên báo cáo tinh thần tốt hơn', ['Năng suất tăng mạnh', 'Chi phí giảm'], 'Lan nói “All three agree that employees report higher well-being”.')),
        PH(['threesources', 'allagree', 'whereasarticle', 'reportdiffers', 'takentogether', 'limitation']),
        M([['dựa vào', 'draw on'], ['gộp lại', 'taken together'], ['khác ở chỗ', 'differ in that'], ['hạn chế', 'limitation']], 'Nối cụm tổng hợp với nghĩa.'),
        Q('Khi tổng hợp nhiều nguồn, nên làm gì?', 'Gom theo ý chính và nêu điểm chung/khác', ['Chép từng nguồn lần lượt', 'Chỉ dùng nguồn đầu tiên'], 'Tổng hợp là sắp xếp theo ý, không liệt kê.'),
        F('___ together, the evidence suggests a modest but real benefit.', 'Taken', ['Take', 'Taking'], '“Taken together”.'),
        Q('Nghe và chọn hạn chế Lan nêu.', 'Dữ liệu chủ yếu từ công ty lớn', ['Dữ liệu quá cũ', 'Khảo sát quá ngắn'], 'Lan nói “most data comes from large companies”.', { listen: 'A limitation is that most data comes from large companies.' }),
        O('Sắp xếp: “Cả ba nguồn đều đồng ý nhân viên báo cáo sức khỏe tinh thần tốt hơn.”', 'All three sources agree that employees report higher well-being.'),
        P('Viết 5 câu tổng hợp hai hoặc ba nguồn tưởng tượng về một chủ đề: nêu nguồn, điểm chung, điểm khác, kết luận gộp và một hạn chế.', [[/\b(draw on|drew on|based on|sources?)\b/i, 'Nêu nguồn.'], [/\b(all (three|the) sources agree|both (sources )?agree|agree that)\b/i, 'Điểm chung: All sources agree that…'], [/\b(whereas|differs? in that|by contrast|however)\b/i, 'Điểm khác: Whereas…'], [/\b(taken together|overall|in sum|on balance)\b/i, 'Kết luận gộp: Taken together…'], [/\b(limitation|caveat|drawback|weakness)\b/i, 'Hạn chế: A limitation is that…']], 'I drew on three sources. Both agree that exercise helps. Whereas one focuses on health, the other focuses on mood. Taken together, the evidence is positive. A limitation is that the samples are small.', 'Tổng hợp theo ý chính.', { minSentences: 5, uses: ['threesources', 'takentogether'] })
      ]),

    L('5.5.2', 'Diễn đạt lại và dẫn nguồn', 'Tôi có thể diễn đạt lại ý của người khác và dẫn nguồn đúng cách.', 'c55b',
      'Lan không chép nguyên văn mà diễn đạt lại, đồng thời ghi rõ nguồn. Cô cũng biết khi nào nên trích nguyên văn.',
      [
        I('accordingreport', 'According to the report, productivity remained stable in the trial.', 'Theo báo cáo, năng suất giữ ổn định trong thử nghiệm.', 'i55_accordingreport', 'Dẫn nguồn bằng According to.', { key: 'According to', sit: 'Bạn dẫn nguồn cho một số liệu.' }),
        I('theauthornotes', 'The authors note that results varied by sector.', 'Các tác giả lưu ý kết quả khác nhau theo ngành.', 'i55_theauthornotes', '“Note that” = lưu ý rằng.', { key: 'note that' }),
        I('statesthat', 'The survey states that eighty percent of staff preferred the new schedule.', 'Khảo sát nêu rằng tám mươi phần trăm nhân viên thích lịch mới.', 'i55_statesthat', 'Dùng động từ dẫn: state, report, find.', { key: 'states that' }),
        I('quote', 'In the words of the lead researcher, “it exceeded our expectations.”', 'Theo lời nhà nghiên cứu chính, “nó vượt kỳ vọng của chúng tôi”.', 'i55_quote', 'Trích nguyên văn khi câu nói đặc biệt.', { key: 'In the words of', sit: 'Bạn trích nguyên văn một câu nói quan trọng.' }),
        I('paraphrased', 'In other words, the pilot suggests that shorter weeks need not harm output.', 'Nói cách khác, thử nghiệm gợi ý tuần làm ngắn hơn không nhất thiết giảm sản lượng.', 'i55_paraphrased', 'Diễn đạt lại bằng lời mình.', { key: 'need not' }),
        I('attribution', 'It’s important to attribute ideas to their sources.', 'Quan trọng là ghi nguồn cho ý tưởng.', 'i55_attribution', '“Attribute to” = ghi nhận là của.', { key: 'attribute', sit: 'Bạn nhắc tầm quan trọng của việc dẫn nguồn.' })
      ],
      [
        D([
          ['Anna', 'Can I just copy that paragraph into my report?', 'Mình chép đoạn này vào báo cáo được không?'],
          ['Lan', 'It’s important to attribute ideas to their sources, and copying word for word isn’t ideal.', 'Quan trọng là ghi nguồn cho ý tưởng, và chép nguyên văn không lý tưởng.'],
          ['Anna', 'So how should I write it?', 'Vậy mình nên viết thế nào?'],
          ['Lan', 'According to the report, productivity remained stable in the trial. The authors note that results varied by sector.', 'Theo báo cáo, năng suất giữ ổn định trong thử nghiệm. Các tác giả lưu ý kết quả khác nhau theo ngành.'],
          ['Anna', 'And if there’s a great quote?', 'Còn nếu có câu trích hay?'],
          ['Lan', 'Use it sparingly: in the words of the lead researcher, “it exceeded our expectations.” Otherwise, paraphrase: in other words, shorter weeks need not harm output.', 'Dùng tiết kiệm: theo lời nhà nghiên cứu chính, “nó vượt kỳ vọng”. Còn lại, diễn đạt lại: nói cách khác, tuần làm ngắn hơn không nhất thiết giảm sản lượng.']
        ], G('Lan khuyên dùng trích nguyên văn khi nào?', 'Dùng tiết kiệm, khi câu nói đặc biệt', ['Luôn luôn', 'Không bao giờ'], 'Lan nói “Use it sparingly”.')),
        PH(['accordingreport', 'theauthornotes', 'statesthat', 'quote', 'paraphrased', 'attribution']),
        Q('Chọn cách dẫn nguồn đúng.', 'According to the report, productivity remained stable.', ['Productivity remained stable. (không nguồn)', 'I think productivity remained stable. (như ý mình)'], 'Dữ kiện cần nguồn.'),
        M([['dẫn nguồn', 'according to'], ['lưu ý rằng', 'note that'], ['nói theo lời', 'in the words of'], ['diễn đạt lại', 'in other words']], 'Nối cụm dẫn nguồn với nghĩa.'),
        F('The authors ___ that results varied by sector.', 'note', ['noting', 'notes to'], '“Note that…”'),
        Q('Nghe và chọn cụm báo hiệu một trích dẫn.', 'In the words of the lead researcher', ['In my view', 'To sum up'], 'Cụm này báo hiệu lời trích.', { listen: 'In the words of the lead researcher, it exceeded our expectations.' }),
        O('Sắp xếp: “Quan trọng là ghi nguồn cho ý tưởng.”', 'It’s important to attribute ideas to their sources.'),
        P('Viết 4 câu về một số liệu tưởng tượng: dẫn nguồn, dùng động từ dẫn khác, diễn đạt lại bằng lời mình và một trích dẫn ngắn.', [[/\b(according to)\b/i, 'Dẫn nguồn: According to…'], [/\b(the (author|report|study|survey) (notes|states|reports|finds|found)|note that)\b/i, 'Động từ dẫn: notes that / states that.'], [/\b(in other words|that is to say|put another way)\b/i, 'Diễn đạt lại: In other words…'], [/\b(in the words of|as .* put it|“|")/i, 'Trích dẫn: In the words of…']], 'According to the study, sleep improves memory. The authors note that the effect was small. In other words, rest helps but is not a cure. In the words of one researcher, “every hour counts”. This is why sleep matters.', 'Dẫn nguồn và diễn đạt lại.', { minSentences: 4, uses: ['accordingreport', 'paraphrased'] })
      ]),

    L('5.5.3', 'Bài trình bày ba phút', 'Tôi có thể trình bày ngắn gọn, có cấu trúc, mở đầu và kết thúc mạnh.', 'c55a',
      'Lan có ba phút để thuyết phục ban lãnh đạo. Cô mở bằng một câu thu hút, nêu ba ý và kết bằng một đề nghị cụ thể.',
      [
        I('hook', 'What if we could give everyone an extra day off without losing output?', 'Nếu chúng ta cho mọi người thêm một ngày nghỉ mà không mất sản lượng thì sao?', 'i55_hook', 'Mở đầu bằng câu hỏi thu hút.', { key: 'What if', sit: 'Bạn mở bài trình bày bằng câu hỏi thu hút.' }),
        I('roadmap', 'I’ll cover three things: the evidence, the risks and my recommendation.', 'Mình sẽ nói ba điều: bằng chứng, rủi ro và khuyến nghị.', 'i55_roadmap', 'Báo cấu trúc ngắn.', { key: 'three things' }),
        I('evidencefirst', 'First, the evidence: in the pilot, output stayed level while absence fell.', 'Một là bằng chứng: trong thử nghiệm, sản lượng giữ nguyên trong khi nghỉ ốm giảm.', 'i55_evidencefirst', 'Từng phần ngắn, có số liệu.', { key: 'output stayed level' }),
        I('risk', 'Second, the risks: client coverage and scheduling will need careful planning.', 'Hai là rủi ro: bao quát khách hàng và lịch cần lên kế hoạch kỹ.', 'i55_risk', 'Nêu rủi ro thẳng thắn.', { key: 'risks', sit: 'Bạn nêu rủi ro thẳng thắn.' }),
        I('recommendation', 'My recommendation is a six-month trial, reviewed quarterly.', 'Khuyến nghị của mình là thử nghiệm sáu tháng, rà soát theo quý.', 'i55_recommendation', 'Đề nghị cụ thể.', { key: 'recommendation', sit: 'Bạn nêu khuyến nghị cụ thể.' }),
        I('closing2', 'Thank you. I’d be happy to take your questions.', 'Cảm ơn. Mình sẵn lòng trả lời câu hỏi.', 'i55_closing2', 'Kết và mời câu hỏi.', { key: 'take your questions' })
      ],
      [
        D([
          ['Lan', 'What if we could give everyone an extra day off without losing output?', 'Nếu cho mọi người thêm một ngày nghỉ mà không mất sản lượng thì sao?'],
          ['Lan', 'I’ll cover three things: the evidence, the risks and my recommendation.', 'Mình sẽ nói ba điều: bằng chứng, rủi ro và khuyến nghị.'],
          ['Lan', 'First, the evidence: in the pilot, output stayed level while absence fell.', 'Một là bằng chứng: trong thử nghiệm, sản lượng giữ nguyên, nghỉ ốm giảm.'],
          ['Lan', 'Second, the risks: client coverage and scheduling will need careful planning.', 'Hai là rủi ro: bao quát khách hàng và lịch cần lên kế hoạch kỹ.'],
          ['Lan', 'My recommendation is a six-month trial, reviewed quarterly.', 'Khuyến nghị là thử nghiệm sáu tháng, rà soát theo quý.'],
          ['Lan', 'Thank you. I’d be happy to take your questions.', 'Cảm ơn. Mình sẵn lòng trả lời câu hỏi.']
        ], G('Khuyến nghị của Lan là gì?', 'Thử nghiệm sáu tháng, rà soát theo quý', ['Áp dụng ngay vĩnh viễn', 'Bỏ ý tưởng'], 'Lan nói “a six-month trial, reviewed quarterly”.')),
        PH(['hook', 'roadmap', 'evidencefirst', 'risk', 'recommendation', 'closing2']),
        OD('Sắp xếp thành khung bài trình bày ba phút.', [['Lan', 'What if we could give everyone an extra day off?'], ['Lan', 'I’ll cover three things.'], ['Lan', 'My recommendation is a six-month trial.'], ['Lan', 'Thank you. I’d be happy to take your questions.']], 'Mở đầu → báo cấu trúc → khuyến nghị → kết.'),
        Q('Cách mở đầu nào thu hút nhất?', 'What if we could give everyone an extra day off without losing output?', ['Today I will talk about a topic.', 'Hello, my name is Lan, and I have slides.'], 'Câu hỏi thu hút gợi tò mò.'),
        F('First, the evidence: output stayed ___ while absence fell.', 'level', ['flat out', 'leveling'], '“Stay level” = giữ nguyên.'),
        Q('Nghe và chọn Lan nêu bao nhiêu ý.', 'Ba', ['Hai', 'Bốn'], 'Lan nói “three things”.', { listen: 'I’ll cover three things: the evidence, the risks and my recommendation.' }),
        O('Sắp xếp: “Cảm ơn. Mình sẵn lòng trả lời câu hỏi.”', 'Thank you. I’d be happy to take your questions.'),
        P('Viết kịch bản bài trình bày 5 câu: mở đầu thu hút, báo cấu trúc, một bằng chứng, một rủi ro và khuyến nghị.', [[/\b(what if|imagine|did you know|have you ever)\b/i, 'Mở đầu thu hút: What if…?'], [/\b(i['’]?ll cover|i will cover|three things|two things|my talk)\b/i, 'Báo cấu trúc.'], [/\b(evidence|data|pilot|study|survey|found)\b/i, 'Bằng chứng.'], [/\b(risk|challenge|concern|downside)\b/i, 'Rủi ro.'], [/\b(my recommendation|i recommend|i propose)\b/i, 'Khuyến nghị.']], 'What if we cut meetings in half? I’ll cover three things. The data from a pilot shows no loss of quality. The main risk is missed updates. My recommendation is a three-month trial.', 'Mở – cấu trúc – bằng chứng – rủi ro – khuyến nghị.', { minSentences: 5, uses: ['hook', 'recommendation'] })
      ]),

    L('5.5.4', 'Trả lời chất vấn', 'Tôi có thể trả lời câu hỏi thử thách bằng dữ kiện, thừa nhận giới hạn và giữ bình tĩnh.', 'c55b',
      'Ban lãnh đạo chất vấn: “Có chắc không?”, “Nếu thất bại thì sao?”. Lan trả lời bằng dữ kiện, thừa nhận giới hạn và nêu kế hoạch dự phòng.',
      [
        I('fairchallenge', 'That’s a fair challenge, and I’ll address it directly.', 'Đó là thách thức hợp lý và mình sẽ trả lời trực tiếp.', 'i55_fairchallenge', 'Công nhận câu hỏi khó.', { key: 'fair challenge', sit: 'Bạn công nhận một câu hỏi thử thách.' }),
        I('theevidence', 'The evidence from the pilot is encouraging, though the sample was limited.', 'Bằng chứng từ thử nghiệm khả quan, dù mẫu còn hạn chế.', 'i55_theevidence', 'Trung thực về giới hạn.', { key: 'sample was limited', sit: 'Bạn thừa nhận giới hạn dữ liệu.' }),
        I('contingency', 'If results fall short, we have a contingency plan to revert within two weeks.', 'Nếu kết quả không đạt, chúng tôi có kế hoạch dự phòng quay lại trong hai tuần.', 'i55_contingency', '“Contingency plan” = kế hoạch dự phòng.', { key: 'contingency' }),
        I('dontknow', 'I don’t have that figure to hand, but I can follow up in writing.', 'Mình không có sẵn con số đó, nhưng mình có thể bổ sung bằng văn bản.', 'i55_dontknow', 'Nói thật khi chưa biết.', { key: 'follow up in writing', sit: 'Bạn chưa có số liệu nhưng sẽ bổ sung sau.' }),
        I('rephraseq', 'If I understand your question correctly, you’re asking about the cost.', 'Nếu mình hiểu đúng, bạn đang hỏi về chi phí.', 'i55_rephraseq', 'Diễn đạt lại câu hỏi.', { key: 'understand your question' }),
        I('notpossible', 'I wouldn’t want to overstate the case: the benefits aren’t guaranteed.', 'Mình không muốn nói quá: lợi ích không được đảm bảo.', 'i55_notpossible', '“Overstate the case” = nói quá.', { key: 'overstate', sit: 'Bạn tránh nói quá về lợi ích.' })
      ],
      [
        D([
          ['Director', 'How can you be sure this will work?', 'Bạn chắc chắn thế nào rằng việc này sẽ hiệu quả?'],
          ['Lan', 'That’s a fair challenge, and I’ll address it directly. The evidence from the pilot is encouraging, though the sample was limited.', 'Đó là thách thức hợp lý. Bằng chứng từ thử nghiệm khả quan, dù mẫu hạn chế.'],
          ['Director', 'And if it fails?', 'Và nếu thất bại?'],
          ['Lan', 'If results fall short, we have a contingency plan to revert within two weeks. I wouldn’t want to overstate the case: the benefits aren’t guaranteed.', 'Nếu kết quả không đạt, có kế hoạch dự phòng quay lại trong hai tuần. Mình không muốn nói quá: lợi ích không được đảm bảo.'],
          ['Director', 'What would it cost?', 'Chi phí bao nhiêu?'],
          ['Lan', 'If I understand your question correctly, you’re asking about cost. I don’t have that figure to hand, but I can follow up in writing.', 'Nếu hiểu đúng, bạn hỏi về chi phí. Mình không có sẵn số đó nhưng sẽ bổ sung bằng văn bản.']
        ], G('Nếu thất bại thì Lan có kế hoạch gì?', 'Quay lại trong hai tuần', ['Dừng dự án', 'Tăng ngân sách'], 'Lan nói “revert within two weeks”.')),
        PH(['fairchallenge', 'theevidence', 'contingency', 'dontknow', 'rephraseq', 'notpossible']),
        Q('Bạn chưa có số liệu. Câu nào tốt nhất?', 'I don’t have that figure to hand, but I can follow up in writing.', [['It’s about a million. Trust me.', 'Bịa số liệu.'], ['That’s not important.', 'Gạt câu hỏi.']], 'Trung thực và hành động tiếp.'),
        Q('Bạn muốn không nói quá về lợi ích. Câu nào hợp?', 'I wouldn’t want to overstate the case.', [['It will definitely work perfectly.', 'Quá khẳng định.'], ['It can’t fail.', 'Quá khẳng định.']], 'Giữ khiêm tốn có cơ sở.'),
        F('If results fall ___, we have a contingency plan.', 'short', ['low', 'down'], '“Fall short” = không đạt.'),
        Q('Nghe và chọn Lan nhận xét về mẫu thử nghiệm.', 'Hạn chế', ['Rất lớn', 'Không có'], 'Lan nói “the sample was limited”.', { listen: 'The evidence from the pilot is encouraging, though the sample was limited.' }),
        O('Sắp xếp: “Đó là thách thức hợp lý và mình sẽ trả lời trực tiếp.”', 'That’s a fair challenge, and I’ll address it directly.'),
        S(['That’s a fair challenge, and I’ll address it directly.', 'I don’t have that figure to hand.', 'I can follow up in writing.']),
        P('Một giám đốc hỏi: “What if this doesn’t work?” Viết 4 câu trả lời: công nhận, nêu bằng chứng và giới hạn, kế hoạch dự phòng và tránh nói quá.', [[/\b(fair (point|challenge|question)|good question|i understand)\b/i, 'Công nhận.'], [/\b(evidence|data|pilot|results?)\b/i, 'Nêu bằng chứng.'], [/\b(contingency|backup|plan b|revert|fall short)\b/i, 'Kế hoạch dự phòng.'], [/\b(overstate|not guaranteed|can['’]?t promise|limited|caveat)\b/i, 'Tránh nói quá.']], 'That’s a fair question. The pilot results are encouraging. If it falls short, we have a contingency plan. I wouldn’t overstate the case, as the sample was limited.', 'Trả lời chất vấn trung thực.', { minSentences: 4, uses: ['fairchallenge', 'contingency'] })
      ]),

    L('5.5.5', 'Hoàn thiện dự án và nhìn lại hành trình', 'Tôi có thể nhìn lại, nhận xét điểm mạnh và định hướng bước tiếp theo trong việc học.', 'c55a',
      'Kết thúc lộ trình, Lan viết đoạn nhìn lại hành trình học: điều đã làm được, điều còn khó và cách tiếp tục luyện tập.',
      [
        I('lookback', 'Looking back, I’ve come a long way since the first chapter.', 'Nhìn lại, mình đã tiến một chặng đường dài từ chương đầu.', 'i55_lookback', '“Come a long way” = tiến xa.', { key: 'come a long way', sit: 'Bạn nhìn lại sự tiến bộ của mình.' }),
        I('whatworked', 'What worked best for me was practising a little every day.', 'Điều hiệu quả nhất với mình là luyện một chút mỗi ngày.', 'i55_whatworked', 'Câu chẻ: What worked best… was…', { key: 'worked best' }),
        I('stillfind', 'I still find fast conversations quite challenging.', 'Mình vẫn thấy các cuộc trò chuyện nhanh khá thử thách.', 'i55_stillfind', 'Thừa nhận điểm còn yếu.', { key: 'still find', sit: 'Bạn thừa nhận điều còn khó.' }),
        I('nextsteps2', 'My next step is to join a conversation group and practise with real people.', 'Bước tiếp theo của mình là tham gia nhóm trò chuyện và luyện với người thật.', 'i55_nextsteps2', 'Nêu kế hoạch cụ thể.', { key: 'next step', sit: 'Bạn nêu bước tiếp theo trong việc học.' }),
        I('achievement', 'I’m proud that I can now explain my ideas clearly in English.', 'Mình tự hào vì giờ có thể giải thích ý tưởng rõ ràng bằng tiếng Anh.', 'i55_achievement', 'Ghi nhận thành tựu.', { key: 'proud' }),
        I('keepgoing', 'The key is to keep going, even when progress feels slow.', 'Điều quan trọng là cứ tiếp tục, ngay cả khi tiến bộ chậm.', 'i55_keepgoing', '“Keep going” = tiếp tục.', { key: 'keep going' })
      ],
      [
        D([
          ['Anna', 'You’ve finished all the chapters! How do you feel?', 'Bạn xong hết các chương! Bạn thấy thế nào?'],
          ['Lan', 'Looking back, I’ve come a long way since the first chapter. I’m proud that I can now explain my ideas clearly in English.', 'Nhìn lại, mình đã tiến xa từ chương đầu. Mình tự hào giờ có thể giải thích ý tưởng rõ ràng bằng tiếng Anh.'],
          ['Anna', 'What worked best for you?', 'Điều gì hiệu quả nhất với bạn?'],
          ['Lan', 'What worked best for me was practising a little every day.', 'Điều hiệu quả nhất là luyện một chút mỗi ngày.'],
          ['Anna', 'Is anything still difficult?', 'Còn điều gì khó không?'],
          ['Lan', 'I still find fast conversations quite challenging. My next step is to join a conversation group and practise with real people. The key is to keep going.', 'Mình vẫn thấy trò chuyện nhanh khá khó. Bước tiếp theo là tham gia nhóm trò chuyện. Quan trọng là cứ tiếp tục.']
        ], G('Điều gì còn khó với Lan?', 'Các cuộc trò chuyện nhanh', ['Viết email', 'Đọc báo'], 'Lan nói “fast conversations quite challenging”.')),
        PH(['lookback', 'whatworked', 'stillfind', 'nextsteps2', 'achievement', 'keepgoing']),
        M([['tiến xa', 'come a long way'], ['điều hiệu quả nhất', 'what worked best'], ['bước tiếp theo', 'next step'], ['tiếp tục', 'keep going']], 'Nối cụm nhìn lại với nghĩa.'),
        Q('Bạn muốn thừa nhận điều còn khó mà không hạ thấp bản thân. Câu nào hợp?', 'I still find fast conversations quite challenging.', [['I’m hopeless at English.', 'Tự hạ thấp.'], ['English is easy for me.', 'Không phản ánh điều còn khó.']], 'Thừa nhận cân bằng.'),
        F('What worked best for me ___ practising a little every day.', 'was', ['is being', 'were'], 'Câu chẻ: What … was …'),
        Q('Nghe và chọn bước tiếp theo của Lan.', 'Tham gia nhóm trò chuyện', ['Nghỉ học', 'Đổi môn'], 'Lan nói “join a conversation group”.', { listen: 'My next step is to join a conversation group and practise with real people.' }),
        O('Sắp xếp: “Nhìn lại, mình đã tiến một chặng đường dài từ chương đầu.”', 'Looking back, I’ve come a long way since the first chapter.'),
        P('Viết 5 câu nhìn lại việc học tiếng Anh của bạn: tiến bộ, điều hiệu quả nhất, điều còn khó, bước tiếp theo và một lời tự nhủ.', [[/\b(looking back|come a long way|have improved|i can now)\b/i, 'Tiến bộ: Looking back, …'], [/\bwhat (worked|helped)\b.*\b(was|is)\b/i, 'Điều hiệu quả: What worked best was…'], [/\b(still (find|struggle|have trouble)|challenging|difficult)\b/i, 'Điều còn khó.'], [/\b(my next step|next, i|i plan to|i['’]?m going to)\b/i, 'Bước tiếp theo.'], [/\b(keep going|keep practi[sc]ing|the key is)\b/i, 'Lời tự nhủ.']], 'Looking back, I’ve come a long way. What worked best was listening every day. I still find fast speech challenging. My next step is to talk with real people. The key is to keep going.', 'Nhìn lại và định hướng.', { minSentences: 5, uses: ['lookback', 'nextsteps2'] })
      ])
  ],
  task: T({
    title: 'Dự án cuối lộ trình: tóm tắt, trình bày và hỏi đáp',
    goal: 'Tổng hợp nhiều nguồn, trình bày ngắn và trả lời chất vấn một cách trung thực.',
    scene: 'c55b',
    profile: ['Chủ đề: tuần làm việc bốn ngày', 'Nguồn: khảo sát, bài báo, báo cáo chính thức', 'Điểm chung: tinh thần tốt hơn', 'Hạn chế: dữ liệu từ công ty lớn, mẫu nhỏ', 'Khuyến nghị: thử nghiệm sáu tháng'],
    setup: 'Bạn trình bày trước ban lãnh đạo rồi trả lời câu hỏi. Hãy chọn câu bạn nói theo thẻ.',
    turns: [
      { npc: 'You have three minutes. Please begin.', vi: 'Ban lãnh đạo mời bạn bắt đầu.', opts: [ok('What if we could give everyone an extra day off without losing output? I’ll cover three things: the evidence, the risks and my recommendation.', 'Mở thu hút và báo cấu trúc.'), mid('Hello. I will talk about work.', 'Mở đầu nhạt.'), bad('I haven’t prepared anything.', 'Không phù hợp.')] },
      { npc: 'What did you base this on?', vi: 'Ban lãnh đạo hỏi nguồn.', opts: [ok('I drew on three sources: a survey, an article and an official report. All three agree that employees report higher well-being.', 'Tổng hợp nguồn và điểm chung.'), mid('Some articles.', 'Mơ hồ.'), bad('Just my own opinion.', 'Không có nguồn.')] },
      { npc: 'The sample sounds small. How can you be sure?', vi: 'Chất vấn về mẫu.', opts: [ok('That’s a fair challenge. The evidence is encouraging, though the sample was limited, and I wouldn’t want to overstate the case.', 'Công nhận và trung thực về hạn chế.'), bad('The sample is perfect, and there’s no risk at all.', 'Nói quá.'), mid('We’ll see.', 'Không trả lời.')] },
      { npc: 'And if the trial fails?', vi: 'Hỏi kế hoạch dự phòng.', opts: [ok('If results fall short, we have a contingency plan to revert within two weeks.', 'Kế hoạch dự phòng rõ ràng.'), mid('It won’t fail.', 'Quá chắc chắn.'), bad('Then we’ll blame the employees.', 'Không phù hợp.')] },
      { npc: 'What exactly are you recommending?', vi: 'Hỏi khuyến nghị.', opts: [ok('My recommendation is a six-month trial, reviewed quarterly. Thank you, I’d be happy to take any further questions.', 'Khuyến nghị cụ thể và kết lịch sự.'), mid('A trial.', 'Thiếu chi tiết.'), bad('Adopt it permanently tomorrow.', 'Không khớp thẻ.')] }
    ],
    produce: P('Viết bản tóm tắt dự án 6 câu: nguồn dùng, điểm chung, điểm khác, hạn chế, khuyến nghị và một câu dẫn nguồn “According to…”.',
      [[/\b(draw on|drew on|based on|three sources)\b/i, 'Nêu nguồn.'], [/\b(agree|common|all three)\b/i, 'Điểm chung.'], [/\b(whereas|differs|however|by contrast)\b/i, 'Điểm khác.'], [/\b(limitation|limited|caveat)\b/i, 'Hạn chế.'], [/\b(recommend|recommendation)\b/i, 'Khuyến nghị.'], [/\baccording to\b/i, 'Dẫn nguồn: According to…']],
      'I drew on three sources: a survey, an article and a report. All three agree that well-being improves. Whereas the survey is positive, the article raises concerns about workload. According to the report, productivity stayed stable. A limitation is that the sample was small. My recommendation is a six-month trial.', 'Nguồn → chung → khác → dẫn nguồn → hạn chế → khuyến nghị.', { minSentences: 6 }),
    can: ['Tôi tổng hợp được nhiều nguồn thành bức tranh chung.', 'Tôi diễn đạt lại và dẫn nguồn đúng cách.', 'Tôi trình bày ngắn có cấu trúc.', 'Tôi trả lời chất vấn trung thực, không nói quá.', 'Tôi nhìn lại việc học và nêu bước tiếp theo.']
  })
};
