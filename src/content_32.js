/* B1: 3.4 Giao tiếp nơi làm việc · 3.5 Truyền thông, công nghệ và xã hội · 3.6 Thuyết trình và hỏi đáp */
CONTENT['3.4'] = {
  story: 'Lan làm trong nhóm dự án ra mắt một ứng dụng học tiếng Anh. Cô cần báo cáo tiến độ, nhờ đồng nghiệp giúp, thống nhất việc cần làm và làm rõ khi có hiểu nhầm.',
  lessons: [
    L('3.4.1', 'Báo cáo tiến độ', 'Tôi có thể báo cáo tiến độ một nhiệm vụ: đã xong, đang làm, gặp khó.', 'c34a',
      'Trong cuộc họp nhóm hằng tuần, Lan báo cáo tiến độ cho quản lý. Chú ý cách cô tách ba phần: đã làm, đang làm, vướng gì.',
      [
        I('sofar', 'So far, we’ve completed the design and the first two lessons.', 'Cho đến nay, chúng tôi đã hoàn thành thiết kế và hai bài đầu.', 'i34_sofar', '“So far” = cho đến nay, đi với hiện tại hoàn thành.', { key: 'So far', sit: 'Bạn báo cáo cho đến nay đã xong phần thiết kế.' }),
        I('currently', 'Currently, I’m working on the audio recordings.', 'Hiện tại, tôi đang làm phần ghi âm.', 'i34_currently', '“Currently” = hiện tại (đang diễn ra).', { key: 'Currently' }),
        I('ontrack', 'We’re on track to finish by the end of the month.', 'Chúng tôi đang đúng tiến độ để xong vào cuối tháng.', 'i34_ontrack', '“On track” = đúng hướng/tiến độ. “Behind schedule” = chậm.', { key: 'on track', sit: 'Bạn báo dự án đang đúng tiến độ.' }),
        I('behind', 'We’re a little behind schedule because of a technical issue.', 'Chúng tôi hơi chậm tiến độ do một sự cố kỹ thuật.', 'i34_behind', 'Nêu nguyên nhân chậm ngay trong câu: because of + danh từ.', { key: 'behind', sit: 'Bạn báo hơi chậm tiến độ vì sự cố kỹ thuật.' }),
        I('challenge', 'The main challenge is getting feedback from testers.', 'Thách thức chính là nhận phản hồi từ người thử nghiệm.', 'i34_challenge', '“The main challenge is + V-ing”.', { key: 'challenge' }),
        I('expected', 'I expect to have a draft ready by Friday.', 'Tôi dự kiến có bản nháp vào thứ Sáu.', 'i34_expected', '“Expect to + V” = dự kiến.', { key: 'expect' })
      ],
      [
        D([
          ['Manager', 'Lan, can you give us an update on the project?', 'Lan, bạn cập nhật dự án giúp chúng tôi được không?'],
          ['Lan', 'Sure. So far, we’ve completed the design and the first two lessons.', 'Vâng. Cho đến nay, chúng tôi đã hoàn thành thiết kế và hai bài đầu.'],
          ['Manager', 'And what’s the current status?', 'Và tình hình hiện tại thế nào?'],
          ['Lan', 'Currently, I’m working on the audio recordings. We’re a little behind schedule because of a technical issue.', 'Hiện tại, tôi đang làm phần ghi âm. Chúng tôi hơi chậm tiến độ vì một sự cố kỹ thuật.'],
          ['Manager', 'What’s the main challenge?', 'Thách thức chính là gì?'],
          ['Lan', 'Getting feedback from testers. I expect to have a draft ready by Friday.', 'Nhận phản hồi từ người thử nghiệm. Tôi dự kiến có bản nháp vào thứ Sáu.']
        ], G('Vì sao dự án hơi chậm?', 'Do một sự cố kỹ thuật', ['Thiếu người', 'Đổi yêu cầu'], 'Lan nói “because of a technical issue”.')),
        PH(['sofar', 'currently', 'ontrack', 'behind', 'challenge', 'expected']),
        Q('Bạn báo cáo đã xong thiết kế. Câu nào hợp?', 'So far, we’ve completed the design.', [['So far, we complete the design.', 'Cần hiện tại hoàn thành với so far.'], ['So far, we completed the design last year.', 'Mốc cụ thể không đi với so far.']], 'So far + hiện tại hoàn thành.'),
        F('We’re ___ track to finish by the end of the month.', 'on', ['in', 'at'], 'Cụm: on track.'),
        Q('Nghe và chọn khi nào bản nháp dự kiến xong.', 'Thứ Sáu', ['Thứ Hai', 'Cuối tháng'], 'Lan nói “by Friday”.', { listen: 'I expect to have a draft ready by Friday.' }),
        M([['Đúng tiến độ', 'on track'], ['Chậm tiến độ', 'behind schedule'], ['Cho đến nay', 'so far'], ['Thách thức chính', 'the main challenge']], 'Nối cụm báo cáo với nghĩa.'),
        OD('Sắp xếp thành báo cáo tiến độ.', [['Lan', 'So far, we’ve completed the design.'], ['Lan', 'Currently, I’m working on the audio.'], ['Lan', 'We’re a little behind schedule.'], ['Lan', 'I expect to finish by Friday.']], 'Đã xong → đang làm → vấn đề → dự kiến.'),
        O('Sắp xếp: “Thách thức chính là nhận phản hồi từ người thử nghiệm.”', 'The main challenge is getting feedback from testers.'),
        P('Viết 4 câu báo cáo tiến độ một việc của bạn: đã xong, đang làm, khó khăn và dự kiến.', [[/\b(so far|i['’]?ve (finished|completed|done)|we['’]?ve (finished|completed|done))\b/i, 'Đã xong: So far, I’ve completed…'], [/\b(currently|i['’]?m working on|we['’]?re working on)\b/i, 'Đang làm: Currently, I’m working on…'], [/\b(challenge|problem|issue|behind|delay)\b/i, 'Khó khăn: The main challenge is…'], [/\b(expect|by (monday|tuesday|wednesday|thursday|friday)|on track)\b/i, 'Dự kiến: I expect to finish by Friday.']], 'So far, I’ve completed the first draft. Currently, I’m working on the images. The main challenge is the deadline. I expect to finish by Friday.', 'Báo cáo theo 4 phần.', { minSentences: 4, uses: ['sofar', 'currently'] })
      ]),

    L('3.4.2', 'Nhờ giúp một cách lịch sự', 'Tôi có thể nhờ đồng nghiệp giúp và đáp lại lời nhờ.', 'c34b',
      'Lan nhờ Tom kiểm tra bài và nhờ Anna dời lịch họp. Cô dùng các câu hỏi lịch sự nhiều tầng: could, would you mind, I was wondering.',
      [
        I('couldyou', 'Could you take a look at this draft?', 'Bạn xem giúp bản nháp này được không?', 'i34_couldyou', '“Could you…?” là lời nhờ lịch sự thông dụng.', { key: 'take a look', sit: 'Bạn nhờ đồng nghiệp xem bản nháp.' }),
        I('wouldyoumind', 'Would you mind checking the numbers?', 'Bạn có phiền kiểm tra số liệu không?', 'i34_wouldyoumind', '“Would you mind + V-ing?” Trả lời đồng ý: Not at all.', { key: 'mind', sit: 'Bạn nhờ ai đó kiểm tra số liệu một cách rất lịch sự.' }),
        I('iwaswondering', 'I was wondering if you could move the meeting to Thursday.', 'Mình đang tự hỏi liệu bạn có thể dời cuộc họp sang thứ Năm không.', 'i34_iwaswondering', '“I was wondering if…” rất lịch sự, dùng khi nhờ việc lớn hơn.', { key: 'wondering' }),
        I('notatall', 'Not at all. I’d be happy to help.', 'Không hề. Mình sẵn lòng giúp.', 'i34_notatall', 'Trả lời “Would you mind…?” khi đồng ý: Not at all.', { key: 'Not at all', sit: 'Bạn đồng ý giúp khi được hỏi “Would you mind…?”.' }),
        I('imafraid', 'I’m afraid I can’t today, but I could do it tomorrow.', 'Mình e là hôm nay mình không làm được, nhưng ngày mai thì được.', 'i34_imafraid', 'Từ chối mềm: I’m afraid I can’t + phương án khác.', { key: 'afraid', sit: 'Hôm nay bạn không thể giúp nhưng ngày mai thì được.' }),
        I('thanksforyour', 'Thanks for your help. I really appreciate it.', 'Cảm ơn sự giúp đỡ. Mình rất biết ơn.', 'i34_thanksforyour', '“I really appreciate it” = rất cảm kích.', { key: 'appreciate' })
      ],
      [
        D([
          ['Lan', 'Tom, could you take a look at this draft?', 'Tom, bạn xem giúp bản nháp này được không?'],
          ['Tom', 'Sure. When do you need it back?', 'Được. Khi nào bạn cần lại?'],
          ['Lan', 'By Wednesday. And would you mind checking the numbers on page three?', 'Trước thứ Tư. Và bạn có phiền kiểm tra số liệu ở trang ba không?'],
          ['Tom', 'Not at all. I’d be happy to help.', 'Không hề. Mình sẵn lòng giúp.'],
          ['Lan', 'Anna, I was wondering if you could move the meeting to Thursday.', 'Anna, mình đang tự hỏi liệu bạn có thể dời cuộc họp sang thứ Năm không.'],
          ['Anna', 'I’m afraid I can’t on Thursday, but I could do Friday morning.', 'Mình e là thứ Năm không được, nhưng sáng thứ Sáu thì được.']
        ], G('Anna đề nghị lịch nào?', 'Sáng thứ Sáu', ['Thứ Năm', 'Thứ Tư'], 'Anna nói “I could do Friday morning”.')),
        PH(['couldyou', 'wouldyoumind', 'iwaswondering', 'notatall', 'imafraid', 'thanksforyour']),
        Q('Bạn nhờ đồng nghiệp kiểm tra số liệu rất lịch sự. Câu nào?', 'Would you mind checking the numbers?', [['Check the numbers.', 'Mệnh lệnh, thiếu lịch sự.'], ['Would you mind to check the numbers?', 'Sau mind dùng V-ing: checking.']], 'Would you mind + V-ing.'),
        F('Not ___ all. I’d be happy to help.', 'at', ['in', 'on'], 'Cụm: not at all.'),
        Q('Nghe và chọn: Anna đề nghị gì?', 'Họp sáng thứ Sáu', ['Họp thứ Năm', 'Hủy họp'], 'Anna nói “I could do Friday morning”.', { listen: 'I’m afraid I can’t on Thursday, but I could do Friday morning.' }),
        OD('Sắp xếp thành cuộc nhờ vả lịch sự.', [['Lan', 'Would you mind checking the numbers?'], ['Tom', 'Not at all.'], ['Lan', 'Thanks. I really appreciate it.'], ['Tom', 'No problem.']], 'Nhờ → đồng ý → cảm ơn → đáp lại.'),
        O('Sắp xếp: “Mình đang tự hỏi liệu bạn có thể dời cuộc họp sang thứ Năm không.”', 'I was wondering if you could move the meeting to Thursday.'),
        S(['Could you take a look at this draft?', 'Would you mind checking the numbers?', 'I really appreciate it.']),
        P('Viết 3 câu nhờ đồng nghiệp giúp: một câu với Could you, một câu với Would you mind và một câu cảm ơn.', [[/\bcould you\b.*\?/i, 'Dùng Could you…?'], [/\bwould you mind\s+\w+ing\b/i, 'Dùng Would you mind + V-ing?'], [/\b(thanks|thank you|appreciate)\b/i, 'Cảm ơn: I really appreciate it.']], 'Could you send me the file? Would you mind checking it? Thanks, I really appreciate it.', 'Nhờ lịch sự – cảm ơn.', { minSentences: 3, uses: ['couldyou', 'wouldyoumind'] })
      ]),

    L('3.4.3', 'Thống nhất việc cần làm', 'Tôi có thể chốt ai làm gì, trước khi nào.', 'c34a',
      'Cuối buổi họp, Anna tóm tắt các hành động cần làm. Lan xác nhận phần của mình và hỏi lại những điểm chưa rõ.',
      [
        I('letsagree', 'Let’s make sure we all agree on the next steps.', 'Hãy chắc rằng mọi người đều đồng ý với các bước tiếp theo.', 'i34_letsagree', '“Next steps” = các bước tiếp theo.', { key: 'next steps' }),
        I('illtake', 'I’ll take care of the audio files by Friday.', 'Mình sẽ lo các file âm thanh trước thứ Sáu.', 'i34_illtake', '“Take care of” = lo, phụ trách.', { key: 'take care of', sit: 'Bạn nhận lo các file âm thanh trước thứ Sáu.' }),
        I('whoisresp', 'Who’s going to contact the testers?', 'Ai sẽ liên hệ với người thử nghiệm?', 'i34_whoisresp', 'Hỏi người phụ trách.', { key: 'Who’s going to' }),
        I('deadline', 'Can we set a deadline for the feedback?', 'Chúng ta đặt hạn cho phần phản hồi được không?', 'i34_deadline', '“Set a deadline” = đặt hạn.', { key: 'deadline', sit: 'Bạn đề nghị đặt hạn cho phần phản hồi.' }),
        I('followup', 'I’ll send a summary of what we’ve agreed.', 'Mình sẽ gửi bản tóm tắt những gì đã thống nhất.', 'i34_followup', 'Gửi tóm tắt giúp tránh hiểu nhầm.', { key: 'summary' }),
        I('justtoconfirm', 'Just to confirm: Tom does the testing, and I do the audio, right?', 'Chỉ để xác nhận: Tom lo kiểm thử, mình lo âm thanh, đúng không?', 'i34_justtoconfirm', '“Just to confirm” = chỉ để xác nhận.', { key: 'confirm', sit: 'Bạn muốn xác nhận lại ai làm gì.' })
      ],
      [
        D([
          ['Anna', 'Let’s make sure we all agree on the next steps.', 'Hãy chắc rằng mọi người đồng ý với các bước tiếp theo.'],
          ['Lan', 'I’ll take care of the audio files by Friday.', 'Mình sẽ lo các file âm thanh trước thứ Sáu.'],
          ['Anna', 'Good. Who’s going to contact the testers?', 'Tốt. Ai sẽ liên hệ với người thử nghiệm?'],
          ['Tom', 'I can do that. Can we set a deadline for their feedback?', 'Mình làm được. Chúng ta đặt hạn cho phản hồi của họ được không?'],
          ['Anna', 'Let’s say next Wednesday.', 'Hãy lấy thứ Tư tuần sau.'],
          ['Lan', 'Just to confirm: Tom contacts the testers, and I do the audio, right? I’ll send a summary today.', 'Chỉ để xác nhận: Tom liên hệ người thử nghiệm, mình lo âm thanh, đúng không? Hôm nay mình sẽ gửi tóm tắt.']
        ], G('Hạn cho phản hồi của người thử nghiệm là khi nào?', 'Thứ Tư tuần sau', ['Thứ Sáu', 'Hôm nay'], 'Anna nói “next Wednesday”.')),
        PH(['letsagree', 'illtake', 'whoisresp', 'deadline', 'followup', 'justtoconfirm']),
        Q('Bạn nhận lo file âm thanh trước thứ Sáu. Câu nào hợp?', 'I’ll take care of the audio files by Friday.', [['I take care audio files Friday.', 'Thiếu cấu trúc đầy đủ.'], ['I’m taking care of the audio files at Friday.', '“By Friday” = chậm nhất vào thứ Sáu.']], 'I’ll take care of … by + ngày.'),
        F('Just to ___, Tom contacts the testers, right?', 'confirm', ['consider', 'continue'], '“Just to confirm” = chỉ để xác nhận.'),
        Q('Nghe và chọn việc Lan sẽ gửi.', 'Bản tóm tắt', ['File âm thanh', 'Hóa đơn'], 'Lan nói “I’ll send a summary today”.', { listen: 'I’ll send a summary today.' }),
        OD('Sắp xếp thành đoạn chốt việc.', [['Anna', 'Who’s going to contact the testers?'], ['Tom', 'I can do that.'], ['Anna', 'Can we set a deadline?'], ['Tom', 'Next Wednesday.']], 'Hỏi ai làm → nhận việc → đặt hạn.'),
        O('Sắp xếp: “Ai sẽ liên hệ với người thử nghiệm?”', 'Who’s going to contact the testers?'),
        P('Viết 4 câu tóm tắt việc cần làm sau một cuộc họp: ai làm gì, trước khi nào, và một câu xác nhận.', [[/\b(i['’]?ll|i will|i['’]?m going to)\s+\w+/i, 'Nói phần của bạn: I’ll…'], [/\b(tom|anna|ben|sara|she|he|they)\s+(will|is going to|’ll)\b/i, 'Nói phần người khác: Tom will…'], [/\bby\s+(monday|tuesday|wednesday|thursday|friday|next|the end)\b/i, 'Có hạn: by Friday.'], [/\bjust to (confirm|check)\b|\bis that right\b/i, 'Xác nhận: Just to confirm…']], 'I’ll send the report by Friday. Tom will contact the testers by Wednesday. Anna will book the room. Just to confirm: that’s correct?', 'Ai – việc – hạn – xác nhận.', { minSentences: 4, uses: ['illtake', 'justtoconfirm'] })
      ]),

    L('3.4.4', 'Câu tường thuật cơ bản', 'Tôi có thể thuật lại điều người khác đã nói.', 'c34b',
      'Lan kể lại cho Tom điều quản lý nói trong cuộc họp mà Tom vắng. Động từ lùi thì: “will” → “would”, “is” → “was”.',
      [
        I('shesaid', 'She said that the project was on track.', 'Cô ấy nói dự án đang đúng tiến độ.', 'i34_shesaid', 'Lùi thì: is → was. “That” có thể bỏ.', { key: 'said that', sit: 'Bạn kể lại: cô ấy nói dự án đúng tiến độ.' }),
        I('hetoldme', 'He told me that he would send the report on Monday.', 'Anh ấy bảo mình rằng anh ấy sẽ gửi báo cáo vào thứ Hai.', 'i34_hetoldme', '“Told + người” (told me), còn “said” không cần người.', { key: 'told me' }),
        I('sheasked', 'She asked if we needed more time.', 'Cô ấy hỏi liệu chúng ta có cần thêm thời gian không.', 'i34_sheasked', 'Câu hỏi Yes/No tường thuật: asked if + mệnh đề thường.', { key: 'asked if', sit: 'Bạn kể lại cô ấy hỏi chúng ta có cần thêm thời gian không.' }),
        I('sheexplained', 'She explained that the budget had changed.', 'Cô ấy giải thích rằng ngân sách đã thay đổi.', 'i34_sheexplained', 'Lùi thì: hiện tại hoàn thành → quá khứ hoàn thành (had changed).', { key: 'explained' }),
        I('theysuggested', 'They suggested postponing the launch.', 'Họ đề nghị hoãn ngày ra mắt.', 'i34_theysuggested', '“Suggest + V-ing”.', { key: 'suggested' }),
        I('sheremind', 'She reminded us to send the summary.', 'Cô ấy nhắc chúng ta gửi bản tóm tắt.', 'i34_sheremind', '“Remind + người + to V”.', { key: 'reminded', sit: 'Bạn kể lại cô ấy nhắc gửi bản tóm tắt.' })
      ],
      [
        D([
          ['Tom', 'Sorry I missed the meeting. What did the manager say?', 'Xin lỗi mình vắng buổi họp. Quản lý đã nói gì?'],
          ['Lan', 'She said that the project was on track.', 'Cô ấy nói dự án đang đúng tiến độ.'],
          ['Tom', 'Good. Anything else?', 'Tốt. Còn gì nữa không?'],
          ['Lan', 'She asked if we needed more time, and I told her that we would finish by Friday.', 'Cô ấy hỏi liệu chúng ta có cần thêm thời gian, và mình bảo cô ấy chúng ta sẽ xong trước thứ Sáu.'],
          ['Tom', 'Did she mention the budget?', 'Cô ấy có nhắc ngân sách không?'],
          ['Lan', 'Yes. She explained that the budget had changed, and she reminded us to send the summary.', 'Có. Cô ấy giải thích rằng ngân sách đã thay đổi, và nhắc chúng ta gửi bản tóm tắt.']
        ], G('Quản lý nhắc nhóm làm gì?', 'Gửi bản tóm tắt', ['Họp lại', 'Hủy dự án'], 'Lan nói “she reminded us to send the summary”.')),
        PH(['shesaid', 'hetoldme', 'sheasked', 'sheexplained', 'theysuggested', 'sheremind']),
        F('She said the project ___ on track. (is → lùi thì)', 'was', ['is', 'will be'], 'Lùi thì: is → was.'),
        Q('Chọn câu đúng.', 'He told me that he would send the report.', [['He said me that he would send the report.', '“Said” không đi với người; dùng “told me”.'], ['He told that he would send the report.', 'Thiếu người nhận: told me/us.']], 'Told + người; said + that.'),
        M([['will', 'would'], ['is', 'was'], ['can', 'could'], ['has changed', 'had changed']], 'Nối thì trực tiếp với thì tường thuật.'),
        Q('Nghe và chọn: cô ấy hỏi gì?', 'Chúng ta có cần thêm thời gian không', ['Bao giờ họp', 'Ai làm trưởng nhóm'], 'Lan nói “She asked if we needed more time”.', { listen: 'She asked if we needed more time.' }),
        O('Sắp xếp: “Cô ấy nhắc chúng ta gửi bản tóm tắt.”', 'She reminded us to send the summary.'),
        P('Viết 3 câu thuật lại điều một người đã nói với bạn (có thể tưởng tượng): một câu với said, một với told me và một câu hỏi tường thuật với asked if.', [[/\b(he|she|they|\w+)\s+said\b/i, 'Dùng said that…'], [/\b(told me|told us)\b/i, 'Dùng told me that…'], [/\basked\s+(me\s+)?(if|whether)\b/i, 'Dùng asked if…']], 'My manager said that the project was on track. She told me that I would lead the next one. She asked if I needed help.', 'said/told/asked + lùi thì.', { minSentences: 3, uses: ['shesaid', 'sheasked'] })
      ]),

    L('3.4.5', 'Làm rõ hiểu nhầm', 'Tôi có thể nói nhẹ nhàng khi có hiểu nhầm và làm rõ ý mình.', 'c34a',
      'Tom làm nhầm bản báo cáo vì hiểu sai yêu cầu của Lan. Hai người làm rõ với nhau mà không đổ lỗi.',
      [
        I('misunderstanding', 'I think there’s been a misunderstanding.', 'Mình nghĩ đã có một sự hiểu nhầm.', 'i34_misunderstanding', 'Cách nói nhẹ: không nói ai sai.', { key: 'misunderstanding', sit: 'Bạn muốn nói nhẹ rằng có hiểu nhầm.' }),
        I('whatImeant', 'What I meant was that we need the report by Monday, not Friday.', 'Ý mình là chúng ta cần báo cáo vào thứ Hai chứ không phải thứ Sáu.', 'i34_whatImeant', '“What I meant was…” = ý của mình là…', { key: 'meant', sit: 'Bạn làm rõ ý của mình về hạn nộp.' }),
        I('didyoumean', 'Did you mean the final version or the first draft?', 'Ý bạn là bản cuối hay bản nháp đầu?', 'i34_didyoumean', 'Hỏi lại để chắc hiểu đúng.', { key: 'Did you mean' }),
        I('myfault', 'Sorry, that’s my fault. I should have been clearer.', 'Xin lỗi, đó là lỗi của mình. Lẽ ra mình phải nói rõ hơn.', 'i34_myfault', '“Should have + V3” = lẽ ra nên.', { key: 'should have', sit: 'Bạn nhận lỗi và nói lẽ ra nên nói rõ hơn.' }),
        I('letmerephrase', 'Let me rephrase that.', 'Để mình nói lại theo cách khác.', 'i34_letmerephrase', '“Rephrase” = diễn đạt lại.', { key: 'rephrase' }),
        I('sowhat', 'So, to be clear, you’d like the final version by Monday?', 'Vậy để rõ ràng, bạn muốn bản cuối vào thứ Hai?', 'i34_sowhat', '“To be clear” = để rõ ràng.', { key: 'to be clear' })
      ],
      [
        D([
          ['Tom', 'Lan, I sent you the draft, but you said it was wrong.', 'Lan, mình gửi bản nháp nhưng bạn nói là sai.'],
          ['Lan', 'I think there’s been a misunderstanding. What I meant was that we need the final version by Monday.', 'Mình nghĩ đã có hiểu nhầm. Ý mình là chúng ta cần bản cuối vào thứ Hai.'],
          ['Tom', 'Oh. I thought you meant the first draft.', 'Ồ. Mình tưởng bạn nói bản nháp đầu.'],
          ['Lan', 'Sorry, that’s my fault. I should have been clearer.', 'Xin lỗi, đó là lỗi của mình. Lẽ ra mình phải nói rõ hơn.'],
          ['Tom', 'No problem. So, to be clear, you’d like the final version by Monday?', 'Không sao. Vậy để rõ ràng, bạn muốn bản cuối vào thứ Hai?'],
          ['Lan', 'Exactly. Thanks for checking.', 'Chính xác. Cảm ơn vì đã hỏi lại.']
        ], G('Nguyên nhân hiểu nhầm là gì?', 'Tom tưởng cần bản nháp đầu', ['Tom nghe nhầm ngày', 'Lan gửi sai file'], 'Tom nói “I thought you meant the first draft”.')),
        PH(['misunderstanding', 'whatImeant', 'didyoumean', 'myfault', 'letmerephrase', 'sowhat']),
        Q('Bạn muốn nói nhẹ rằng có hiểu nhầm. Chọn câu hợp nhất.', 'I think there’s been a misunderstanding.', [['You didn’t listen.', 'Đổ lỗi trực tiếp.'], ['You are wrong.', 'Gay gắt, không giúp làm rõ.']], 'Nói về sự hiểu nhầm, không phải về lỗi của ai.'),
        F('I should ___ been clearer. (lẽ ra)', 'have', ['has', 'had to'], '“Should have + V3” = lẽ ra nên.'),
        Q('Nghe và chọn hạn Lan cần.', 'Thứ Hai', ['Thứ Sáu', 'Thứ Tư'], 'Lan nói “by Monday”.', { listen: 'What I meant was that we need the final version by Monday.' }),
        OD('Sắp xếp thành cuộc làm rõ hiểu nhầm.', [['Lan', 'I think there’s been a misunderstanding.'], ['Lan', 'What I meant was the final version.'], ['Tom', 'Oh, I see. I thought you meant the draft.'], ['Lan', 'Sorry, I should have been clearer.']], 'Nêu hiểu nhầm → làm rõ → hiểu → xin lỗi.'),
        O('Sắp xếp: “Vậy để rõ ràng, bạn muốn bản cuối vào thứ Hai?”', 'So, to be clear, you’d like the final version by Monday?'),
        P('Viết 4 câu làm rõ một hiểu nhầm với đồng nghiệp: nêu có hiểu nhầm, làm rõ ý, nhận phần trách nhiệm của bạn và xác nhận lại.', [[/\b(misunderstanding|mix-?up|confusion)\b/i, 'Nêu hiểu nhầm: I think there’s been a misunderstanding.'], [/\b(what i meant|i meant|let me (rephrase|clarify))\b/i, 'Làm rõ: What I meant was…'], [/\b(my fault|should have|sorry)\b/i, 'Nhận trách nhiệm: Sorry, I should have…'], [/\b(to be clear|just to confirm|so you)\b/i, 'Xác nhận: So, to be clear…']], 'I think there’s been a misunderstanding. What I meant was the final version. Sorry, I should have been clearer. So, to be clear, you need it by Monday?', 'Hiểu nhầm → làm rõ → nhận trách nhiệm → xác nhận.', { minSentences: 4, uses: ['misunderstanding', 'whatImeant'] })
      ])
  ],
  task: T({
    title: 'Báo cáo tiến độ và thống nhất bước tiếp theo',
    goal: 'Báo cáo tiến độ một nhiệm vụ, nhờ giúp, làm rõ hiểu nhầm và chốt bước tiếp theo.',
    scene: 'c34b',
    profile: ['Đã xong: thiết kế và 2 bài đầu', 'Đang làm: ghi âm', 'Chậm nhẹ: sự cố kỹ thuật', 'Dự kiến: bản nháp thứ Sáu', 'Cần: Tom liên hệ người thử nghiệm, hạn thứ Tư tuần sau'],
    setup: 'Anna là quản lý. Hãy dùng thẻ thông tin để báo cáo và thống nhất các bước.',
    turns: [
      { npc: 'Can you give me an update on the project?', vi: 'Anna xin cập nhật.', opts: [ok('So far, we’ve completed the design and the first two lessons. Currently, I’m working on the audio.', 'Báo cáo rõ đã xong và đang làm.'), mid('Design finished. Audio now.', 'Hiểu được nhưng thiếu cấu trúc.'), bad('We haven’t done anything yet.', 'Thẻ ghi đã xong thiết kế và hai bài.')] },
      { npc: 'Are you on track?', vi: 'Anna hỏi có đúng tiến độ không.', opts: [ok('We’re a little behind schedule because of a technical issue, but I expect to have a draft ready by Friday.', 'Nêu chậm, nguyên nhân và dự kiến.'), bad('We’re far ahead of schedule.', 'Thẻ ghi bị chậm nhẹ.'), mid('A bit late.', 'Chưa nêu nguyên nhân và dự kiến.')] },
      { npc: 'Is there anything you need from the team?', vi: 'Anna hỏi bạn cần gì.', opts: [ok('Could you ask Tom to contact the testers? It would really help.', 'Nhờ lịch sự, cụ thể.'), mid('Tom testers.', 'Quá cộc.'), bad('Tom must do it now.', 'Mệnh lệnh, thiếu lịch sự.')] },
      { npc: 'Sure. By when do we need their feedback?', vi: 'Anna hỏi hạn phản hồi.', opts: [ok('By next Wednesday. Can we set that as the deadline?', 'Nêu hạn và đề nghị chốt.'), mid('Wednesday.', 'Đúng ý nhưng ngắn.'), bad('There is no deadline.', 'Thẻ ghi hạn thứ Tư tuần sau.')] },
      { npc: 'OK. So, to be clear: draft on Friday, feedback by next Wednesday?', vi: 'Anna xác nhận lại.', opts: [ok('Yes, that’s right. I’ll send a summary today.', 'Xác nhận và cam kết gửi tóm tắt.'), mid('Yes.', 'Đúng nhưng nên nói thêm bước tiếp.'), bad('No, I meant draft on Monday.', 'Thẻ ghi bản nháp vào thứ Sáu.')] }
    ],
    produce: P('Viết email 4–5 câu cho quản lý: báo cáo tiến độ, nêu khó khăn, nhờ một việc và xác nhận bước tiếp theo.',
      [[/\b(so far|i['’]?ve (completed|finished|done)|we['’]?ve (completed|finished|done))\b/i, 'Báo đã xong: So far, we’ve completed…'], [/\b(currently|i['’]?m working on|behind|challenge|issue|problem)\b/i, 'Nêu đang làm hoặc khó khăn.'], [/\b(could you|would you mind|i was wondering)\b/i, 'Nhờ lịch sự: Could you… ?'], [/\b(next steps?|i['’]?ll|just to confirm|by (monday|tuesday|wednesday|thursday|friday))\b/i, 'Xác nhận bước tiếp: I’ll… by Friday.']],
      'So far, we’ve completed the design. Currently, I’m working on the audio and we’re a little behind schedule. Could you ask Tom to contact the testers? I’ll send a summary by Friday.', 'Tiến độ → khó khăn → nhờ giúp → bước tiếp.', { minSentences: 4 }),
    can: ['Tôi báo cáo được tiến độ: đã xong, đang làm, khó khăn.', 'Tôi nhờ giúp lịch sự và đáp lại lời nhờ.', 'Tôi chốt được việc cần làm và hạn.', 'Tôi thuật lại được điều người khác nói.', 'Tôi làm rõ được hiểu nhầm nhẹ nhàng.']
  })
};

