/* A2: 2.4 Học tập và công việc · 2.5 Kể chuyện có trình tự */
CONTENT['2.4'] = {
  story: 'Lan nhận việc bán thời gian ở một công ty nhỏ. Cô cần nói về lịch làm việc, việc đang xử lý và làm quen với đồng nghiệp.',
  lessons: [
    L('2.4.1', 'Công việc thường ngày', 'Tôi có thể nói công việc và trách nhiệm hằng ngày của mình.', 'c24a',
      'Ngày đầu đi làm, Lan nói chuyện với đồng nghiệp tên Ben. Anh giải thích công việc hằng ngày và ai phụ trách việc gì.',
      [
        I('responsible', 'I’m responsible for customer emails.', 'Tôi phụ trách email của khách hàng.', 'i24_responsible', '“Be responsible for + việc” = phụ trách việc gì.', { key: 'responsible', sit: 'Bạn phụ trách email khách hàng.' }),
        I('usually', 'I usually answer emails in the morning.', 'Tôi thường trả lời email vào buổi sáng.', 'i24_usually', 'Thói quen → hiện tại đơn + usually.', { key: 'usually' }),
        I('meetings', 'We have a team meeting every Monday.', 'Chúng tôi họp nhóm vào mỗi thứ Hai.', 'i24_meetings', '“Every Monday” = thứ Hai hằng tuần.', { key: 'meeting' }),
        I('reportsto', 'I report to the sales manager.', 'Tôi báo cáo cho trưởng phòng kinh doanh.', 'i24_reportsto', '“Report to” = cấp trên trực tiếp của bạn.', { key: 'report' }),
        I('partTime', 'I work part-time, three days a week.', 'Tôi làm bán thời gian, ba ngày một tuần.', 'i24_partTime', 'Part-time = bán thời gian; full-time = toàn thời gian.', { key: 'part-time', sit: 'Bạn làm việc bán thời gian ba ngày một tuần.' })
      ],
      [
        D([
          ['Lan', 'Hi, I’m Lan. I’m new here. What do you do, Ben?', 'Chào, mình là Lan. Mình mới đến. Bạn làm gì ở đây, Ben?'],
          ['Ben', 'I’m responsible for customer emails. I usually answer them in the morning.', 'Mình phụ trách email khách hàng. Mình thường trả lời vào buổi sáng.'],
          ['Lan', 'Who do you report to?', 'Bạn báo cáo cho ai?'],
          ['Ben', 'I report to the sales manager. We have a team meeting every Monday.', 'Mình báo cáo cho trưởng phòng kinh doanh. Chúng mình họp nhóm mỗi thứ Hai.'],
          ['Lan', 'I work part-time, three days a week.', 'Mình làm bán thời gian, ba ngày một tuần.'],
          ['Ben', 'Great. Then you’ll be here on Mondays.', 'Tuyệt. Vậy thứ Hai bạn sẽ có mặt.']
        ], G('Ben thường trả lời email vào lúc nào?', 'Buổi sáng', ['Buổi chiều', 'Buổi tối'], 'Ben nói “I usually answer them in the morning.”')),
        PH(['responsible', 'usually', 'meetings', 'reportsto', 'partTime']),
        F('I’m responsible ___ customer emails.', 'for', ['of', 'to'], 'Cụm cố định: responsible for.'),
        Q('Nghe và chọn: họp nhóm vào lúc nào?', 'Mỗi thứ Hai', ['Mỗi thứ Sáu', 'Mỗi ngày'], 'Ben nói “every Monday”.', { listen: 'We have a team meeting every Monday.' }),
        M([['Bán thời gian', 'part-time'], ['Toàn thời gian', 'full-time'], ['Phụ trách', 'be responsible for'], ['Báo cáo cho', 'report to']], 'Nối cụm công việc với nghĩa.'),
        Q('Bạn làm bán thời gian ba ngày một tuần. Câu nào đúng?', 'I work part-time, three days a week.', [['I work part time three day a week.', '“Three days” cần -s; “a week” giữ nguyên.'], ['I am work part-time.', 'Không dùng “am” trước động từ chính.']], 'Part-time + số ngày + a week.'),
        O('Sắp xếp: “Tôi báo cáo cho trưởng phòng kinh doanh.”', 'I report to the sales manager.'),
        P('Viết 3 câu giới thiệu công việc của bạn (có thể tưởng tượng): làm gì, phụ trách gì, làm mấy ngày.', [[/\bi\s+(work|am a|’m a|'m a)\b|\bmy job\b/i, 'Nói công việc: I work in… / I’m a…'], [/\b(responsible for|i (usually|always)|i (answer|write|check|manage|teach|cook|sell))\b/i, 'Nói trách nhiệm: I’m responsible for… / I usually…'], [/\b(days? a week|every \w+|part-time|full-time)\b/i, 'Nói lịch: three days a week / every Monday.']], 'I work in a bank. I’m responsible for customer accounts. I work five days a week.', 'Nghề → việc chính → lịch làm.', { minSentences: 3, uses: ['responsible', 'partTime'] })
      ]),

    L('2.4.2', 'Đang làm gì lúc này?', 'Tôi có thể nói việc mình đang làm lúc này và phân biệt với thói quen.', 'c24b',
      'Mai nhắn tin hỏi Lan có bận không. Lan trả lời bằng hiện tại tiếp diễn: việc đang làm lúc này, khác với thói quen hằng ngày.',
      [
        I('workingon', 'I’m working on a report right now.', 'Lúc này tôi đang làm một bản báo cáo.', 'i24_workingon', 'Hiện tại tiếp diễn: am/is/are + V-ing. “Right now” = ngay lúc này.', { key: 'working on', sit: 'Bạn đang làm bản báo cáo.' }),
        I('writing', 'She’s writing an email to a client.', 'Cô ấy đang viết email cho khách hàng.', 'i24_writing', 'Bỏ -e khi thêm -ing: write → writing. Gấp đôi phụ âm: run → running.', { key: 'writing' }),
        I('notbusy', 'I’m not doing anything important.', 'Tôi không làm gì quan trọng.', 'i24_notbusy', 'Phủ định: am/is/are + not + V-ing.', { key: 'not doing' }),
        I('whatdoing', 'What are you doing at the moment?', 'Lúc này bạn đang làm gì?', 'i24_whatdoing', '“At the moment” = lúc này. Câu hỏi thân thiện giữa đồng nghiệp.', { key: 'doing', sit: 'Bạn muốn hỏi bạn mình lúc này đang làm gì.' }),
        I('usuallybut', 'I usually work at my desk, but today I’m working at home.', 'Tôi thường làm ở bàn làm việc, nhưng hôm nay tôi đang làm ở nhà.', 'i24_usuallybut', 'Thói quen: hiện tại đơn (usually work). Hôm nay đặc biệt: hiện tại tiếp diễn (am working).', { key: 'today', sit: 'Bạn muốn nói thường làm ở văn phòng nhưng hôm nay làm ở nhà.' })
      ],
      [
        D([
          ['Mai', 'Hi Lan! What are you doing at the moment?', 'Chào Lan! Lúc này bạn đang làm gì?'],
          ['Lan', 'I’m working on a report. I usually work at my desk, but today I’m working at home.', 'Mình đang làm một bản báo cáo. Mình thường làm ở bàn, nhưng hôm nay mình làm ở nhà.'],
          ['Mai', 'Are you busy?', 'Bạn bận không?'],
          ['Lan', 'A bit. Ben is writing an email to a client, so I’m helping him later.', 'Hơi bận. Ben đang viết email cho khách nên lát nữa mình giúp anh ấy.'],
          ['Mai', 'No problem. I’m not doing anything important. Call me later.', 'Không sao. Mình không làm gì quan trọng. Lát gọi mình nhé.'],
          ['Lan', 'Will do.', 'Được rồi.']
        ], G('Hôm nay Lan làm việc ở đâu?', 'Ở nhà', ['Ở văn phòng', 'Ở quán cà phê'], 'Lan nói “today I’m working at home”.')),
        PH(['workingon', 'writing', 'notbusy', 'whatdoing', 'usuallybut']),
        F('I’m ___ on a report right now. (work)', 'working', [], 'Hiện tại tiếp diễn: am + V-ing.'),
        F('Ben is ___ an email. (write)', 'writing', ['writeing', 'wrote'], 'Bỏ -e rồi thêm -ing: writing.'),
        Q('Đâu là câu nói về thói quen (không phải việc đang làm lúc này)?', 'I usually work at my desk.', ['I’m working at my desk.', 'I’m writing a report now.'], '“Usually” + hiện tại đơn = thói quen.'),
        Q('Nghe và chọn việc Ben đang làm.', 'Viết email cho khách', ['Họp nhóm', 'Gọi điện'], 'Lan nói “Ben is writing an email to a client”.', { listen: 'Ben is writing an email to a client.' }),
        O('Sắp xếp: “Lúc này bạn đang làm gì?”', 'What are you doing at the moment?'),
        P('Viết 3 câu: một việc bạn thường làm, một việc bạn đang làm lúc này và một việc bạn không làm lúc này.', [[/\bi\s+(usually|always|often|sometimes)\s+\w+/i, 'Thói quen: I usually work at…'], [/\bi['’]?m\s+\w+ing\b|\bi am\s+\w+ing\b/i, 'Việc lúc này: I’m working on…'], [/\b(i['’]?m not|i am not)\s+\w+ing\b/i, 'Phủ định: I’m not doing anything.']], 'I usually work in the morning. I’m writing an email now. I’m not watching TV.', 'Phân biệt: thói quen (hiện tại đơn) – việc đang làm (hiện tại tiếp diễn).', { minSentences: 3, uses: ['workingon', 'usuallybut'] })
      ]),

    L('2.4.3', 'Lịch học và lịch làm', 'Tôi có thể nói lịch làm việc cố định và lịch thay đổi trong tuần.', 'c24a',
      'Anna và Lan xếp lịch làm việc tuần sau. Họ nói về giờ làm, ngày nghỉ và việc cần đổi.',
      [
        I('shift', 'I work from nine to five on weekdays.', 'Tôi làm từ chín giờ đến năm giờ các ngày trong tuần.', 'i24_shift', '“From … to …” = từ … đến …. “Weekdays” = ngày trong tuần.', { key: 'from', sit: 'Bạn làm từ 9 giờ đến 5 giờ các ngày trong tuần.' }),
        I('dayoff', 'My day off is Wednesday.', 'Ngày nghỉ của tôi là thứ Tư.', 'i24_dayoff', '“Day off” = ngày nghỉ. “Take a day off” = nghỉ một ngày.', { key: 'day off' }),
        I('thisweek', 'This week I’m working late on Thursday.', 'Tuần này tôi làm muộn vào thứ Năm.', 'i24_thisweek', 'Kế hoạch đã sắp xếp có thể dùng hiện tại tiếp diễn: this week I’m working…', { key: 'this week' }),
        I('swap', 'Could we swap shifts on Friday?', 'Chúng ta đổi ca vào thứ Sáu được không?', 'i24_swap', '“Swap shifts” = đổi ca làm. “Swap” = hoán đổi.', { key: 'swap', sit: 'Bạn muốn đổi ca làm vào thứ Sáu với đồng nghiệp.' }),
        I('deadline', 'The deadline is next Tuesday.', 'Hạn chót là thứ Ba tuần sau.', 'i24_deadline', '“Deadline” = hạn chót.', { key: 'deadline' })
      ],
      [
        D([
          ['Anna', 'Lan, what’s your schedule next week?', 'Lan, lịch của bạn tuần sau thế nào?'],
          ['Lan', 'I usually work from nine to five, but this week I’m working late on Thursday.', 'Mình thường làm từ chín đến năm giờ, nhưng tuần này mình làm muộn vào thứ Năm.'],
          ['Anna', 'Why late?', 'Vì sao làm muộn?'],
          ['Lan', 'The deadline for the report is next Tuesday.', 'Hạn chót của báo cáo là thứ Ba tuần sau.'],
          ['Anna', 'I see. Could we swap shifts on Friday? I have an appointment.', 'Mình hiểu rồi. Mình đổi ca vào thứ Sáu được không? Mình có hẹn.'],
          ['Lan', 'Sure. My day off is Wednesday, so Friday is fine.', 'Được. Ngày nghỉ của mình là thứ Tư nên thứ Sáu ổn.']
        ], G('Vì sao Lan làm muộn thứ Năm?', 'Vì hạn nộp báo cáo là thứ Ba tuần sau', ['Vì Anna nhờ', 'Vì thứ Sáu là ngày nghỉ'], 'Lan nói “The deadline for the report is next Tuesday.”')),
        PH(['shift', 'dayoff', 'thisweek', 'swap', 'deadline']),
        Q('Bạn thường làm từ 9 giờ đến 5 giờ. Câu nào đúng?', 'I work from nine to five.', [['I work from nine until at five.', 'Dùng “from … to …” hoặc “from … until …”.'], ['I work between nine to five.', '“Between” đi với “and”: between nine and five.']], 'From … to …'),
        F('This week I’m ___ late on Thursday. (work)', 'working', [], 'Kế hoạch đã sắp xếp: hiện tại tiếp diễn.'),
        Q('Nghe và chọn ngày nghỉ của Lan.', 'Thứ Tư', ['Thứ Năm', 'Thứ Sáu'], 'Lan nói “My day off is Wednesday”.', { listen: 'My day off is Wednesday, so Friday is fine.' }),
        OD('Sắp xếp thành cuộc đổi ca.', [['Anna', 'Could we swap shifts on Friday?'], ['Lan', 'Sure. When do you work?'], ['Anna', 'I work from nine to one.'], ['Lan', 'OK, I’ll take the afternoon.']], 'Đề nghị đổi ca → hỏi giờ → thống nhất.'),
        O('Sắp xếp: “Hạn chót là thứ Ba tuần sau.”', 'The deadline is next Tuesday.'),
        P('Viết 3 câu nói về lịch tuần này của bạn: giờ làm bình thường, một thay đổi trong tuần này và ngày nghỉ.', [[/\b(from\s+\w+\s+to\s+\w+|\bi (usually )?(work|study|start))/i, 'Giờ thường lệ: I usually work from nine to five.'], [/\b(this week|next week|today|tomorrow)\b/i, 'Thay đổi: This week I’m working late.'], [/\b(day off|off on|free on)\b/i, 'Ngày nghỉ: My day off is Wednesday.']], 'I usually work from nine to five. This week I’m working late on Thursday. My day off is Wednesday.', 'Thường lệ → thay đổi → ngày nghỉ.', { minSentences: 3, uses: ['shift', 'dayoff'] })
      ]),

    L('2.4.4', 'Nhắn tin công việc', 'Tôi có thể viết tin nhắn công việc ngắn, rõ và lịch sự.', 'c24b',
      'Lan nhắn cho Anna về việc nộp báo cáo muộn. Tin nhắn công việc nên mở đầu rõ ràng, nêu nội dung chính và đề xuất bước tiếp theo.',
      [
        I('hiannaI', 'Hi Anna, I’m writing about the report.', 'Chào Anna, mình nhắn về bản báo cáo.', 'i24_hiannaI', '“I’m writing about…” là cách mở đầu rõ ràng cho tin nhắn công việc.', { key: 'writing about' }),
        I('sorrylate', 'Sorry, it will be a day late.', 'Xin lỗi, báo cáo sẽ chậm một ngày.', 'i24_sorrylate', '“A day late” = muộn một ngày. “Will” cho dự đoán/quyết định.', { key: 'late', sit: 'Bạn báo báo cáo sẽ chậm một ngày.' }),
        I('stillneed', 'I still need some data from sales.', 'Mình vẫn cần một số dữ liệu từ phòng kinh doanh.', 'i24_stillneed', '“Still need” = vẫn cần. Giải thích lý do ngắn gọn.', { key: 'still' }),
        I('couldyou', 'Could you send me the numbers by Monday?', 'Bạn gửi số liệu cho mình trước thứ Hai được không?', 'i24_couldyou', '“By Monday” = chậm nhất vào thứ Hai.', { key: 'by', sit: 'Bạn nhờ đồng nghiệp gửi số liệu trước thứ Hai.' }),
        I('letmeknow', 'Please let me know if that’s OK.', 'Xin cho mình biết nếu như vậy được.', 'i24_letmeknow', 'Kết thư lịch sự. “Let me know” = cho mình biết.', { key: 'let me know' })
      ],
      [
        D([
          ['Lan', 'Hi Anna, I’m writing about the report.', 'Chào Anna, mình nhắn về bản báo cáo.'],
          ['Lan', 'Sorry, it will be a day late. I still need some data from sales.', 'Xin lỗi, báo cáo sẽ chậm một ngày. Mình vẫn cần một số dữ liệu từ phòng kinh doanh.'],
          ['Anna', 'No problem. When will you finish?', 'Không sao. Khi nào bạn xong?'],
          ['Lan', 'On Wednesday, if I get the numbers by Monday.', 'Thứ Tư, nếu mình có số liệu trước thứ Hai.'],
          ['Anna', 'Could you send me a short update on Monday?', 'Thứ Hai bạn gửi mình bản cập nhật ngắn được không?'],
          ['Lan', 'Of course. Please let me know if that’s OK.', 'Dĩ nhiên. Xin cho mình biết nếu như vậy được.']
        ], G('Báo cáo sẽ xong khi nào?', 'Thứ Tư', ['Thứ Hai', 'Thứ Sáu'], 'Lan nói “On Wednesday”.')),
        PH(['hiannaI', 'sorrylate', 'stillneed', 'couldyou', 'letmeknow']),
        Q('Bạn viết cho đồng nghiệp để báo chậm trễ. Câu mở đầu nào phù hợp nhất?', 'Hi Anna, I’m writing about the report.', [['Anna! The report!', 'Hơi thiếu lịch sự và chưa rõ nội dung.'], ['Dear Madam Anna, I wish to inform you.', 'Quá trang trọng với tin nhắn nội bộ.']], 'Rõ ràng, thân thiện, không quá trang trọng.'),
        F('Could you send me the numbers ___ Monday?', 'by', ['in', 'on at'], '“By Monday” = chậm nhất vào thứ Hai.'),
        Q('Nghe và chọn: Lan cần gì để xong báo cáo?', 'Dữ liệu từ phòng kinh doanh', ['Thêm thời gian nghỉ', 'Một máy tính mới'], 'Lan nói “I still need some data from sales”.', { listen: 'I still need some data from sales.' }),
        OD('Sắp xếp thành tin nhắn báo chậm.', [['Lan', 'Hi Anna, I’m writing about the report.'], ['Lan', 'Sorry, it will be a day late.'], ['Lan', 'Could you send me the numbers by Monday?'], ['Lan', 'Please let me know if that’s OK.']], 'Mở đầu → vấn đề → đề nghị → kết thư.'),
        O('Sắp xếp: “Xin cho mình biết nếu như vậy được.”', 'Please let me know if that’s OK.'),
        P('Viết tin nhắn 3–4 câu cho đồng nghiệp: báo một việc sẽ chậm, nêu lý do và nhờ họ giúp.', [[/\b(i['’]?m writing|hi \w+|hello \w+)\b/i, 'Mở đầu: Hi …, I’m writing about…'], [/\b(late|delay|behind|won['’]?t be ready|later)\b/i, 'Báo chậm: It will be a day late.'], [/\b(could you|can you|would you|please)\b/i, 'Nhờ giúp: Could you…? / Please…']], 'Hi Anna, I’m writing about the report. Sorry, it will be a day late. Could you send me the numbers by Monday? Please let me know if that’s OK.', 'Mở đầu – vấn đề – nhờ giúp – kết thư.', { minSentences: 3, uses: ['sorrylate', 'couldyou'] })
      ]),

    L('2.4.5', 'Cập nhật tiến độ với đồng nghiệp', 'Tôi có thể nói đã làm gì, đang làm gì và sẽ làm gì tiếp.', 'c24a',
      'Cuối tuần, Anna hỏi Lan tiến độ. Lan trả lời ngắn gọn theo ba phần: xong rồi, đang làm, sắp làm.',
      [
        I('finished', 'I’ve finished the first part.', 'Mình đã làm xong phần đầu.', 'i24_finished', '“I’ve finished” = đã hoàn thành (kết quả còn ở hiện tại).', { key: 'finished', sit: 'Bạn muốn nói mình đã làm xong phần đầu.' }),
        I('inprogress', 'I’m working on the second part now.', 'Hiện giờ mình đang làm phần hai.', 'i24_inprogress', 'Việc đang làm → hiện tại tiếp diễn.', { key: 'second' }),
        I('nextstep', 'Next, I’m going to check the numbers.', 'Tiếp theo mình sẽ kiểm tra số liệu.', 'i24_nextstep', '“Next” = tiếp theo. “Going to” = dự định.', { key: 'Next' }),
        I('onschedule', 'We’re on schedule.', 'Chúng ta đang đúng tiến độ.', 'i24_onschedule', '“On schedule” = đúng tiến độ. “Behind schedule” = chậm tiến độ.', { key: 'schedule', sit: 'Bạn báo cáo dự án đang đúng tiến độ.' }),
        I('needhelp', 'Do you need any help with that?', 'Bạn có cần giúp gì với việc đó không?', 'i24_needhelp', 'Lời đề nghị giúp đỡ lịch sự giữa đồng nghiệp.', { key: 'help' })
      ],
      [
        D([
          ['Anna', 'Lan, how is the report going?', 'Lan, báo cáo đến đâu rồi?'],
          ['Lan', 'I’ve finished the first part. I’m working on the second part now.', 'Mình đã xong phần đầu. Hiện mình đang làm phần hai.'],
          ['Anna', 'What’s next?', 'Tiếp theo là gì?'],
          ['Lan', 'Next, I’m going to check the numbers. I think we’re on schedule.', 'Tiếp theo mình sẽ kiểm tra số liệu. Mình nghĩ chúng ta đúng tiến độ.'],
          ['Anna', 'Great. Do you need any help with that?', 'Tuyệt. Bạn có cần giúp gì không?'],
          ['Lan', 'Maybe with the numbers. Thanks!', 'Có thể về phần số liệu. Cảm ơn bạn!']
        ], G('Lan đang làm phần nào?', 'Phần hai', ['Phần đầu', 'Phần cuối'], 'Lan nói “I’m working on the second part now.”')),
        PH(['finished', 'inprogress', 'nextstep', 'onschedule', 'needhelp']),
        M([['Đã xong', 'I’ve finished…'], ['Đang làm', 'I’m working on…'], ['Sắp làm', 'I’m going to…'], ['Đúng tiến độ', 'We’re on schedule.']], 'Nối ý nghĩa với mẫu câu cập nhật.'),
        Q('Bạn đã làm xong phần đầu. Câu nào đúng?', 'I’ve finished the first part.', [['I finish the first part.', 'Đây là thói quen/hiện tại, không báo kết quả đã xong.'], ['I’m finish the first part.', 'Sai cấu trúc: am + V-ing hoặc have + V3.']], '“I’ve finished” = đã xong.'),
        Q('Nghe và chọn việc tiếp theo.', 'Kiểm tra số liệu', ['Viết phần đầu', 'Gửi báo cáo'], 'Lan nói “Next, I’m going to check the numbers.”', { listen: 'Next, I’m going to check the numbers.' }),
        OD('Sắp xếp thành cập nhật tiến độ.', [['Anna', 'How is the report going?'], ['Lan', 'I’ve finished the first part.'], ['Anna', 'What’s next?'], ['Lan', 'Next, I’m going to check the numbers.']], 'Hỏi tiến độ → báo đã xong → hỏi tiếp → báo bước kế.'),
        O('Sắp xếp: “Chúng ta đang đúng tiến độ.”', 'We’re on schedule.'),
        S(['I’ve finished the first part.', 'I’m working on the second part now.', 'We’re on schedule.']),
        P('Viết 3 câu cập nhật tiến độ một việc của bạn: đã xong, đang làm và sắp làm.', [[/\bi['’]?ve (finished|done|completed)\b|\bi (finished|completed)\b/i, 'Đã xong: I’ve finished…'], [/\bi['’]?m\s+(working on|doing|writing)\b/i, 'Đang làm: I’m working on…'], [/\b(next|then)\b.*\bgoing to\b|\bi['’]?m going to\b/i, 'Sắp làm: Next, I’m going to…']], 'I’ve finished the first part. I’m working on the second part now. Next, I’m going to check the numbers.', 'Xong – đang – sắp: ba phần giúp báo cáo rõ ràng.', { minSentences: 3, uses: ['finished', 'nextstep'] })
      ])
  ],
  task: T({
    title: 'Giải thích lịch làm việc và việc đang xử lý',
    goal: 'Nói lịch làm việc của tuần này và cập nhật tiến độ một việc đang làm.',
    scene: 'c24b',
    profile: ['Giờ thường: 9:00–17:00', 'Tuần này: làm muộn thứ Năm', 'Ngày nghỉ: thứ Tư', 'Việc đang làm: báo cáo (xong phần 1, đang làm phần 2)', 'Hạn: thứ Ba tuần sau'],
    setup: 'Anna là đồng nghiệp của bạn. Hãy dùng thẻ thông tin để trả lời về lịch và tiến độ.',
    turns: [
      { npc: 'Hi! What’s your schedule this week?', vi: 'Anna hỏi lịch tuần này.', opts: [ok('I usually work from nine to five, but this week I’m working late on Thursday.', 'Thường lệ và thay đổi trong tuần rõ ràng.'), mid('Nine to five. Thursday late.', 'Hiểu được nhưng thiếu động từ.'), bad('I work late every day.', 'Thẻ ghi chỉ muộn vào thứ Năm.')] },
      { npc: 'And when is your day off?', vi: 'Anna hỏi ngày nghỉ.', opts: [ok('My day off is Wednesday.', 'Đúng ngày nghỉ trên thẻ.'), bad('My day off is Friday.', 'Thẻ ghi thứ Tư.'), mid('Wednesday.', 'Đủ ý nhưng ngắn.')] },
      { npc: 'How is the report going?', vi: 'Anna hỏi tiến độ báo cáo.', opts: [ok('I’ve finished the first part. I’m working on the second part now.', 'Đã xong và đang làm, đúng thẻ.'), mid('First part finished. Now second part.', 'Hiểu được nhưng không chia động từ.'), bad('I’m going to finish the report yesterday.', '“Yesterday” là quá khứ, không đi với “going to”.')] },
      { npc: 'When is the deadline?', vi: 'Anna hỏi hạn chót.', opts: [ok('The deadline is next Tuesday.', 'Đúng hạn trên thẻ.'), bad('The deadline was last Monday.', 'Thẻ ghi thứ Ba tuần sau.'), mid('Tuesday.', 'Đủ ý nhưng nên nói trọn câu.')] },
      { npc: 'Do you need any help with it?', vi: 'Anna đề nghị giúp.', opts: [ok('Maybe with the numbers. Thanks for asking!', 'Nói rõ cần giúp gì và cảm ơn.'), mid('Yes.', 'Nên nói rõ cần giúp gì.'), bad('No. Don’t talk to me.', 'Không lịch sự với đồng nghiệp.')] }
    ],
    produce: P('Viết tin nhắn 4 câu cho quản lý: lịch tuần này, việc đã xong, việc đang làm và hạn chót.',
      [[/\b(this week|usually|day off)\b/i, 'Nói lịch: This week I’m working…'], [/\bi['’]?ve (finished|done)\b|\bi (finished|completed)\b/i, 'Nói đã xong: I’ve finished…'], [/\bi['’]?m\s+(working on|writing|doing)\b/i, 'Nói đang làm: I’m working on…'], [/\bdeadline\b|\bby (monday|tuesday|wednesday|thursday|friday)\b/i, 'Nói hạn: The deadline is next Tuesday.']],
      'This week I’m working late on Thursday. I’ve finished the first part of the report. I’m working on the second part now. The deadline is next Tuesday.', 'Lịch – xong – đang làm – hạn: bốn ý, bốn câu ngắn.', { minSentences: 4 }),
    can: ['Tôi nói được công việc và trách nhiệm của mình.', 'Tôi phân biệt được thói quen và việc đang làm lúc này.', 'Tôi nói được lịch làm việc và đổi ca.', 'Tôi viết được tin nhắn công việc ngắn, lịch sự.', 'Tôi cập nhật được tiến độ: đã xong, đang làm, sắp làm.']
  })
};

CONTENT['2.5'] = {
  story: 'Tối thứ Sáu, nhóm bạn ngồi kể chuyện. Mỗi người kể một chuyện ngắn: một lần lạc đường, một lần mưa bất ngờ. Lan muốn kể có mở đầu, diễn biến và kết thúc.',
  lessons: [
    L('2.5.1', 'Mở đầu câu chuyện', 'Tôi có thể mở đầu một câu chuyện: khi nào, ở đâu, với ai.', 'c25a',
      'Tom bắt đầu kể một chuyện hôm đi chơi. Chú ý cách anh đặt bối cảnh trước khi kể sự việc.',
      [
        I('onedaylast', 'One day last summer, I was in Hue with my cousin.', 'Một ngày mùa hè năm ngoái, mình ở Huế với anh họ.', 'i25_onedaylast', '“One day” là cách mở đầu quen thuộc. Bối cảnh dùng “was/were”.', { key: 'One day', sit: 'Bạn bắt đầu kể chuyện về một ngày hè ở Huế.' }),
        I('itwassunny', 'It was a hot, sunny afternoon.', 'Đó là một buổi chiều nóng và nắng.', 'i25_itwassunny', 'Tả thời tiết và thời điểm bằng “It was…”.', { key: 'sunny' }),
        I('atfirst', 'At first, everything was fine.', 'Lúc đầu mọi thứ đều ổn.', 'i25_atfirst', '“At first” = lúc đầu. Thường báo hiệu có chuyện xảy ra sau đó.', { key: 'At first', sit: 'Bạn muốn nói lúc đầu mọi thứ ổn.' }),
        I('wewere', 'We were walking along the river.', 'Chúng tôi đang đi dọc bờ sông.', 'i25_wewere', 'Quá khứ tiếp diễn: was/were + V-ing diễn tả việc đang diễn ra làm nền.', { key: 'were walking' }),
        I('youwontbelieve', 'You won’t believe what happened next!', 'Bạn sẽ không tin chuyện gì xảy ra sau đó đâu!', 'i25_youwontbelieve', 'Câu tạo sự tò mò. Dùng khi kể chuyện bằng lời.', { key: 'believe' })
      ],
      [
        D([
          ['Tom', 'Let me tell you about my trip to Hue.', 'Để mình kể về chuyến đi Huế.'],
          ['Tom', 'One day last summer, I was in Hue with my cousin. It was a hot, sunny afternoon.', 'Một ngày hè năm ngoái, mình ở Huế với anh họ. Đó là một buổi chiều nóng và nắng.'],
          ['Lan', 'Sounds nice!', 'Nghe thích nhỉ!'],
          ['Tom', 'At first, everything was fine. We were walking along the river.', 'Lúc đầu mọi thứ ổn. Chúng mình đang đi dọc bờ sông.'],
          ['Lan', 'And then?', 'Rồi sao?'],
          ['Tom', 'You won’t believe what happened next!', 'Bạn sẽ không tin chuyện gì xảy ra sau đó đâu!']
        ], G('Tom đi Huế với ai?', 'Anh họ', ['Bạn học', 'Em gái'], 'Tom nói “with my cousin”.')),
        PH(['onedaylast', 'itwassunny', 'atfirst', 'wewere', 'youwontbelieve']),
        F('We ___ walking along the river. (be)', 'were', ['was', 'are'], 'Chủ ngữ “we” dùng “were”.'),
        Q('Câu nào hợp để mở đầu một câu chuyện?', 'One day last summer, I was in Hue.', ['Tomorrow I will be in Hue.', 'I am in Hue every summer.'], 'Mở đầu câu chuyện quá khứ cần mốc thời gian quá khứ.'),
        Q('Nghe và chọn thời tiết hôm đó.', 'Nóng và nắng', ['Lạnh và mưa', 'Có gió mạnh'], 'Tom nói “a hot, sunny afternoon”.', { listen: 'It was a hot, sunny afternoon.' }),
        M([['Một ngày nọ', 'One day'], ['Lúc đầu', 'At first'], ['Đang đi dọc sông', 'We were walking along the river.'], ['Chuyện gì xảy ra sau đó', 'what happened next']], 'Nối cụm kể chuyện với nghĩa.'),
        O('Sắp xếp: “Lúc đầu mọi thứ đều ổn.”', 'At first, everything was fine.'),
        P('Viết 3 câu mở đầu một câu chuyện (có thể tưởng tượng): khi nào, ở đâu, thời tiết/không khí.', [[/\b(one day|last (summer|year|week|month)|yesterday|a few days ago)\b/i, 'Mốc thời gian: One day last summer…'], [/\b(i was|we were|it was)\b/i, 'Bối cảnh: I was in…, It was…'], [/\b(sunny|rainy|hot|cold|windy|quiet|busy|crowded|dark|beautiful)\b/i, 'Thêm một chi tiết: It was a sunny afternoon.']], 'One day last summer, I was in Hue. It was a hot afternoon. We were walking along the river.', 'Khi nào → ở đâu → không khí.', { minSentences: 3, uses: ['onedaylast', 'wewere'] })
      ]),

    L('2.5.2', 'Điều gì đang xảy ra khi…', 'Tôi có thể nói việc đang diễn ra thì có việc khác xen vào bằng when và while.', 'c25b',
      'Mai kể chuyện chiếc ví bị mất. Cô dùng “was/were + V-ing” cho việc làm nền, rồi “when” cho việc bất ngờ xen vào.',
      [
        I('whilewalking', 'While I was walking home, it started to rain.', 'Trong lúc tôi đang đi bộ về nhà, trời bắt đầu mưa.', 'i25_whilewalking', '“While” + quá khứ tiếp diễn (việc kéo dài). Việc xen vào dùng quá khứ đơn.', { key: 'While', sit: 'Trong lúc bạn đang đi về nhà thì trời mưa.' }),
        I('whenIgot', 'When I got to the station, the train was leaving.', 'Khi tôi đến ga thì tàu đang chạy đi.', 'i25_whenIgot', '“When” + quá khứ đơn (một mốc). Việc đang diễn ra dùng quá khứ tiếp diễn.', { key: 'When' }),
        I('wastalking', 'I was talking to a friend when I dropped my phone.', 'Tôi đang nói chuyện với bạn thì làm rơi điện thoại.', 'i25_wastalking', 'Việc làm nền (was talking) + việc xen vào (dropped).', { key: 'dropped', sit: 'Bạn đang nói chuyện thì làm rơi điện thoại.' }),
        I('wasntlooking', 'I wasn’t looking, so I didn’t see the step.', 'Tôi không để ý nên không thấy bậc thang.', 'i25_wasntlooking', 'Phủ định quá khứ tiếp diễn: wasn’t/weren’t + V-ing.', { key: 'wasn’t' }),
        I('whatwereyou', 'What were you doing when it happened?', 'Bạn đang làm gì khi chuyện đó xảy ra?', 'i25_whatwereyou', 'Câu hỏi với “were you doing…”.', { key: 'were you doing', sit: 'Bạn muốn hỏi bạn mình lúc đó đang làm gì.' })
      ],
      [
        D([
          ['Mai', 'Last week I lost my wallet.', 'Tuần trước mình làm mất ví.'],
          ['Lan', 'Oh no! What were you doing when it happened?', 'Ôi không! Lúc đó bạn đang làm gì?'],
          ['Mai', 'I was walking home. While I was walking, it started to rain.', 'Mình đang đi bộ về nhà. Trong lúc đi thì trời bắt đầu mưa.'],
          ['Mai', 'I was looking for my umbrella when I dropped my bag.', 'Mình đang tìm ô thì làm rơi túi.'],
          ['Lan', 'And the wallet?', 'Và cái ví?'],
          ['Mai', 'I didn’t notice. When I got home, it wasn’t there.', 'Mình không để ý. Khi về nhà thì nó không còn đó.']
        ], G('Mai làm rơi túi khi đang làm gì?', 'Tìm ô', ['Mở cửa', 'Gọi điện'], 'Mai nói “I was looking for my umbrella when I dropped my bag”.')),
        PH(['whilewalking', 'whenIgot', 'wastalking', 'wasntlooking', 'whatwereyou']),
        F('I was walking home when it ___ to rain. (start)', 'started', [], 'Việc xen vào dùng quá khứ đơn: started.'),
        F('While I ___ walking, it started to rain.', 'was', ['were', 'am'], 'Chủ ngữ “I” → was.'),
        Q('Chọn câu đúng.', 'I was talking to a friend when I dropped my phone.', [['I talked to a friend when I was dropping my phone.', 'Việc kéo dài (đang nói chuyện) dùng tiếp diễn, việc xen vào (rơi) dùng quá khứ đơn.'], ['I was talking to a friend when I was drop my phone.', 'Sai dạng của “drop”.']], 'Nền: was + V-ing. Xen vào: quá khứ đơn.'),
        Q('Nghe và chọn việc xảy ra khi Mai đang đi về nhà.', 'Trời bắt đầu mưa', ['Mai mua ô', 'Mai gặp bạn'], 'Câu nghe được là “While I was walking, it started to rain.”', { listen: 'I was walking home. While I was walking, it started to rain.' }),
        O('Sắp xếp: “Bạn đang làm gì khi chuyện đó xảy ra?”', 'What were you doing when it happened?'),
        P('Viết 2 câu: một câu với “while” và một câu với “when”, kể một việc xen vào lúc bạn đang làm gì đó.', [[/\bwhile\s+i\s+(was|were)\s+\w+ing\b|\bwhile\s+we\s+were\s+\w+ing\b/i, 'Dùng while + was/were + V-ing.'], [/\bwhen\s+(i|we|he|she|it|they|the \w+)\s+\w+/i, 'Dùng when + quá khứ đơn.']], 'While I was walking home, it started to rain. I was reading when the phone rang.', 'Nền (tiếp diễn) + việc xen vào (quá khứ đơn).', { uses: ['whilewalking', 'wastalking'] })
      ]),

    L('2.5.3', 'Từ nối trình tự', 'Tôi có thể nối các sự việc theo trình tự bằng then, after that, finally.', 'c25a',
      'Ben kể chuyện một ngày đi chợ đêm. Anh dùng nhiều từ nối để người nghe dễ theo dõi thứ tự.',
      [
        I('firstthen', 'First, we took a taxi. Then we walked to the market.', 'Đầu tiên chúng tôi đi taxi. Rồi chúng tôi đi bộ đến chợ.', 'i25_firstthen', '“First … then …” tạo trình tự rõ ràng.', { key: 'First', sit: 'Bạn kể: đầu tiên đi taxi, rồi đi bộ đến chợ.' }),
        I('afterthat', 'After that, we looked for a place to eat.', 'Sau đó chúng tôi tìm chỗ ăn.', 'i25_afterthat', '“After that” = sau đó.', { key: 'After that' }),
        I('whilewe', 'While we were eating, a band started to play.', 'Trong lúc chúng tôi ăn thì một ban nhạc bắt đầu chơi.', 'i25_whilewe', 'Ôn lại “while + quá khứ tiếp diễn”.', { key: 'band' }),
        I('suddenly', 'Suddenly, all the lights went out.', 'Bỗng nhiên tất cả đèn tắt.', 'i25_suddenly', '“Suddenly” = bỗng nhiên, báo hiệu điều bất ngờ.', { key: 'Suddenly', sit: 'Bạn kể chuyện: bỗng nhiên đèn tắt hết.' }),
        I('finally', 'Finally, the lights came back on.', 'Cuối cùng đèn sáng trở lại.', 'i25_finally', '“Finally” = cuối cùng. “In the end” cũng được.', { key: 'Finally' })
      ],
      [
        D([
          ['Ben', 'Last Saturday we went to the night market.', 'Thứ Bảy tuần trước chúng mình đi chợ đêm.'],
          ['Ben', 'First, we took a taxi. Then we walked through the market.', 'Đầu tiên chúng mình đi taxi. Rồi đi bộ qua chợ.'],
          ['Lan', 'What did you eat?', 'Các bạn ăn gì?'],
          ['Ben', 'After that, we found a small place and ordered noodles.', 'Sau đó chúng mình tìm một quán nhỏ và gọi mì.'],
          ['Ben', 'While we were eating, suddenly all the lights went out!', 'Trong lúc chúng mình ăn, bỗng nhiên tất cả đèn tắt!'],
          ['Lan', 'Wow! What happened?', 'Chà! Chuyện gì xảy ra?'],
          ['Ben', 'Finally, after ten minutes, the lights came back on.', 'Cuối cùng, sau mười phút, đèn sáng trở lại.']
        ], G('Chuyện bất ngờ là gì?', 'Đèn tắt hết', ['Mưa to', 'Quán hết mì'], 'Ben nói “suddenly all the lights went out”.')),
        PH(['firstthen', 'afterthat', 'whilewe', 'suddenly', 'finally']),
        OD('Sắp xếp các câu thành một đoạn kể theo trình tự.', [['Ben', 'First, we took a taxi.'], ['Ben', 'Then we walked through the market.'], ['Ben', 'After that, we ordered noodles.'], ['Ben', 'Finally, we went home.']], 'Dùng First → Then → After that → Finally.'),
        M([['Đầu tiên', 'First'], ['Sau đó', 'After that'], ['Bỗng nhiên', 'Suddenly'], ['Cuối cùng', 'Finally']], 'Nối từ nối với nghĩa.'),
        Q('Từ nào báo hiệu chuyện bất ngờ?', 'Suddenly', ['Finally', 'First'], '“Suddenly” = bỗng nhiên.'),
        Q('Nghe và chọn điều xảy ra cuối cùng.', 'Đèn sáng lại', ['Ban nhạc ngừng chơi', 'Mọi người ra về'], 'Câu nghe được là “Finally, the lights came back on.”', { listen: 'Finally, the lights came back on.' }),
        F('___, we took a taxi. Then we walked.', 'First', ['Finally', 'Suddenly'], 'Việc đầu tiên bắt đầu bằng “First”.'),
        O('Sắp xếp: “Bỗng nhiên tất cả đèn tắt.”', 'Suddenly, all the lights went out.'),
        P('Viết 4 câu kể một buổi đi chơi theo trình tự, dùng ít nhất ba từ nối: first, then, after that, suddenly, finally.', [[/\bfirst\b/i, 'Bắt đầu bằng First…'], [/\b(then|after that|next)\b/i, 'Thêm Then / After that…'], [/\b(finally|in the end|suddenly)\b/i, 'Kết bằng Finally / Suddenly…']], 'First, we went to the park. Then we had lunch. After that, we saw a film. Finally, we went home.', 'Mỗi từ nối mở đầu một ý mới.', { minSentences: 4, uses: ['firstthen', 'finally'] })
      ]),

    L('2.5.4', 'Nghe chuyện và hỏi thêm', 'Tôi có thể phản ứng và hỏi thêm khi nghe người khác kể chuyện.', 'c25b',
      'Sara kể một chuyện về chuyến đi gặp rắc rối. Lan phản ứng và hỏi thêm vài câu để Sara kể tiếp.',
      [
        I('whathappened', 'What happened then?', 'Rồi chuyện gì xảy ra?', 'i25_whathappened', 'Câu thúc kể tiếp rất tự nhiên khi nghe chuyện.', { key: 'happened', sit: 'Bạn muốn người kể kể tiếp.' }),
        I('howdidyoufeel', 'How did you feel?', 'Bạn cảm thấy thế nào?', 'i25_howdidyoufeel', 'Hỏi cảm xúc để người kể chia sẻ thêm.', { key: 'feel' }),
        I('thatsscary', 'That sounds scary!', 'Nghe đáng sợ quá!', 'i25_thatsscary', '“Sounds” + tính từ để phản hồi: sounds scary, sounds funny, sounds awful.', { key: 'scary', sit: 'Bạn phản hồi một chuyện đáng sợ.' }),
        I('whatdidyoudo', 'So what did you do?', 'Vậy bạn đã làm gì?', 'i25_whatdidyoudo', 'Hỏi cách xử lý tình huống.', { key: 'do' }),
        I('gladyouok', 'I’m glad you were OK.', 'Mình mừng vì bạn không sao.', 'i25_gladyouok', '“Glad” = vui, mừng. Đồng cảm sau khi nghe kết thúc.', { key: 'glad' })
      ],
      [
        D([
          ['Sara', 'Last winter I got lost in a forest.', 'Mùa đông năm ngoái mình bị lạc trong rừng.'],
          ['Lan', 'That sounds scary! What happened then?', 'Nghe đáng sợ quá! Rồi chuyện gì xảy ra?'],
          ['Sara', 'It was getting dark and my phone had no signal.', 'Trời đang tối dần và điện thoại không có sóng.'],
          ['Lan', 'How did you feel?', 'Bạn cảm thấy thế nào?'],
          ['Sara', 'Really scared. But I stayed calm and followed a small path.', 'Rất sợ. Nhưng mình bình tĩnh và đi theo một lối nhỏ.'],
          ['Lan', 'So what did you do next?', 'Vậy tiếp theo bạn làm gì?'],
          ['Sara', 'I found a road, and a driver took me to the town.', 'Mình tìm thấy một con đường và một tài xế chở mình về thị trấn.'],
          ['Lan', 'I’m glad you were OK.', 'Mình mừng vì bạn không sao.']
        ], G('Sara thoát ra bằng cách nào?', 'Đi theo lối nhỏ đến đường rồi được tài xế đưa về', ['Gọi điện cứu hộ', 'Chờ trời sáng'], 'Sara nói “I found a road, and a driver took me to the town.”')),
        PH(['whathappened', 'howdidyoufeel', 'thatsscary', 'whatdidyoudo', 'gladyouok']),
        Q('Bạn nghe một chuyện đáng sợ. Phản hồi nào hợp lý?', 'That sounds scary!', [['That sounds funny!', 'Chuyện đáng sợ thì không hợp với “funny”.'], ['I don’t care.', 'Thiếu quan tâm, làm người kể mất hứng.']], '“Sounds + tính từ” phù hợp cảm xúc của chuyện.'),
        F('How ___ you feel?', 'did', ['do', 'are'], 'Việc đã xảy ra → did.'),
        Q('Nghe và chọn: Sara cảm thấy thế nào?', 'Rất sợ nhưng bình tĩnh', ['Rất vui', 'Rất buồn ngủ'], 'Sara nói “Really scared. But I stayed calm”.', { listen: 'Really scared. But I stayed calm and followed a small path.' }),
        OD('Sắp xếp thành đoạn phản hồi khi nghe chuyện.', [['Sara', 'I got lost in a forest.'], ['Lan', 'That sounds scary! What happened then?'], ['Sara', 'I followed a small path.'], ['Lan', 'I’m glad you were OK.']], 'Phản hồi → hỏi tiếp → nghe kết thúc → đồng cảm.'),
        O('Sắp xếp: “Rồi chuyện gì xảy ra?”', 'What happened then?'),
        S(['That sounds scary!', 'What happened then?', 'I’m glad you were OK.']),
        P('Bạn của bạn nói: “Yesterday my bike broke down on the way to work.” Viết 3 câu để phản hồi và hỏi thêm.', [[/\b(that sounds|sounds (bad|awful|terrible|annoying)|oh no|poor you)\b/i, 'Phản hồi: That sounds annoying! / Oh no!'], [/\b(what happened|what did you do|how did you|were you ok)\b.*\?/i, 'Hỏi thêm: What did you do? / How did you get to work?']], 'Oh no! That sounds annoying. What did you do then?', 'Phản hồi cảm xúc trước, hỏi tiếp sau.', { minSentences: 2, uses: ['thatsscary', 'whatdidyoudo'] })
      ]),

    L('2.5.5', 'Kết thúc câu chuyện', 'Tôi có thể kết thúc câu chuyện và nói điều tôi học được.', 'c25a',
      'Tom kể nốt chuyện của mình và kết thúc bằng bài học rút ra. Một cái kết rõ ràng làm câu chuyện đáng nhớ hơn.',
      [
        I('intheend', 'In the end, everything was fine.', 'Cuối cùng mọi thứ đều ổn.', 'i25_intheend', '“In the end” = rốt cuộc, kết cục.', { key: 'In the end' }),
        I('luckily', 'Luckily, a friendly man helped us.', 'May mắn là một người đàn ông tốt bụng đã giúp chúng tôi.', 'i25_luckily', '“Luckily” = may mắn thay. Trái nghĩa: Unfortunately.', { key: 'Luckily', sit: 'Bạn kể rằng may mắn có người giúp.' }),
        I('unfortunately', 'Unfortunately, we missed the last bus.', 'Thật không may, chúng tôi lỡ chuyến xe buýt cuối.', 'i25_unfortunately', '“Unfortunately” = không may. Dùng khi báo chuyện không vui.', { key: 'Unfortunately', sit: 'Bạn kể rằng không may lỡ chuyến xe cuối.' }),
        I('learnt', 'I learnt to check the map before leaving.', 'Mình đã học được cách xem bản đồ trước khi đi.', 'i25_learnt', '“Learn to + V” = học cách làm gì. Mỹ viết “learned”.', { key: 'learnt', sit: 'Bạn muốn nói bài học rút ra từ chuyện này.' }),
        I('thatswhat', 'That’s the end of the story!', 'Đó là kết thúc câu chuyện!', 'i25_thatswhat', 'Cách kết thúc khi kể chuyện bằng lời.', { key: 'end' })
      ],
      [
        D([
          ['Tom', 'So, we were lost in the old town, and it was getting late.', 'Vậy là chúng mình bị lạc trong khu phố cổ và trời đã muộn.'],
          ['Tom', 'Unfortunately, we missed the last bus.', 'Thật không may, chúng mình lỡ chuyến xe buýt cuối.'],
          ['Lan', 'Oh no! What did you do?', 'Ôi không! Các bạn làm gì?'],
          ['Tom', 'Luckily, a friendly man helped us. He called a taxi.', 'May mắn là một người đàn ông tốt bụng đã giúp. Ông ấy gọi taxi.'],
          ['Tom', 'In the end, we got home at midnight. I learnt to check the map before leaving.', 'Cuối cùng chúng mình về nhà lúc nửa đêm. Mình đã học được cách xem bản đồ trước khi đi.'],
          ['Lan', 'That’s a good lesson!', 'Bài học hay đấy!']
        ], G('Tom học được điều gì?', 'Xem bản đồ trước khi đi', ['Luôn đi taxi', 'Đừng đi phố cổ'], 'Tom nói “I learnt to check the map before leaving.”')),
        PH(['intheend', 'luckily', 'unfortunately', 'learnt', 'thatswhat']),
        M([['May mắn thay', 'Luckily'], ['Thật không may', 'Unfortunately'], ['Cuối cùng', 'In the end'], ['Mình đã học được', 'I learnt to…']], 'Nối cụm kết thúc câu chuyện với nghĩa.'),
        Q('Bạn lỡ chuyến xe buýt cuối. Câu nào hợp?', 'Unfortunately, we missed the last bus.', [['Luckily, we missed the last bus.', 'Lỡ xe thường không phải chuyện may; dùng “Unfortunately”.'], ['Finally, we missed the last bus.', '“Finally” nói về kết cục cuối cùng, chưa đúng nghĩa ở đây.']], 'Unfortunately = chuyện không vui.'),
        F('___, a friendly man helped us.', 'Luckily', ['Unfortunately', 'Suddenly'], 'Có người giúp → may mắn.'),
        Q('Nghe và chọn: họ về nhà lúc nào?', 'Nửa đêm', ['Buổi chiều', 'Sáng sớm'], 'Tom nói “at midnight”.', { listen: 'In the end, we got home at midnight.' }),
        O('Sắp xếp: “Mình đã học được cách xem bản đồ trước khi đi.”', 'I learnt to check the map before leaving.'),
        S(['Unfortunately, we missed the last bus.', 'Luckily, a friendly man helped us.', 'In the end, everything was fine.']),
        P('Viết 3 câu kết thúc một câu chuyện: một điều không may, một điều may mắn và điều bạn học được.', [[/\bunfortunately\b|\bsadly\b|\bbut\b/i, 'Điều không may: Unfortunately, …'], [/\bluckily\b|\bfortunately\b|\bhappily\b/i, 'Điều may: Luckily, …'], [/\b(i (learnt|learned|realised|realized)|now i)\b/i, 'Bài học: I learnt to…']], 'Unfortunately, I lost my phone. Luckily, someone found it. I learnt to keep it in my bag.', 'Không may → may → bài học.', { minSentences: 3, uses: ['luckily', 'learnt'] })
      ])
  ],
  task: T({
    title: 'Kể một câu chuyện ngắn có mở đầu, diễn biến và kết thúc',
    goal: 'Kể một chuyện ngắn rõ trình tự và phản hồi khi người khác hỏi thêm.',
    scene: 'c25b',
    profile: ['Chuyện: đi chợ đêm với bạn', 'Mở đầu: thứ Bảy tuần trước, trời nóng', 'Diễn biến: đang ăn mì thì đèn tắt', 'Kết thúc: 10 phút sau đèn sáng lại', 'Bài học: mang theo đèn pin điện thoại'],
    setup: 'Bạn đang kể chuyện cho Sara. Hãy chọn câu mở đầu, diễn biến và kết thúc theo thẻ.',
    turns: [
      { npc: 'Do you have any funny stories?', vi: 'Sara hỏi bạn có chuyện thú vị nào không.', opts: [ok('Yes! Last Saturday I went to the night market with my friends. It was a hot night.', 'Mở đầu rõ: khi nào, ở đâu, với ai.'), mid('Yes. Night market.', 'Hiểu được nhưng quá ngắn.'), bad('Yes! Next Saturday I went to the market.', '“Next Saturday” là tương lai, thẻ ghi thứ Bảy tuần trước.')] },
      { npc: 'Sounds nice! What happened?', vi: 'Sara hỏi chuyện gì xảy ra.', opts: [ok('We were eating noodles when suddenly all the lights went out.', 'Việc nền + việc xen vào đúng thì.'), bad('We eat noodles when suddenly all the lights go out.', 'Chuyện đã qua cần quá khứ.'), mid('Noodles. Lights out.', 'Hiểu được nhưng thiếu động từ.')] },
      { npc: 'Oh no! How did you feel?', vi: 'Sara hỏi cảm xúc.', opts: [ok('A bit scared at first, but everyone stayed calm.', 'Nói cảm xúc và diễn biến tiếp.'), mid('Scared.', 'Đúng nhưng cộc.'), bad('I will feel scared.', 'Việc đã qua, không dùng will.')] },
      { npc: 'And then?', vi: 'Sara hỏi chuyện kết thúc ra sao.', opts: [ok('In the end, the lights came back on after ten minutes.', 'Kết thúc rõ ràng, đúng thẻ.'), bad('In the end, we went home in the dark.', 'Thẻ ghi 10 phút sau đèn sáng lại.'), mid('Ten minutes later.', 'Đúng nhưng nên nói trọn câu.')] },
      { npc: 'What did you learn?', vi: 'Sara hỏi bạn học được gì.', opts: [ok('I learnt to bring a small torch, or to use my phone light.', 'Bài học cụ thể và hợp thẻ.'), mid('Nothing.', 'Bài học nhỏ cũng giúp kết thúc chuyện tốt hơn.'), bad('I learnt don’t go to the market.', 'Sai cấu trúc: learn to + V / learn not to + V.')] }
    ],
    produce: P('Viết 4–5 câu kể lại câu chuyện trên theo trình tự: mở đầu, diễn biến, kết thúc và bài học.',
      [[/\b(last (saturday|weekend|week|summer)|one day|yesterday)\b/i, 'Mở đầu bằng mốc thời gian: Last Saturday…'], [/\b(while|when)\b.*\b(was|were)\b|\b(was|were)\s+\w+ing\b|\bsuddenly\b/i, 'Có diễn biến: While we were eating, suddenly…'], [/\b(in the end|finally|luckily|unfortunately)\b/i, 'Có từ nối kết thúc: In the end / Finally…']],
      'Last Saturday I went to the night market with my friends. While we were eating noodles, suddenly all the lights went out. In the end, the lights came back on after ten minutes. I learnt to bring a small torch.', 'Mở đầu → diễn biến → kết thúc → bài học.', { minSentences: 4 }),
    can: ['Tôi mở đầu được một câu chuyện với thời điểm và bối cảnh.', 'Tôi dùng được was/were + V-ing với when và while.', 'Tôi nối được sự việc theo trình tự.', 'Tôi phản hồi và hỏi thêm khi nghe chuyện.', 'Tôi kết thúc được chuyện bằng kết cục và bài học.']
  })
};