CONTENT['3.5'] = {
  story: 'Câu lạc bộ có buổi thảo luận về tin tức và công nghệ. Mỗi người chia sẻ một bài vừa đọc, tóm tắt ý chính và nói phản hồi của mình.',
  lessons: [
    L('3.5.1', 'Đọc và nghe tin ngắn', 'Tôi có thể hiểu ý chính của một tin ngắn và nói lại nguồn.', 'c35a',
      'Sara đọc to một tin ngắn về chiến dịch tiết kiệm nước. Chú ý các cụm báo nguồn tin như “according to” và “reportedly”.',
      [
        I('accordingto', 'According to the city council, water use has dropped by ten percent.', 'Theo hội đồng thành phố, lượng nước sử dụng đã giảm mười phần trăm.', 'i35_accordingto', '“According to + nguồn” = theo như…', { key: 'According to', sit: 'Bạn nêu nguồn của một thông tin.' }),
        I('announced', 'The city announced a new campaign to reduce waste.', 'Thành phố đã công bố một chiến dịch mới nhằm giảm rác thải.', 'i35_announced', '“Announce” = công bố.', { key: 'announced' }),
        I('percent', 'Around forty percent of households have joined so far.', 'Khoảng bốn mươi phần trăm hộ gia đình đã tham gia cho đến nay.', 'i35_percent', '“Around” = khoảng. Tỷ lệ: forty percent.', { key: 'percent' }),
        I('experts', 'Experts say the change could save millions of litres a year.', 'Các chuyên gia cho rằng thay đổi này có thể tiết kiệm hàng triệu lít mỗi năm.', 'i35_experts', '“Experts say” là cách báo nguồn không nêu tên.', { key: 'Experts say' }),
        I('critics', 'However, some critics argue that it isn’t enough.', 'Tuy nhiên, một số người chỉ trích cho rằng chừng đó là chưa đủ.', 'i35_critics', '“Argue that” = lập luận rằng.', { key: 'critics', sit: 'Bạn nêu quan điểm của người chỉ trích.' }),
        I('themain', 'The main point of the article is that small actions matter.', 'Ý chính của bài báo là những hành động nhỏ cũng có ý nghĩa.', 'i35_themain', '“The main point is that…” dẫn dắt ý chính.', { key: 'main point', sit: 'Bạn nói ý chính của bài báo.' })
      ],
      [
        D([
          ['Sara', 'I read a short article this morning. The city announced a new campaign to reduce waste.', 'Sáng nay mình đọc một bài báo ngắn. Thành phố công bố chiến dịch mới để giảm rác thải.'],
          ['Tom', 'Is it working?', 'Có hiệu quả không?'],
          ['Sara', 'According to the city council, water use has dropped by ten percent. Around forty percent of households have joined so far.', 'Theo hội đồng thành phố, lượng nước dùng đã giảm mười phần trăm. Khoảng bốn mươi phần trăm hộ gia đình đã tham gia.'],
          ['Lan', 'What do experts say?', 'Các chuyên gia nói gì?'],
          ['Sara', 'Experts say it could save millions of litres a year. However, some critics argue that it isn’t enough.', 'Các chuyên gia cho rằng nó có thể tiết kiệm hàng triệu lít mỗi năm. Tuy nhiên, một số người chỉ trích cho rằng chưa đủ.'],
          ['Lan', 'So what’s the main point?', 'Vậy ý chính là gì?'],
          ['Sara', 'That small actions matter.', 'Rằng những hành động nhỏ cũng có ý nghĩa.']
        ], G('Bao nhiêu phần trăm hộ gia đình đã tham gia?', 'Khoảng 40%', ['Khoảng 10%', 'Khoảng 14%'], 'Sara nói “Around forty percent”.')),
        PH(['accordingto', 'announced', 'percent', 'experts', 'critics', 'themain']),
        Q('Bạn muốn nêu nguồn thông tin. Câu nào hợp?', 'According to the report, prices have risen.', [['According the report, prices have risen.', 'Thiếu “to”: according to.'], ['By the report, prices have risen.', 'Cụm cố định là “according to”.']], 'According to + nguồn.'),
        F('Experts ___ the change could save millions of litres.', 'say', ['said me', 'tell'], '“Experts say…” báo nguồn không nêu tên.'),
        Q('Nghe và chọn phần trăm nước đã giảm.', '10%', ['14%', '40%'], 'Sara nói “dropped by ten percent”. Lưu ý -teen và -ty.', { listen: 'According to the city council, water use has dropped by ten percent.' }),
        M([['Theo như', 'according to'], ['Các chuyên gia cho rằng', 'experts say'], ['Người chỉ trích lập luận', 'critics argue'], ['Ý chính', 'the main point']], 'Nối cụm đọc tin với nghĩa.'),
        O('Sắp xếp: “Ý chính của bài báo là những hành động nhỏ cũng có ý nghĩa.”', 'The main point of the article is that small actions matter.'),
        P('Viết 3 câu tóm tắt một tin bạn vừa đọc (có thể tưởng tượng): nguồn tin, thông tin chính và ý chính.', [[/\b(according to|experts say|the report|the article|the news|the city)\b/i, 'Nêu nguồn: According to…'], [/\b(percent|%|million|dropped|increased|rose|fell|announced|launched)\b/i, 'Nêu thông tin chính (con số, hành động).'], [/\b(main point|in short|overall|the article (says|argues|shows))\b/i, 'Nêu ý chính: The main point is that…']], 'According to the news, the city announced a new bus line. Around thirty percent of people use it. The main point is that public transport is growing.', 'Nguồn → thông tin → ý chính.', { minSentences: 3, uses: ['accordingto', 'themain'] })
      ]),

    L('3.5.2', 'Câu bị động cơ bản', 'Tôi có thể mô tả việc gì được làm, được tạo ra hoặc được sử dụng mà không cần nêu ai làm.', 'c35b',
      'Ben giải thích về ứng dụng học tiếng Anh mà nhóm đang làm: nó được thiết kế thế nào, ai dùng nó và khi nào nó được ra mắt.',
      [
        I('isused', 'The app is used by thousands of learners every day.', 'Ứng dụng được hàng nghìn người học dùng mỗi ngày.', 'i35_isused', 'Bị động hiện tại: is/are + V3 (+ by + người làm).', { key: 'is used', sit: 'Bạn nói ứng dụng được nhiều người học dùng.' }),
        I('waslaunched', 'It was launched in 2023.', 'Nó được ra mắt vào năm 2023.', 'i35_waslaunched', 'Bị động quá khứ: was/were + V3.', { key: 'launched' }),
        I('isbeing', 'New lessons are being added right now.', 'Các bài học mới đang được thêm vào ngay lúc này.', 'i35_isbeing', 'Bị động tiếp diễn: is/are being + V3.', { key: 'being added' }),
        I('hasbeen', 'The audio has been recorded by native speakers.', 'Phần âm thanh đã được ghi bởi người bản ngữ.', 'i35_hasbeen', 'Bị động hiện tại hoàn thành: has/have been + V3.', { key: 'has been', sit: 'Bạn nói phần âm thanh đã được người bản ngữ ghi.' }),
        I('willbe', 'A new version will be released next month.', 'Một phiên bản mới sẽ được phát hành vào tháng sau.', 'i35_willbe', 'Bị động tương lai: will be + V3.', { key: 'will be released' }),
        I('whyuse', 'We use the passive when the action is more important than the person.', 'Chúng ta dùng bị động khi hành động quan trọng hơn người làm.', 'i35_whyuse', 'Dùng bị động khi không biết/không cần nêu ai làm.', { key: 'passive' })
      ],
      [
        D([
          ['Ben', 'Let me tell you about our app. It was launched in 2023.', 'Để mình kể về ứng dụng của chúng ta. Nó được ra mắt vào năm 2023.'],
          ['Tom', 'Who uses it?', 'Ai dùng nó?'],
          ['Ben', 'It’s used by thousands of learners every day.', 'Nó được hàng nghìn người học dùng mỗi ngày.'],
          ['Lan', 'And the audio?', 'Còn phần âm thanh?'],
          ['Ben', 'It has been recorded by native speakers. New lessons are being added right now.', 'Nó đã được người bản ngữ ghi. Các bài mới đang được thêm vào ngay bây giờ.'],
          ['Tom', 'What’s next?', 'Tiếp theo là gì?'],
          ['Ben', 'A new version will be released next month.', 'Một phiên bản mới sẽ được phát hành vào tháng sau.']
        ], G('Khi nào có phiên bản mới?', 'Tháng sau', ['Năm sau', 'Ngay hôm nay'], 'Ben nói “will be released next month”.')),
        PH(['isused', 'waslaunched', 'isbeing', 'hasbeen', 'willbe', 'whyuse']),
        F('The app ___ launched in 2023.', 'was', ['is', 'has'], 'Bị động quá khứ: was + V3.'),
        F('New lessons are ___ added right now.', 'being', ['been', 'be'], 'Bị động tiếp diễn: are being + V3.'),
        Q('Chọn câu bị động đúng.', 'A new version will be released next month.', [['A new version will release next month.', 'Phiên bản không tự phát hành; cần bị động: will be released.'], ['A new version will be release next month.', 'Sau be cần V3: released.']], 'will be + V3.'),
        Q('Nghe và chọn: ai ghi âm phần audio?', 'Người bản ngữ', ['Giáo viên', 'Học viên'], 'Ben nói “recorded by native speakers”.', { listen: 'The audio has been recorded by native speakers.' }),
        M([['is used', 'bị động hiện tại'], ['was launched', 'bị động quá khứ'], ['has been recorded', 'bị động hoàn thành'], ['will be released', 'bị động tương lai']], 'Nối dạng bị động với thì.'),
        P('Viết 3 câu bị động về một sản phẩm hoặc nơi bạn biết: một câu quá khứ, một câu hiện tại và một câu tương lai.', [[/\b(was|were)\s+\w+(ed|en|ne|wn|ht|ut|t)\b/i, 'Bị động quá khứ: was built / was opened.'], [/\b(is|are)\s+\w+(ed|en|ne|wn|ht|ut|t)\b/i, 'Bị động hiện tại: is used / is sold.'], [/\bwill be\s+\w+/i, 'Bị động tương lai: will be released.']], 'The cafe was opened in 2020. It is visited by many students. A new branch will be opened next year.', 'be + V3.', { minSentences: 3, uses: ['isused', 'waslaunched'] })
      ]),

    L('3.5.3', 'Mệnh đề quan hệ đơn giản', 'Tôi có thể mô tả người, vật và nơi chốn bằng who, which, that và where.', 'c35a',
      'Sara giới thiệu các ứng dụng cô thích. Cô mô tả mỗi ứng dụng bằng mệnh đề quan hệ để nói rõ nó là gì.',
      [
        I('whoapp', 'A teacher who works abroad created this app.', 'Một giáo viên làm việc ở nước ngoài đã tạo ra ứng dụng này.', 'i35_whoapp', '“Who” cho người.', { key: 'who', sit: 'Bạn mô tả người tạo ra ứng dụng.' }),
        I('whichapp', 'It’s an app which helps you practise listening.', 'Đó là ứng dụng giúp bạn luyện nghe.', 'i35_whichapp', '“Which/that” cho vật.', { key: 'which' }),
        I('thatapp', 'The video that I watched yesterday was really useful.', 'Video mà mình xem hôm qua rất hữu ích.', 'i35_thatapp', '“That” có thể thay who/which trong câu xác định.', { key: 'that' }),
        I('whereplace', 'This is the website where I found the recipe.', 'Đây là trang web nơi mình tìm thấy công thức.', 'i35_whereplace', '“Where” cho nơi chốn.', { key: 'where', sit: 'Bạn chỉ trang web nơi bạn tìm thấy công thức.' }),
        I('whosename', 'I know a girl whose brother designs apps.', 'Mình biết một cô gái có anh trai thiết kế ứng dụng.', 'i35_whosename', '“Whose” chỉ sở hữu.', { key: 'whose' }),
        I('somethingthat', 'It’s something that you can use on your phone.', 'Đó là thứ bạn có thể dùng trên điện thoại.', 'i35_somethingthat', 'Mệnh đề quan hệ giúp mô tả khi quên từ chính xác.', { key: 'something' })
      ],
      [
        D([
          ['Sara', 'Have you tried this app? It’s an app which helps you practise listening.', 'Bạn đã thử ứng dụng này chưa? Đó là ứng dụng giúp bạn luyện nghe.'],
          ['Lan', 'Who made it?', 'Ai làm ra nó?'],
          ['Sara', 'A teacher who works abroad created it. It’s something that you can use on your phone.', 'Một giáo viên làm việc ở nước ngoài tạo ra nó. Bạn có thể dùng trên điện thoại.'],
          ['Tom', 'Where did you find it?', 'Bạn tìm thấy nó ở đâu?'],
          ['Sara', 'On a website where people share study tips.', 'Trên một trang web nơi mọi người chia sẻ mẹo học.'],
          ['Lan', 'I know a girl whose brother designs apps. Maybe she can help.', 'Mình biết một cô gái có anh trai thiết kế ứng dụng. Có thể cô ấy giúp được.']
        ], G('Sara tìm thấy ứng dụng ở đâu?', 'Trên một trang web chia sẻ mẹo học', ['Ở cửa hàng', 'Qua bạn bè'], 'Sara nói “a website where people share study tips”.')),
        PH(['whoapp', 'whichapp', 'thatapp', 'whereplace', 'whosename', 'somethingthat']),
        F('A teacher ___ works abroad created this app.', 'who', ['which', 'where'], '“Who” dùng cho người.'),
        F('This is the website ___ I found the recipe.', 'where', ['who', 'whose'], '“Where” dùng cho nơi chốn.'),
        M([['người', 'who'], ['vật', 'which / that'], ['nơi chốn', 'where'], ['sở hữu', 'whose']], 'Nối đại từ quan hệ với cách dùng.'),
        Q('Chọn câu đúng.', 'It’s an app that helps you practise listening.', [['It’s an app who helps you practise listening.', '“Who” chỉ dùng cho người.'], ['It’s an app where helps you practise listening.', '“Where” dùng cho nơi chốn.']], 'Vật → which/that.'),
        Q('Nghe và chọn ứng dụng giúp làm gì.', 'Luyện nghe', ['Luyện viết', 'Học từ vựng'], 'Sara nói “helps you practise listening”.', { listen: 'It’s an app which helps you practise listening.' }),
        P('Viết 3 câu giới thiệu: một người (who), một thứ (which/that) và một nơi (where) mà bạn biết.', [[/\bwho\s+\w+/i, 'Dùng who: a friend who…'], [/\b(which|that)\s+\w+/i, 'Dùng which/that: an app that…'], [/\bwhere\s+\w+/i, 'Dùng where: a cafe where…']], 'I have a friend who teaches English. I use an app that helps me learn words. I know a cafe where you can study.', 'who (người), which/that (vật), where (nơi).', { minSentences: 3, uses: ['whoapp', 'whereplace'] })
      ]),

    L('3.5.4', 'Thói quen dùng công nghệ', 'Tôi có thể nói về thói quen dùng điện thoại, mạng xã hội và ứng dụng.', 'c35b',
      'Nhóm nói chuyện về thời gian dùng điện thoại. Mỗi người chia sẻ thói quen và cách kiểm soát.',
      [
        I('screentime', 'I spend about three hours a day on my phone.', 'Mình dùng điện thoại khoảng ba giờ mỗi ngày.', 'i35_screentime', '“Spend time + V-ing/on + danh từ”.', { key: 'spend', sit: 'Bạn nói mình dùng điện thoại ba giờ mỗi ngày.' }),
        I('addicted', 'I’m getting addicted to short videos.', 'Mình đang bị nghiện video ngắn.', 'i35_addicted', '“Get addicted to” = bị nghiện.', { key: 'addicted' }),
        I('notifications', 'I turn off notifications at night so I can sleep.', 'Mình tắt thông báo vào ban đêm để ngủ.', 'i35_notifications', '“Turn off” = tắt.', { key: 'notifications', sit: 'Bạn tắt thông báo ban đêm để ngủ.' }),
        I('limit', 'I try to limit my screen time to two hours.', 'Mình cố giới hạn thời gian màn hình ở hai giờ.', 'i35_limit', '“Limit … to …” = giới hạn ở…', { key: 'limit' }),
        I('scrolling', 'I waste a lot of time scrolling through social media.', 'Mình phí nhiều thời gian lướt mạng xã hội.', 'i35_scrolling', '“Waste time + V-ing” = phí thời gian làm gì.', { key: 'scrolling' }),
        I('beneficial', 'On the positive side, I stay in touch with friends abroad.', 'Về mặt tích cực, mình giữ liên lạc với bạn ở nước ngoài.', 'i35_beneficial', '“On the positive/negative side” = về mặt tích cực/tiêu cực.', { key: 'positive side', sit: 'Bạn nêu mặt tích cực của mạng xã hội.' })
      ],
      [
        D([
          ['Anna', 'How much time do you spend on your phone?', 'Bạn dùng điện thoại bao nhiêu thời gian?'],
          ['Tom', 'About three hours a day, mostly on short videos. I’m getting a bit addicted.', 'Khoảng ba giờ mỗi ngày, chủ yếu video ngắn. Mình đang hơi nghiện.'],
          ['Lan', 'I waste a lot of time scrolling, so I try to limit my screen time to two hours.', 'Mình phí nhiều thời gian lướt nên mình cố giới hạn ở hai giờ.'],
          ['Anna', 'Does it work?', 'Có hiệu quả không?'],
          ['Lan', 'Sometimes. I turn off notifications at night, which helps me sleep.', 'Đôi khi. Mình tắt thông báo ban đêm, điều đó giúp mình ngủ.'],
          ['Tom', 'On the positive side, I stay in touch with friends abroad.', 'Về mặt tích cực, mình giữ liên lạc với bạn ở nước ngoài.']
        ], G('Lan giới hạn thời gian màn hình ở mức nào?', 'Hai giờ', ['Một giờ', 'Ba giờ'], 'Lan nói “limit my screen time to two hours”.')),
        PH(['screentime', 'addicted', 'notifications', 'limit', 'scrolling', 'beneficial']),
        F('I spend about three hours a day ___ my phone.', 'on', ['in', 'at'], '“Spend time on + danh từ”.'),
        F('I waste a lot of time ___ through social media. (scroll)', 'scrolling', [], 'Waste time + V-ing.'),
        Q('Nghe và chọn việc Lan làm ban đêm.', 'Tắt thông báo', ['Tắt điện thoại', 'Đọc tin tức'], 'Lan nói “I turn off notifications at night”.', { listen: 'I turn off notifications at night, which helps me sleep.' }),
        M([['bị nghiện', 'get addicted'], ['giới hạn', 'limit'], ['lướt', 'scroll'], ['tắt thông báo', 'turn off notifications']], 'Nối cụm với nghĩa.'),
        O('Sắp xếp: “Mình tắt thông báo vào ban đêm để ngủ.”', 'I turn off notifications at night so I can sleep.'),
        P('Viết 4 câu về thói quen dùng điện thoại của bạn: thời gian, điều bạn làm nhiều nhất, điều bạn muốn thay đổi và một mặt tích cực.', [[/\bi spend\b|\b(hours?|minutes?) a day\b/i, 'Nói thời gian: I spend about two hours a day…'], [/\b(mostly|mainly|most of the time|i (often|usually) \w+)\b/i, 'Nói thói quen chính.'], [/\b(i (try|want|would like|should) to|limit|cut down|reduce)\b/i, 'Nói điều muốn thay đổi: I’d like to limit…'], [/\b(on the positive side|helps me|useful|stay in touch)\b/i, 'Nêu mặt tích cực.']], 'I spend about two hours a day on my phone. I mostly watch videos. I’d like to limit my screen time. On the positive side, I stay in touch with friends.', 'Thời gian → thói quen → thay đổi → tích cực.', { minSentences: 4, uses: ['screentime', 'limit'] })
      ]),

    L('3.5.5', 'Tóm tắt và nêu phản hồi', 'Tôi có thể tóm tắt một nội dung ngắn trong vài câu và nêu phản hồi của mình.', 'c35a',
      'Sau khi nghe một bản tin, Lan tóm tắt cho nhóm và nêu phản hồi cá nhân. Một bản tóm tắt tốt chỉ có ý chính, không lặp lại hết chi tiết.',
      [
        I('inshort', 'In short, the article is about how technology changes our habits.', 'Nói ngắn gọn, bài báo nói về cách công nghệ thay đổi thói quen của chúng ta.', 'i35_inshort', '“In short” / “To sum up” mở đầu tóm tắt.', { key: 'In short', sit: 'Bạn mở đầu bản tóm tắt.' }),
        I('firstly', 'First, it describes the problem. Then it gives two examples.', 'Đầu tiên, nó mô tả vấn đề. Sau đó nó đưa ra hai ví dụ.', 'i35_firstly', 'Trình tự: first, then, finally.', { key: 'First' }),
        I('theauthor', 'The author argues that we should use technology more carefully.', 'Tác giả lập luận rằng chúng ta nên dùng công nghệ cẩn thận hơn.', 'i35_theauthor', '“The author argues that…” = tác giả lập luận.', { key: 'author' }),
        I('ifoundit', 'I found it interesting, but a bit one-sided.', 'Mình thấy nó thú vị nhưng hơi một chiều.', 'i35_ifoundit', '“Found it + tính từ” = thấy nó… “One-sided” = một chiều.', { key: 'found', sit: 'Bạn nhận xét bài thú vị nhưng hơi một chiều.' }),
        I('iagreewith', 'I agree with the main idea, but I’d add that education matters too.', 'Mình đồng ý với ý chính, nhưng mình muốn thêm rằng giáo dục cũng quan trọng.', 'i35_iagreewith', 'Đồng ý rồi bổ sung ý mới.', { key: 'agree with' }),
        I('whatwasit', 'What was the most surprising part for you?', 'Phần nào làm bạn ngạc nhiên nhất?', 'i35_whatwasit', 'Hỏi phản hồi của người nghe.', { key: 'surprising', sit: 'Bạn hỏi người khác phần nào làm họ ngạc nhiên nhất.' })
      ],
      [
        D([
          ['Anna', 'Lan, can you summarise the article for us?', 'Lan, bạn tóm tắt bài báo cho chúng mình được không?'],
          ['Lan', 'In short, it’s about how technology changes our habits. First, it describes the problem. Then it gives two examples.', 'Nói ngắn gọn, nó nói về cách công nghệ thay đổi thói quen. Đầu tiên mô tả vấn đề. Sau đó đưa hai ví dụ.'],
          ['Anna', 'What does the author think?', 'Tác giả nghĩ gì?'],
          ['Lan', 'The author argues that we should use technology more carefully.', 'Tác giả lập luận rằng chúng ta nên dùng công nghệ cẩn thận hơn.'],
          ['Anna', 'And what did you think of it?', 'Còn bạn thấy thế nào?'],
          ['Lan', 'I found it interesting, but a bit one-sided. I agree with the main idea, but I’d add that education matters too.', 'Mình thấy nó thú vị nhưng hơi một chiều. Mình đồng ý với ý chính nhưng muốn thêm rằng giáo dục cũng quan trọng.']
        ], G('Lan thấy bài báo thế nào?', 'Thú vị nhưng hơi một chiều', ['Rất chán', 'Hoàn toàn sai'], 'Lan nói “interesting, but a bit one-sided”.')),
        PH(['inshort', 'firstly', 'theauthor', 'ifoundit', 'iagreewith', 'whatwasit']),
        Q('Bạn mở đầu bản tóm tắt. Câu nào hợp?', 'In short, the article is about how technology changes our habits.', [['The first paragraph says the first thing.', 'Đây là chi tiết, không phải mở đầu tóm tắt.'], ['I think technology is bad.', 'Đây là ý kiến, chưa phải tóm tắt.']], 'Tóm tắt mở bằng ý chính.'),
        F('The author ___ that we should use technology more carefully.', 'argues', ['asks', 'tells'], '“Argues that” = lập luận rằng.'),
        Q('Nghe và chọn điều Lan thêm vào.', 'Giáo dục cũng quan trọng', ['Giá cả quan trọng', 'Tốc độ quan trọng'], 'Lan nói “education matters too”.', { listen: 'I agree with the main idea, but I’d add that education matters too.' }),
        OD('Sắp xếp thành bản tóm tắt ngắn.', [['Lan', 'In short, the article is about technology and habits.'], ['Lan', 'First, it describes the problem.'], ['Lan', 'Then it gives two examples.'], ['Lan', 'The author argues that we should be careful.']], 'Mở đầu → trình tự → ý tác giả.'),
        O('Sắp xếp: “Mình thấy nó thú vị nhưng hơi một chiều.”', 'I found it interesting, but a bit one-sided.'),
        P('Viết 4 câu tóm tắt một bài báo/video bạn biết và nêu phản hồi: mở đầu, ý chính, ý tác giả và nhận xét của bạn.', [[/\b(in short|to sum up|in summary|it['’]?s about)\b/i, 'Mở đầu: In short, it’s about…'], [/\b(first|then|also|finally)\b/i, 'Trình tự: First… Then…'], [/\b(the author|the writer|the speaker|they) (argues|says|thinks|suggests)\b/i, 'Ý tác giả: The author argues that…'], [/\b(i found|i thought|i agree|in my opinion|i think)\b/i, 'Nhận xét: I found it interesting…']], 'In short, it’s about healthy eating. First, it describes the problem. The author argues that we should eat more vegetables. I found it useful.', 'Tóm tắt → ý tác giả → nhận xét.', { minSentences: 4, uses: ['inshort', 'ifoundit'] })
      ])
  ],
  task: T({
    title: 'Nghe/đọc một nội dung ngắn, tóm tắt và nêu phản hồi',
    goal: 'Tóm tắt một bản tin ngắn về công nghệ, nêu nguồn và đưa phản hồi cá nhân.',
    scene: 'c35b',
    profile: ['Bài: thành phố ra mắt ứng dụng học tiếng Anh miễn phí', 'Nguồn: hội đồng thành phố', 'Số liệu: 5.000 người dùng trong tháng đầu', 'Ý tác giả: công nghệ nên hỗ trợ học tập', 'Phản hồi của bạn: hữu ích nhưng cần thêm bài tập nói'],
    setup: 'Anna hỏi bạn về bài báo. Hãy dùng thẻ thông tin để tóm tắt và nêu phản hồi.',
    turns: [
      { npc: 'Did you read the article about the new app?', vi: 'Anna hỏi bạn đã đọc bài chưa.', opts: [ok('Yes. In short, the city launched a free English-learning app.', 'Mở đầu tóm tắt rõ ràng.'), mid('Yes. App.', 'Hiểu được nhưng quá ngắn.'), bad('No, I never read the news.', 'Thẻ ghi bạn đã đọc.')] },
      { npc: 'Who said it was successful?', vi: 'Anna hỏi nguồn.', opts: [ok('According to the city council, five thousand people used it in the first month.', 'Nêu nguồn và số liệu.'), bad('I heard it from a friend, maybe fifty people.', 'Thẻ ghi nguồn là hội đồng thành phố, 5.000 người.'), mid('City.', 'Thiếu thông tin.')] },
      { npc: 'What does the writer think?', vi: 'Anna hỏi quan điểm tác giả.', opts: [ok('The writer argues that technology should support learning, not replace teachers.', 'Nêu ý tác giả hợp lý, gần với thẻ.'), mid('Technology good.', 'Quá chung chung.'), bad('The writer says apps are useless.', 'Không khớp thẻ.')] },
      { npc: 'And what did you think?', vi: 'Anna hỏi phản hồi cá nhân.', opts: [ok('I found it useful, but I’d add that it needs more speaking exercises.', 'Nhận xét và bổ sung, đúng thẻ.'), mid('It’s OK.', 'Thiếu cụ thể.'), bad('I found it perfect and nothing should change.', 'Thẻ ghi cần thêm bài tập nói.')] },
      { npc: 'Interesting. What was the most surprising part?', vi: 'Anna hỏi phần ngạc nhiên nhất.', opts: [ok('The number of users. Five thousand in one month is more than I expected.', 'Trả lời cụ thể và liên hệ số liệu.'), mid('Everything.', 'Quá chung.'), bad('Nothing is true.', 'Không phù hợp.')] }
    ],
    produce: P('Viết 4–5 câu tóm tắt một bản tin ngắn bạn biết: mở đầu, nguồn, ý chính, ý tác giả và phản hồi của bạn.',
      [[/\b(in short|to sum up|it['’]?s about|the article)\b/i, 'Mở đầu: In short, the article is about…'], [/\b(according to|experts say|the report|the city|the council)\b/i, 'Nêu nguồn: According to…'], [/\b(the (author|writer) (argues|says|thinks)|the main point)\b/i, 'Nêu ý tác giả.'], [/\b(i found|i think|in my opinion|i agree)\b/i, 'Nêu phản hồi: I found it…']],
      'In short, the article is about a free English app. According to the city council, five thousand people used it. The writer argues that technology should support learning. I found it useful, but it needs more speaking exercises.', 'Tóm tắt → nguồn → ý tác giả → phản hồi.', { minSentences: 4 }),
    can: ['Tôi hiểu ý chính của một tin ngắn và nêu nguồn.', 'Tôi dùng được câu bị động cơ bản.', 'Tôi mô tả được người, vật, nơi bằng mệnh đề quan hệ.', 'Tôi nói được thói quen dùng công nghệ.', 'Tôi tóm tắt được nội dung và nêu phản hồi.']
  })
};

CONTENT['3.6'] = {
  story: 'Lan được mời thuyết trình 2–3 phút về dự án của nhóm trong buổi giới thiệu cuối tháng. Cô học cách mở đầu, sắp xếp ý, đưa ví dụ, kết luận và trả lời câu hỏi.',
  lessons: [
    L('3.6.1', 'Mở đầu bài thuyết trình', 'Tôi có thể chào, giới thiệu bản thân và chủ đề trong 20–30 giây.', 'c36a',
      'Lan đứng trước nhóm. Một phần mở đầu tốt cho người nghe biết bạn là ai, bạn nói về gì và bài nói có những phần nào.',
      [
        I('goodmorning', 'Good morning, everyone. Thank you for coming.', 'Chào buổi sáng mọi người. Cảm ơn vì đã đến.', 'i36_goodmorning', 'Chào và cảm ơn người nghe.', { key: 'Thank you for coming' }),
        I('myname', 'My name is Lan, and I’m part of the app team.', 'Tên mình là Lan, và mình thuộc nhóm ứng dụng.', 'i36_myname', 'Giới thiệu ngắn gọn vai trò.', { key: 'part of' }),
        I('todayiwill', 'Today I’m going to talk about how we built our English-learning app.', 'Hôm nay mình sẽ nói về cách chúng mình xây dựng ứng dụng học tiếng Anh.', 'i36_todayiwill', '“I’m going to talk about…” nêu chủ đề.', { key: 'talk about', sit: 'Bạn nêu chủ đề bài nói.' }),
        I('threeparts', 'My talk has three parts: the problem, the solution and the results.', 'Bài nói của mình có ba phần: vấn đề, giải pháp và kết quả.', 'i36_threeparts', 'Cho người nghe biết cấu trúc.', { key: 'three parts', sit: 'Bạn cho người nghe biết bài nói gồm ba phần.' }),
        I('itwilltake', 'It will take about three minutes.', 'Bài nói sẽ mất khoảng ba phút.', 'i36_itwilltake', 'Cho biết thời lượng.', { key: 'take about' }),
        I('questionsat', 'Please save your questions until the end.', 'Xin để dành câu hỏi đến cuối.', 'i36_questionsat', 'Cách nói lịch sự về thời điểm hỏi.', { key: 'questions' })
      ],
      [
        D([
          ['Lan', 'Good morning, everyone. Thank you for coming.', 'Chào buổi sáng mọi người. Cảm ơn vì đã đến.'],
          ['Lan', 'My name is Lan, and I’m part of the app team.', 'Tên mình là Lan, và mình thuộc nhóm ứng dụng.'],
          ['Lan', 'Today I’m going to talk about how we built our English-learning app.', 'Hôm nay mình sẽ nói về cách chúng mình xây dựng ứng dụng học tiếng Anh.'],
          ['Lan', 'My talk has three parts: the problem, the solution and the results.', 'Bài nói của mình có ba phần: vấn đề, giải pháp và kết quả.'],
          ['Lan', 'It will take about three minutes. Please save your questions until the end.', 'Bài nói sẽ mất khoảng ba phút. Xin để câu hỏi đến cuối.']
        ], G('Bài nói gồm mấy phần?', 'Ba phần', ['Hai phần', 'Năm phần'], 'Lan nói “three parts”.')),
        PH(['goodmorning', 'myname', 'todayiwill', 'threeparts', 'itwilltake', 'questionsat']),
        OD('Sắp xếp thành phần mở đầu.', [['Lan', 'Good morning, everyone.'], ['Lan', 'My name is Lan.'], ['Lan', 'Today I’m going to talk about our app.'], ['Lan', 'My talk has three parts.']], 'Chào → giới thiệu → chủ đề → cấu trúc.'),
        Q('Câu nào cho người nghe biết cấu trúc bài nói?', 'My talk has three parts: the problem, the solution and the results.', ['Thank you for coming.', 'My name is Lan.'], 'Nêu rõ các phần giúp người nghe dễ theo dõi.'),
        F('Today I’m going to ___ about how we built our app.', 'talk', ['say', 'tell'], '“Talk about” = nói về.'),
        Q('Nghe và chọn thời lượng bài nói.', 'Khoảng ba phút', ['Khoảng ba giờ', 'Khoảng 13 phút'], 'Lan nói “about three minutes”.', { listen: 'It will take about three minutes. Please save your questions until the end.' }),
        O('Sắp xếp: “Xin để dành câu hỏi đến cuối.”', 'Please save your questions until the end.'),
        S(['Good morning, everyone.', 'Today I’m going to talk about our app.', 'My talk has three parts.']),
        P('Viết phần mở đầu 4 câu cho một bài nói của bạn: chào, giới thiệu bản thân, chủ đề và cấu trúc.', [[/\b(good (morning|afternoon|evening)|hello|hi everyone)\b/i, 'Chào người nghe.'], [/\b(my name is|i['’]?m)\b/i, 'Giới thiệu: My name is…'], [/\b(going to talk about|going to present|today i|i['’]?d like to talk about)\b/i, 'Nêu chủ đề: Today I’m going to talk about…'], [/\b(three|two|four) parts?\b|\bfirst(ly)?\b/i, 'Nêu cấu trúc: My talk has three parts.']], 'Good morning, everyone. My name is Lan. Today I’m going to talk about our app. My talk has three parts.', 'Chào → giới thiệu → chủ đề → cấu trúc.', { minSentences: 4, uses: ['goodmorning', 'threeparts'] })
      ]),

    L('3.6.2', 'Sắp xếp ý và chuyển ý', 'Tôi có thể nối các phần của bài nói bằng câu chuyển ý.', 'c36b',
      'Lan đang ở giữa bài nói. Mỗi lần chuyển sang phần mới, cô dùng một câu chuyển ý để người nghe không bị lạc.',
      [
        I('letmestart', 'Let me start with the problem.', 'Để mình bắt đầu với vấn đề.', 'i36_letmestart', '“Let me start with…” mở phần đầu.', { key: 'start with' }),
        I('movingon', 'Now, moving on to the solution.', 'Bây giờ, chuyển sang giải pháp.', 'i36_movingon', '“Moving on to…” = chuyển sang…', { key: 'moving on', sit: 'Bạn chuyển sang phần giải pháp.' }),
        I('turningto', 'Turning to the results, we have some interesting numbers.', 'Chuyển sang kết quả, chúng mình có vài con số thú vị.', 'i36_turningto', '“Turning to…” cũng dùng để chuyển ý.', { key: 'Turning to' }),
        I('asImentioned', 'As I mentioned earlier, our users want short lessons.', 'Như mình đã đề cập, người dùng muốn bài học ngắn.', 'i36_asImentioned', '“As I mentioned earlier” nhắc lại ý trước.', { key: 'mentioned' }),
        I('thisleadsme', 'This leads me to my next point.', 'Điều này dẫn mình đến ý tiếp theo.', 'i36_thisleadsme', 'Cầu nối giữa hai ý.', { key: 'leads me', sit: 'Bạn dẫn sang ý tiếp theo.' }),
        I('tosum', 'To sum up, we solved the problem in three steps.', 'Tóm lại, chúng mình giải quyết vấn đề trong ba bước.', 'i36_tosum', '“To sum up” báo hiệu phần kết.', { key: 'To sum up' })
      ],
      [
        D([
          ['Lan', 'Let me start with the problem. Many learners find long lessons boring.', 'Để mình bắt đầu với vấn đề. Nhiều người học thấy bài dài rất chán.'],
          ['Lan', 'Now, moving on to the solution. We created lessons that take five minutes.', 'Bây giờ chuyển sang giải pháp. Chúng mình tạo bài học chỉ mất năm phút.'],
          ['Lan', 'As I mentioned earlier, our users want short lessons. This leads me to my next point.', 'Như mình đã đề cập, người dùng muốn bài ngắn. Điều này dẫn mình đến ý tiếp theo.'],
          ['Lan', 'Turning to the results, we have some interesting numbers.', 'Chuyển sang kết quả, chúng mình có vài con số thú vị.'],
          ['Lan', 'To sum up, we solved the problem in three steps.', 'Tóm lại, chúng mình giải quyết vấn đề trong ba bước.']
        ], G('Bài học trong ứng dụng dài bao lâu?', 'Năm phút', ['Năm mươi phút', 'Một giờ'], 'Lan nói “lessons that take five minutes”.')),
        PH(['letmestart', 'movingon', 'turningto', 'asImentioned', 'thisleadsme', 'tosum']),
        M([['Bắt đầu', 'Let me start with…'], ['Chuyển sang', 'Moving on to…'], ['Nhắc lại ý trước', 'As I mentioned…'], ['Tóm lại', 'To sum up…']], 'Nối cụm chuyển ý với chức năng.'),
        Q('Bạn muốn chuyển sang phần giải pháp. Câu nào hợp?', 'Now, moving on to the solution.', [['And then, and then, solution.', 'Thiếu rõ ràng.'], ['I don’t know what to say next.', 'Không nên nói trong thuyết trình.']], 'Moving on to + phần tiếp theo.'),
        F('___ I mentioned earlier, our users want short lessons.', 'As', ['Like', 'When'], '“As I mentioned earlier” là cụm cố định.'),
        Q('Nghe và chọn phần Lan sắp nói.', 'Kết quả', ['Vấn đề', 'Giải pháp'], 'Lan nói “Turning to the results”.', { listen: 'Turning to the results, we have some interesting numbers.' }),
        OD('Sắp xếp thành các câu chuyển ý đúng thứ tự.', [['Lan', 'Let me start with the problem.'], ['Lan', 'Now, moving on to the solution.'], ['Lan', 'Turning to the results, we have some interesting numbers.'], ['Lan', 'To sum up, we solved the problem.']], 'Vấn đề → giải pháp → kết quả → tóm lại.'),
        O('Sắp xếp: “Điều này dẫn mình đến ý tiếp theo.”', 'This leads me to my next point.'),
        P('Viết 4 câu chuyển ý cho bài nói của bạn: bắt đầu, chuyển sang phần hai, chuyển sang phần ba và tóm lại.', [[/\b(let me start|first(ly)?|to begin)\b/i, 'Bắt đầu: Let me start with…'], [/\b(moving on|next|now,? let[’']?s)\b/i, 'Chuyển ý: Moving on to…'], [/\b(turning to|finally|lastly|let[’']?s look at)\b/i, 'Chuyển sang phần ba: Turning to…'], [/\b(to sum up|in conclusion|to conclude|in short)\b/i, 'Tóm lại: To sum up…']], 'Let me start with the problem. Moving on to the solution. Turning to the results. To sum up, it worked.', 'Bắt đầu → chuyển → chuyển → tóm lại.', { minSentences: 4, uses: ['movingon', 'tosum'] })
      ]),

    L('3.6.3', 'Ví dụ, số liệu và hình ảnh', 'Tôi có thể làm ý của mình rõ hơn bằng ví dụ, con số và mô tả hình ảnh.', 'c36a',
      'Lan chỉ vào biểu đồ trên màn hình. Một bài nói tốt có ví dụ và số liệu cụ thể, không chỉ nói chung chung.',
      [
        I('forexample', 'For example, one user improved her score in just two weeks.', 'Chẳng hạn, một người dùng đã cải thiện điểm chỉ trong hai tuần.', 'i36_forexample', 'Ví dụ cụ thể thuyết phục hơn lời khẳng định chung.', { key: 'example' }),
        I('asyoucansee', 'As you can see on this chart, usage doubled in March.', 'Như bạn thấy trên biểu đồ này, lượng sử dụng đã tăng gấp đôi vào tháng Ba.', 'i36_asyoucansee', '“As you can see” dẫn sang hình ảnh. “Double” = tăng gấp đôi.', { key: 'As you can see', sit: 'Bạn chỉ vào biểu đồ và nói lượng sử dụng tăng gấp đôi.' }),
        I('increased', 'The number of users increased from 1,000 to 5,000.', 'Số người dùng đã tăng từ 1.000 lên 5.000.', 'i36_increased', '“Increase from … to …” = tăng từ … lên…', { key: 'increased' }),
        I('amajority', 'The majority of users are between twenty and thirty.', 'Phần lớn người dùng ở độ tuổi từ hai mươi đến ba mươi.', 'i36_amajority', '“The majority of” = phần lớn.', { key: 'majority', sit: 'Bạn nói phần lớn người dùng từ 20 đến 30 tuổi.' }),
        I('whatthismeans', 'What this means is that short lessons work.', 'Điều này có nghĩa là bài học ngắn hiệu quả.', 'i36_whatthismeans', '“What this means is…” giải thích ý nghĩa số liệu.', { key: 'What this means' }),
        I('quote', 'One learner told us, “I finally feel confident speaking.”', 'Một người học nói với chúng mình: “Cuối cùng tôi đã thấy tự tin khi nói.”', 'i36_quote', 'Trích lời người dùng làm bài nói sinh động.', { key: 'told us' })
      ],
      [
        D([
          ['Lan', 'As you can see on this chart, usage doubled in March.', 'Như bạn thấy trên biểu đồ này, lượng sử dụng tăng gấp đôi vào tháng Ba.'],
          ['Lan', 'The number of users increased from one thousand to five thousand.', 'Số người dùng tăng từ một nghìn lên năm nghìn.'],
          ['Lan', 'The majority of users are between twenty and thirty.', 'Phần lớn người dùng ở độ tuổi từ hai mươi đến ba mươi.'],
          ['Lan', 'What this means is that short lessons work for busy people.', 'Điều này có nghĩa là bài học ngắn hiệu quả với người bận rộn.'],
          ['Lan', 'For example, one learner told us, “I finally feel confident speaking.”', 'Chẳng hạn, một người học nói với chúng mình: “Cuối cùng tôi đã thấy tự tin khi nói.”']
        ], G('Số người dùng thay đổi thế nào?', 'Tăng từ 1.000 lên 5.000', ['Giảm từ 5.000 xuống 1.000', 'Không thay đổi'], 'Lan nói “increased from one thousand to five thousand”.')),
        PH(['forexample', 'asyoucansee', 'increased', 'amajority', 'whatthismeans', 'quote']),
        F('The number of users ___ from 1,000 to 5,000. (increase)', 'increased', [], 'Increase from … to … ở quá khứ.'),
        F('The ___ of users are between twenty and thirty.', 'majority', ['most', 'many of'], '“The majority of users are…” = phần lớn.'),
        Q('Nghe và chọn tháng lượng sử dụng tăng gấp đôi.', 'Tháng Ba', ['Tháng Sáu', 'Tháng Chín'], 'Lan nói “doubled in March”.', { listen: 'As you can see on this chart, usage doubled in March.' }),
        M([['tăng gấp đôi', 'double'], ['phần lớn', 'the majority'], ['tăng', 'increase'], ['giảm', 'decrease']], 'Nối từ số liệu với nghĩa.'),
        O('Sắp xếp: “Điều này có nghĩa là bài học ngắn hiệu quả.”', 'What this means is that short lessons work.'),
        P('Viết 4 câu mô tả số liệu hoặc ví dụ cho một bài nói (có thể bịa số): hướng dẫn xem biểu đồ, một con số tăng/giảm, một nhóm đông nhất và ý nghĩa.', [[/\bas you can see\b|\bon this (chart|slide|graph)\b/i, 'Dẫn biểu đồ: As you can see on this chart…'], [/\b(increased|decreased|rose|fell|doubled|grew|dropped)\b/i, 'Nêu thay đổi: increased from… to…'], [/\b(majority|most (of|users|people)|half|a third)\b/i, 'Nêu nhóm: The majority of…'], [/\bwhat this means|this means|this shows\b/i, 'Giải thích: What this means is…']], 'As you can see on this chart, sales increased from 100 to 300. The majority of customers are students. What this means is that young people like the product.', 'Biểu đồ → thay đổi → nhóm → ý nghĩa.', { minSentences: 3, uses: ['asyoucansee', 'increased'] })
      ]),

    L('3.6.4', 'Kết luận bài nói', 'Tôi có thể tóm tắt, nêu thông điệp chính và kết thúc bài nói rõ ràng.', 'c36b',
      'Lan sắp kết thúc. Một phần kết tốt nhắc lại ý chính, nêu thông điệp cuối và cảm ơn người nghe.',
      [
        I('inconclusion', 'In conclusion, our app helps busy people learn English every day.', 'Tóm lại, ứng dụng của chúng mình giúp người bận rộn học tiếng Anh mỗi ngày.', 'i36_inconclusion', '“In conclusion” báo hiệu phần kết.', { key: 'In conclusion', sit: 'Bạn bắt đầu phần kết luận.' }),
        I('threekey', 'There are three key points to remember.', 'Có ba điểm chính cần nhớ.', 'i36_threekey', '“Key point” = điểm chính.', { key: 'key points' }),
        I('themessage', 'The main message is that small steps lead to big progress.', 'Thông điệp chính là những bước nhỏ tạo nên tiến bộ lớn.', 'i36_themessage', '“The main message is that…”.', { key: 'message', sit: 'Bạn nêu thông điệp chính cuối bài.' }),
        I('lookingahead', 'Looking ahead, we plan to add speaking exercises.', 'Nhìn về phía trước, chúng mình dự định thêm bài tập nói.', 'i36_lookingahead', '“Looking ahead” = nhìn về tương lai.', { key: 'Looking ahead' }),
        I('thankyou', 'Thank you for listening. I’d be happy to answer any questions.', 'Cảm ơn bạn đã lắng nghe. Mình sẵn lòng trả lời câu hỏi.', 'i36_thankyou', 'Kết thúc lịch sự và mở phần hỏi đáp.', { key: 'listening', sit: 'Bạn cảm ơn và mời câu hỏi.' }),
        I('leaveyou', 'I’d like to leave you with one thought.', 'Mình muốn để lại cho bạn một suy nghĩ.', 'i36_leaveyou', 'Dẫn vào câu nhấn mạnh cuối.', { key: 'leave you' })
      ],
      [
        D([
          ['Lan', 'In conclusion, our app helps busy people learn English every day.', 'Tóm lại, ứng dụng của chúng mình giúp người bận rộn học tiếng Anh mỗi ngày.'],
          ['Lan', 'There are three key points to remember: short lessons, daily practice and real conversations.', 'Có ba điểm chính cần nhớ: bài học ngắn, luyện tập hằng ngày và hội thoại thực tế.'],
          ['Lan', 'The main message is that small steps lead to big progress.', 'Thông điệp chính là những bước nhỏ tạo nên tiến bộ lớn.'],
          ['Lan', 'Looking ahead, we plan to add speaking exercises.', 'Nhìn về phía trước, chúng mình dự định thêm bài tập nói.'],
          ['Lan', 'Thank you for listening. I’d be happy to answer any questions.', 'Cảm ơn bạn đã lắng nghe. Mình sẵn lòng trả lời câu hỏi.']
        ], G('Kế hoạch tương lai của nhóm là gì?', 'Thêm bài tập nói', ['Hủy ứng dụng', 'Tăng giá'], 'Lan nói “we plan to add speaking exercises”.')),
        PH(['inconclusion', 'threekey', 'themessage', 'lookingahead', 'thankyou', 'leaveyou']),
        Q('Câu nào hợp để bắt đầu phần kết?', 'In conclusion, our app helps busy people learn English.', ['By the way, I forgot something.', 'Wait, what was next?'], '“In conclusion” báo hiệu phần kết.'),
        F('The main ___ is that small steps lead to big progress.', 'message', ['mistake', 'meeting'], '“Main message” = thông điệp chính.'),
        Q('Nghe và chọn ba điểm chính nào được nhắc.', 'Bài ngắn, luyện hằng ngày, hội thoại thực tế', ['Giá rẻ, ít quảng cáo, nhiều bài', 'Nhanh, đẹp, miễn phí'], 'Lan nói “short lessons, daily practice and real conversations”.', { listen: 'There are three key points to remember: short lessons, daily practice and real conversations.' }),
        OD('Sắp xếp thành phần kết bài.', [['Lan', 'In conclusion, our app helps busy people.'], ['Lan', 'The main message is that small steps lead to big progress.'], ['Lan', 'Looking ahead, we plan to add speaking exercises.'], ['Lan', 'Thank you for listening.']], 'Tóm lại → thông điệp → tương lai → cảm ơn.'),
        O('Sắp xếp: “Mình sẵn lòng trả lời câu hỏi.”', 'I’d be happy to answer any questions.'),
        S(['In conclusion, our app helps busy people.', 'The main message is that small steps lead to big progress.', 'Thank you for listening.']),
        P('Viết phần kết 4 câu cho bài nói của bạn: tóm lại, thông điệp chính, kế hoạch tiếp theo và cảm ơn.', [[/\b(in conclusion|to sum up|to conclude|in short)\b/i, 'Tóm lại: In conclusion…'], [/\b(main message|key (point|message)|the key is|the most important)\b/i, 'Thông điệp: The main message is that…'], [/\b(looking ahead|next|in the future|we plan|i plan)\b/i, 'Kế hoạch: Looking ahead, we plan to…'], [/\b(thank you|thanks)\b/i, 'Cảm ơn: Thank you for listening.']], 'In conclusion, the project was a success. The main message is that teamwork matters. Looking ahead, we plan to grow. Thank you for listening.', 'Tóm lại → thông điệp → tương lai → cảm ơn.', { minSentences: 4, uses: ['inconclusion', 'thankyou'] })
      ]),

    L('3.6.5', 'Trả lời câu hỏi và xử lý khi chưa biết', 'Tôi có thể nghe câu hỏi, xác nhận mình hiểu và trả lời hoặc nói thẳng khi chưa biết.', 'c36a',
      'Sau bài nói, Anna và Tom hỏi Lan vài câu. Có câu cô trả lời ngay, có câu cô chưa biết và xử lý khéo.',
      [
        I('goodquestion', 'That’s a good question.', 'Đó là một câu hỏi hay.', 'i36_goodquestion', 'Câu đệm giúp bạn có thêm thời gian nghĩ.', { key: 'good question' }),
        I('ifIunderstand', 'If I understand correctly, you’re asking about the cost?', 'Nếu mình hiểu đúng thì bạn đang hỏi về chi phí?', 'i36_ifIunderstand', 'Xác nhận lại câu hỏi trước khi trả lời.', { key: 'understand correctly', sit: 'Bạn xác nhận lại câu hỏi của người nghe.' }),
        I('shortanswer', 'The short answer is yes, but it depends on the size of the team.', 'Câu trả lời ngắn gọn là có, nhưng còn tùy quy mô nhóm.', 'i36_shortanswer', '“The short answer is…” trả lời ngắn rồi giải thích.', { key: 'short answer' }),
        I('idontknow', 'I’m afraid I don’t have that information right now, but I can find out.', 'Mình e là hiện giờ mình chưa có thông tin đó, nhưng mình có thể tìm hiểu.', 'i36_idontknow', 'Nói thật khi chưa biết, kèm hành động tiếp theo.', { key: 'find out', sit: 'Bạn chưa biết câu trả lời nhưng sẽ tìm hiểu.' }),
        I('followup', 'I’ll send you the answer by email tomorrow.', 'Mình sẽ gửi câu trả lời qua email vào ngày mai.', 'i36_followup', 'Cam kết cụ thể.', { key: 'email' }),
        I('doesthatanswer', 'Does that answer your question?', 'Câu trả lời đó có giải đáp được câu hỏi của bạn không?', 'i36_doesthatanswer', 'Kiểm tra người hỏi đã hài lòng chưa.', { key: 'answer your question', sit: 'Bạn kiểm tra xem câu trả lời đã đủ chưa.' })
      ],
      [
        D([
          ['Anna', 'Thank you, Lan. How much does the app cost to run?', 'Cảm ơn Lan. Chi phí vận hành ứng dụng là bao nhiêu?'],
          ['Lan', 'That’s a good question. If I understand correctly, you’re asking about the monthly cost?', 'Câu hỏi hay. Nếu mình hiểu đúng thì bạn hỏi chi phí hằng tháng?'],
          ['Anna', 'Yes, exactly.', 'Đúng vậy.'],
          ['Lan', 'I’m afraid I don’t have the exact figure right now, but I can find out. I’ll send you the answer by email tomorrow.', 'Mình e là hiện giờ mình chưa có con số chính xác, nhưng mình có thể tìm hiểu. Mình sẽ gửi câu trả lời qua email vào ngày mai.'],
          ['Tom', 'Will you add more languages?', 'Bạn sẽ thêm ngôn ngữ khác không?'],
          ['Lan', 'The short answer is yes, but it depends on the size of the team. Does that answer your question?', 'Câu trả lời ngắn là có, nhưng tùy quy mô nhóm. Như vậy có giải đáp được câu hỏi không?']
        ], G('Lan hứa gì với Anna?', 'Gửi con số qua email vào ngày mai', ['Trả lời ngay', 'Hủy câu hỏi'], 'Lan nói “I’ll send you the answer by email tomorrow”.')),
        PH(['goodquestion', 'ifIunderstand', 'shortanswer', 'idontknow', 'followup', 'doesthatanswer']),
        Q('Bạn chưa biết con số chính xác. Cách trả lời nào tốt nhất?', 'I’m afraid I don’t have that figure right now, but I can find out.', [['I don’t know. Next question.', 'Cụt và không có hành động tiếp theo.'], ['It’s about a million dollars.', 'Bịa số liệu, không trung thực.']], 'Nói thật, kèm hành động tiếp theo.'),
        F('The short ___ is yes, but it depends.', 'answer', ['reply', 'question'], '“The short answer is…”.'),
        Q('Nghe và chọn: Lan sẽ gửi câu trả lời qua đâu?', 'Email', ['Điện thoại', 'Tin nhắn'], 'Lan nói “by email”.', { listen: 'I’ll send you the answer by email tomorrow.' }),
        OD('Sắp xếp thành cuộc hỏi đáp.', [['Anna', 'How much does it cost?'], ['Lan', 'That’s a good question.'], ['Lan', 'I don’t have the exact figure, but I can find out.'], ['Anna', 'Thank you.']], 'Hỏi → câu đệm → thừa nhận chưa biết → cảm ơn.'),
        O('Sắp xếp: “Câu trả lời đó có giải đáp được câu hỏi của bạn không?”', 'Does that answer your question?'),
        S(['That’s a good question.', 'I can find out.', 'Does that answer your question?']),
        P('Một người hỏi bạn câu mà bạn chưa biết. Viết 3 câu: khen câu hỏi, nói thật là chưa biết và hứa sẽ trả lời sau.', [[/\b(good|great|interesting) question\b/i, 'Khen câu hỏi: That’s a good question.'], [/\b(don['’]?t (know|have)|not sure|i['’]?m afraid)\b/i, 'Nói thật: I don’t have that information right now.'], [/\b(find out|get back to you|send you|email you|check)\b/i, 'Hứa trả lời sau: I’ll get back to you.']], 'That’s a good question. I’m afraid I don’t have that information right now. I’ll get back to you tomorrow.', 'Khen → thừa nhận → hứa.', { minSentences: 3, uses: ['goodquestion', 'idontknow'] })
      ])
  ],
  task: T({
    title: 'Thuyết trình 2–3 phút và trả lời câu hỏi',
    goal: 'Trình bày ngắn về một dự án và trả lời câu hỏi từ người nghe, kể cả khi chưa biết.',
    scene: 'c36b',
    profile: ['Chủ đề: ứng dụng học tiếng Anh của nhóm', 'Ba phần: vấn đề – giải pháp – kết quả', 'Số liệu: 1.000 → 5.000 người dùng', 'Thông điệp: bước nhỏ tạo tiến bộ lớn', 'Chưa biết: chi phí vận hành chính xác'],
    setup: 'Bạn thuyết trình trước Anna và Tom. Hãy chọn câu bạn nói ở mỗi bước theo thẻ thông tin.',
    turns: [
      { npc: 'Please go ahead whenever you’re ready.', vi: 'Anna mời bạn bắt đầu.', opts: [ok('Good morning, everyone. Today I’m going to talk about our app. My talk has three parts: the problem, the solution and the results.', 'Mở đầu đủ: chào, chủ đề, cấu trúc.'), mid('Hello. App.', 'Quá ngắn.'), bad('I don’t know what to say.', 'Không phù hợp để bắt đầu.')] },
      { npc: '(You finish the problem part.) Please continue.', vi: 'Bạn chuyển sang phần giải pháp.', opts: [ok('Now, moving on to the solution. We created five-minute lessons for busy people.', 'Chuyển ý rõ ràng, đúng thẻ.'), mid('Next. Solution.', 'Hiểu được nhưng thiếu mạch lạc.'), bad('And then we, uh, I forgot.', 'Nên chuẩn bị câu chuyển ý.')] },
      { npc: '(Showing results.) What do the numbers show?', vi: 'Bạn mô tả số liệu.', opts: [ok('As you can see, the number of users increased from one thousand to five thousand.', 'Mô tả số liệu đúng thẻ.'), bad('The number of users decreased to five thousand.', 'Thẻ ghi tăng từ 1.000 lên 5.000.'), mid('Many users.', 'Chưa cụ thể.')] },
      { npc: '(You conclude.) Is that all?', vi: 'Bạn kết thúc bài nói.', opts: [ok('In conclusion, the main message is that small steps lead to big progress. Thank you for listening. I’d be happy to answer any questions.', 'Kết bài đầy đủ.'), mid('That’s all.', 'Kết quá đột ngột.'), bad('Okay, finish. Bye.', 'Thiếu chuyên nghiệp.')] },
      { npc: 'How much does the app cost to run each month?', vi: 'Anna hỏi câu bạn chưa biết.', opts: [ok('That’s a good question. I’m afraid I don’t have the exact figure, but I’ll find out and email you tomorrow.', 'Trung thực và có hành động.'), bad('It costs exactly ten thousand dollars.', 'Thẻ ghi bạn chưa biết; không bịa số liệu.'), mid('I don’t know.', 'Nên nói thêm bạn sẽ làm gì.')] }
    ],
    produce: P('Viết bài nói ngắn 5–6 câu: mở đầu, nêu ba phần, một con số, thông điệp chính và cảm ơn.',
      [[/\b(good (morning|afternoon)|hello|hi everyone|today i['’]?m going to)\b/i, 'Mở đầu: Good morning… Today I’m going to…'], [/\b(three|two) parts?\b|\bfirst(ly)?\b|\bmoving on\b|\bturning to\b/i, 'Nêu cấu trúc hoặc chuyển ý.'], [/\b(increased|decreased|doubled|percent|%|from \d|thousand|million)\b/i, 'Nêu một con số hoặc thay đổi.'], [/\b(main message|in conclusion|to sum up)\b/i, 'Nêu thông điệp chính.'], [/\b(thank you|thanks)\b/i, 'Cảm ơn.']],
      'Good morning, everyone. Today I’m going to talk about our app. My talk has three parts. The number of users increased from one thousand to five thousand. In conclusion, the main message is that small steps lead to big progress. Thank you for listening.', 'Mở → cấu trúc → số liệu → kết → cảm ơn.', { minSentences: 5 }),
    can: ['Tôi mở đầu được bài nói với chủ đề và cấu trúc.', 'Tôi dùng được câu chuyển ý.', 'Tôi mô tả được số liệu và đưa ví dụ.', 'Tôi kết bài rõ ràng.', 'Tôi trả lời câu hỏi và xử lý khi chưa biết.']
  })
};
